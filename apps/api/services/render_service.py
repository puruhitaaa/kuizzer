import asyncio
import json
import os
import re
import uuid
from pathlib import Path
from typing import Dict
from sqlmodel import Session
from config import RENDERS_DIR, BASE_DIR, settings
from database import engine
from models.quiz import RenderJobRecord, VideoProps

class RenderService:
    # In-memory status cache for instant polling
    _active_jobs: Dict[str, dict] = {}

    @classmethod
    def get_job_status(cls, job_id: str) -> dict:
        if job_id in cls._active_jobs:
            return cls._active_jobs[job_id]

        with Session(engine) as session:
            record = session.get(RenderJobRecord, job_id)
            if record:
                return {
                    "jobId": record.id,
                    "quizId": record.quiz_id,
                    "status": record.status,
                    "progress": record.progress,
                    "outputUrl": record.output_url,
                    "error": record.error_message,
                }

        return {
            "jobId": job_id,
            "quizId": "",
            "status": "failed",
            "progress": 0.0,
            "error": "Job not found",
        }

    @classmethod
    async def render_video_background(
        cls,
        job_id: str,
        quiz_id: str,
        video_props: VideoProps,
        resolution: str = "1080p"
    ):
        """
        Executes Remotion render using headless node / remotion CLI.
        """
        cls._active_jobs[job_id] = {
            "jobId": job_id,
            "quizId": quiz_id,
            "status": "rendering",
            "progress": 0.05,
            "outputUrl": None,
            "error": None,
        }

        output_filename = f"quiz_{quiz_id}_{job_id[:8]}.mp4"
        output_file = RENDERS_DIR / output_filename
        props_file = RENDERS_DIR / f"props_{job_id}.json"

        # 1. Write props to temporary json file
        with open(props_file, "w", encoding="utf-8") as f:
            f.write(video_props.model_dump_json(by_alias=True))

        composition_id = "QuizVideoVertical" if video_props.aspectRatio == "9:16" else "QuizVideoLandscape"
        video_engine_dir = BASE_DIR / "packages/video-engine"

        # 2. Build command
        cmd = [
            "pnpm",
            "exec",
            "remotion",
            "render",
            "src/index.ts",
            composition_id,
            str(output_file),
            f"--props={str(props_file)}",
            "--gl=angle",
        ]

        print(f"[RenderService] Starting render command: {' '.join(cmd)}")

        try:
            process = await asyncio.create_subprocess_exec(
                *cmd,
                cwd=str(video_engine_dir),
                stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.PIPE,
            )

            # Read stdout line by line to parse progress percentage
            while True:
                line = await process.stdout.readline()
                if not line:
                    break
                decoded_line = line.decode("utf-8", errors="ignore").strip()
                print(f"[Remotion Log]: {decoded_line}")

                # Match Remotion progress token like "Rendering frames... (45%)" or "Rendered 150/300 frames"
                match = re.search(r"(\d+)%", decoded_line)
                if match:
                    percent = float(match.group(1)) / 100.0
                    cls._active_jobs[job_id]["progress"] = percent

            await process.wait()

            if process.returncode == 0 and output_file.exists():
                public_url = f"{settings.BASE_URL}/static/renders/{output_filename}"
                cls._active_jobs[job_id].update({
                    "status": "completed",
                    "progress": 1.0,
                    "outputUrl": public_url,
                })
                # Update DB record
                with Session(engine) as session:
                    record = session.get(RenderJobRecord, job_id)
                    if record:
                        record.status = "completed"
                        record.progress = 1.0
                        record.output_path = str(output_file)
                        record.output_url = public_url
                        session.add(record)
                        session.commit()
            else:
                stderr_output = (await process.stderr.read()).decode("utf-8", errors="ignore")
                error_msg = f"Remotion exited with code {process.returncode}: {stderr_output[:300]}"
                print(f"[RenderService Error]: {error_msg}")
                cls._active_jobs[job_id].update({
                    "status": "failed",
                    "error": error_msg,
                })
        except Exception as e:
            cls._active_jobs[job_id].update({
                "status": "failed",
                "error": str(e),
            })
        finally:
            # Clean up props file
            if props_file.exists():
                try:
                    os.remove(props_file)
                except Exception:
                    pass

render_service = RenderService()
