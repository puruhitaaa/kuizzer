import asyncio
from pathlib import Path
import uuid
import edge_tts
from mutagen.mp3 import MP3
from config import AUDIO_DIR, settings

class TTSService:
    @staticmethod
    async def synthesize_voiceover(text: str, voice_id: str = "en-US-ChristopherNeural") -> tuple[str, float]:
        """
        Synthesizes speech using edge-tts (100% free Microsoft neural voice).
        Returns a tuple: (public_audio_url, duration_in_seconds)
        """
        if not text or not text.strip():
            return "", 0.0

        filename = f"tts_{uuid.uuid4().hex[:12]}.mp3"
        filepath = AUDIO_DIR / filename

        communicate = edge_tts.Communicate(text.strip(), voice=voice_id)
        await communicate.save(str(filepath))

        # Calculate exact duration with mutagen
        try:
            audio_info = MP3(str(filepath))
            duration = float(audio_info.info.length)
        except Exception:
            # Fallback estimation based on word count (~150 words per min)
            duration = max(1.5, len(text.split()) * 0.4)

        public_url = f"{settings.BASE_URL}/static/audio/{filename}"
        return public_url, duration

    @classmethod
    async def generate_round_audio(
        cls,
        intro_script: str,
        answer_script: str,
        voice_id: str
    ) -> dict:
        """
        Generates both intro and answer reveal audio tracks for a round in parallel.
        """
        intro_task = cls.synthesize_voiceover(intro_script, voice_id) if intro_script else asyncio.sleep(0, result=("", 0.0))
        answer_task = cls.synthesize_voiceover(answer_script, voice_id) if answer_script else asyncio.sleep(0, result=("", 0.0))

        intro_res, answer_res = await asyncio.gather(intro_task, answer_task)
        
        return {
            "intro_url": intro_res[0],
            "intro_duration": intro_res[1],
            "answer_url": answer_res[0],
            "answer_duration": answer_res[1],
        }

tts_service = TTSService()
