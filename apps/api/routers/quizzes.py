import asyncio
import uuid
from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session
from database import get_session
from models.quiz import (
    QuizGenerateRequest,
    VideoProps,
    QuizRoundProps,
    ClueItemProps,
    CountdownProps,
    AnswerProps,
    AudioTrackConfig,
    QuizRecord,
)
from services.llm_service import llm_service
from services.asset_service import asset_service
from services.tts_service import tts_service

router = APIRouter(prefix="/api/quizzes", tags=["Quizzes"])

@router.post("/generate", response_model=VideoProps)
async def generate_quiz(
    req: QuizGenerateRequest,
    session: Session = Depends(get_session)
):
    """
    Complete AI quiz pipeline:
    1. Structure rounds via Gemini/Groq LLM
    2. Sourcing images via Pexels/Wikimedia
    3. Synthesizing voiceover via Edge-TTS
    4. Compute frame timings and assemble VideoProps
    """
    try:
        # 1. Generate Structured Quiz Content with LLM
        llm_out = await llm_service.generate_quiz_structure(
            category=req.category,
            topic=req.topic,
            round_count=req.roundCount
        )

        fps = 30
        aspect_ratio = req.aspectRatio
        orientation = "portrait" if aspect_ratio == "9:16" else "landscape"
        width = 1080 if aspect_ratio == "9:16" else 1920
        height = 1920 if aspect_ratio == "9:16" else 1080

        rounds_payload: list[QuizRoundProps] = []

        # 2. Process each round in parallel
        for r in llm_out.rounds:
            # Parallel asset fetching and audio generation
            image_tasks = [
                asset_service.fetch_image_for_query(clue.image_search_query, orientation)
                for clue in r.clues
            ]
            answer_img_task = asset_service.fetch_image_for_query(r.answer_image_query, orientation)
            audio_task = tts_service.generate_round_audio(
                intro_script=r.voiceover_intro,
                answer_script=r.voiceover_reveal,
                voice_id=req.voiceId
            )

            # Await all assets for this round
            clue_images, answer_img_url, audio_res = await asyncio.gather(
                asyncio.gather(*image_tasks),
                answer_img_task,
                audio_task
            )

            # Compute precise frame timeline
            # - Clue 1 appears at frame 30 (1s)
            # - Clue 2 at frame 80 (2.6s)
            # - Clue 3 at frame 130 (4.3s)
            # - Countdown starts at frame 180 (6s)
            # - Reveal starts after countdown seconds (e.g. 5s -> frame 180 + 150 = 330)
            # - Reveal lasts for answer voiceover duration or minimum 4 seconds (120 frames)
            countdown_start = 180
            countdown_frames = req.countdownSeconds * fps
            reveal_start = countdown_start + countdown_frames
            
            answer_audio_frames = int(audio_res["answer_duration"] * fps)
            reveal_duration = max(120, answer_audio_frames + 30)
            round_total_frames = reveal_start + reveal_duration

            # Build clues list
            clue_props_list = []
            for i, clue in enumerate(r.clues):
                clue_props_list.append(
                    ClueItemProps(
                        id=f"clue-{r.round_number}-{i+1}",
                        clueNumber=clue.clue_number,
                        text=clue.hint_text,
                        imageUrl=clue_images[i],
                        appearFrameOffset=30 + i * 50,
                    )
                )

            rounds_payload.append(
                QuizRoundProps(
                    roundNumber=r.round_number,
                    totalRounds=len(llm_out.rounds),
                    questionText=r.question_text,
                    categoryBadge=r.category_badge,
                    layoutType=req.layoutType,
                    durationInFrames=round_total_frames,
                    clues=clue_props_list,
                    countdown=CountdownProps(
                        durationInSeconds=req.countdownSeconds,
                        startFrameOffset=countdown_start,
                    ),
                    answer=AnswerProps(
                        title=r.answer_title,
                        explanation=r.answer_explanation,
                        imageUrl=answer_img_url,
                        revealFrameOffset=reveal_start,
                        voiceoverUrl=audio_res["answer_url"] or None,
                        voiceoverDurationFrames=answer_audio_frames or None,
                    ),
                    introVoiceoverUrl=audio_res["intro_url"] or None,
                    introVoiceoverDurationFrames=int(audio_res["intro_duration"] * fps) or None,
                )
            )

        total_video_frames = sum(round_item.durationInFrames for round_item in rounds_payload)
        quiz_id = f"quiz_{uuid.uuid4().hex[:10]}"

        video_props = VideoProps(
            id=quiz_id,
            title=llm_out.title,
            category=llm_out.category,
            aspectRatio=aspect_ratio,
            fps=fps,
            width=width,
            height=height,
            totalDurationInFrames=total_video_frames,
            audioTrack=AudioTrackConfig(
                bgmUrl="",
                bgmVolume=0.15,
                duckVolume=0.05
            ),
            rounds=rounds_payload,
        )

        # Store in database
        record = QuizRecord(
            id=quiz_id,
            title=video_props.title,
            category=video_props.category,
            aspect_ratio=aspect_ratio,
            props_json=video_props.model_dump_json(),
        )
        session.add(record)
        session.commit()

        return video_props

    except Exception as e:
        print(f"[GenerateQuiz Error]: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{quiz_id}", response_model=VideoProps)
def get_quiz(quiz_id: str, session: Session = Depends(get_session)):
    record = session.get(QuizRecord, quiz_id)
    if not record:
        raise HTTPException(status_code=404, detail="Quiz not found")
    return VideoProps.model_validate_json(record.props_json)
