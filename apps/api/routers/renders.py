import uuid
from fastapi import APIRouter, BackgroundTasks, HTTPException, Depends
from sqlmodel import Session
from database import get_session
from models.quiz import RenderStartRequest, RenderJobResponse, RenderJobRecord
from services.render_service import render_service

router = APIRouter(prefix="/api/renders", tags=["Renders"])

@router.post("/start", response_model=RenderJobResponse)
async def start_render(
    req: RenderStartRequest,
    background_tasks: BackgroundTasks,
    session: Session = Depends(get_session)
):
    job_id = f"job_{uuid.uuid4().hex[:10]}"

    record = RenderJobRecord(
        id=job_id,
        quiz_id=req.quizId,
        status="rendering",
        progress=0.05,
    )
    session.add(record)
    session.commit()

    background_tasks.add_task(
        render_service.render_video_background,
        job_id=job_id,
        quiz_id=req.quizId,
        video_props=req.videoProps,
        resolution=req.resolution
    )

    return RenderJobResponse(
        jobId=job_id,
        quizId=req.quizId,
        status="rendering",
        progress=0.05,
    )

@router.get("/{job_id}/status", response_model=RenderJobResponse)
def get_render_status(job_id: str):
    status_dict = render_service.get_job_status(job_id)
    return RenderJobResponse.model_validate(status_dict)
