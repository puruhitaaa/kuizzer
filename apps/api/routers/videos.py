import os
from pathlib import Path
from typing import List
from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session, select
from database import get_session
from models.quiz import RenderJobRecord, SavedVideoItem, QuizRecord
from config import RENDERS_DIR

router = APIRouter(prefix="/api/videos", tags=["Videos"])

@router.get("", response_model=List[SavedVideoItem])
def get_videos(session: Session = Depends(get_session)):
    """
    Returns list of all completed MP4 video exports.
    """
    statement = select(RenderJobRecord).where(RenderJobRecord.status == "completed").order_by(RenderJobRecord.created_at.desc())
    jobs = session.exec(statement).all()

    results: list[SavedVideoItem] = []
    for job in jobs:
        quiz = session.get(QuizRecord, job.quiz_id)
        results.append(
            SavedVideoItem(
                id=job.id,
                title=quiz.title if quiz else "Quiz Video",
                category=quiz.category if quiz else "Trivia",
                aspectRatio=quiz.aspect_ratio if quiz else "9:16",
                createdAt=job.created_at.strftime("%Y-%m-%d %H:%M"),
                videoUrl=job.output_url or "",
                durationSeconds=30,
            )
        )
    return results

@router.delete("/{video_id}")
def delete_video(video_id: str, session: Session = Depends(get_session)):
    job = session.get(RenderJobRecord, video_id)
    if not job:
        raise HTTPException(status_code=404, detail="Video not found")

    if job.output_path and os.path.exists(job.output_path):
        try:
            os.remove(job.output_path)
        except Exception:
            pass

    session.delete(job)
    session.commit()
    return {"success": True, "message": "Video deleted"}
