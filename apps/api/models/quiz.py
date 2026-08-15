from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from sqlmodel import SQLModel, Field as DBField
from datetime import datetime, timezone

def get_utc_now():
    return datetime.now(timezone.utc)

# --- Pydantic Data Contracts matching Remotion VideoProps ---

class ClueItemProps(BaseModel):
    id: str
    clueNumber: int
    text: str
    imageUrl: str
    appearFrameOffset: int
    sfxUrl: Optional[str] = None

class CountdownProps(BaseModel):
    durationInSeconds: int
    startFrameOffset: int
    tickSfxUrl: Optional[str] = None

class AnswerProps(BaseModel):
    title: str
    explanation: str
    imageUrl: str
    revealFrameOffset: int
    revealSfxUrl: Optional[str] = None
    voiceoverUrl: Optional[str] = None
    voiceoverDurationFrames: Optional[int] = None

class QuizRoundProps(BaseModel):
    roundNumber: int
    totalRounds: int
    questionText: str
    categoryBadge: str
    layoutType: Literal["sequential-clues", "four-pics-grid", "zoom-blur", "trivia-card"] = "sequential-clues"
    durationInFrames: int
    clues: List[ClueItemProps]
    countdown: CountdownProps
    answer: AnswerProps
    introVoiceoverUrl: Optional[str] = None
    introVoiceoverDurationFrames: Optional[int] = None

class AudioTrackConfig(BaseModel):
    bgmUrl: Optional[str] = ""
    bgmVolume: Optional[float] = 0.15
    duckVolume: Optional[float] = 0.05

class VideoProps(BaseModel):
    id: str
    title: str
    category: str
    aspectRatio: Literal["9:16", "16:9"] = "9:16"
    fps: int = 30
    width: int = 1080
    height: int = 1920
    totalDurationInFrames: int
    audioTrack: Optional[AudioTrackConfig] = None
    rounds: List[QuizRoundProps]

# --- API Request / Response Schemas ---

class QuizGenerateRequest(BaseModel):
    category: str
    topic: Optional[str] = None
    roundCount: int = Field(default=3, ge=1, le=10)
    aspectRatio: Literal["9:16", "16:9"] = "9:16"
    voiceId: str = "en-US-ChristopherNeural"
    countdownSeconds: int = 5
    layoutType: Literal["sequential-clues", "four-pics-grid", "zoom-blur", "trivia-card"] = "sequential-clues"

class RenderStartRequest(BaseModel):
    quizId: str
    videoProps: VideoProps
    resolution: Literal["1080p", "720p"] = "1080p"

class RenderJobResponse(BaseModel):
    jobId: str
    quizId: str
    status: Literal["queued", "rendering", "completed", "failed"]
    progress: float = 0.0
    currentFrame: Optional[int] = None
    totalFrames: Optional[int] = None
    outputUrl: Optional[str] = None
    error: Optional[str] = None

class SavedVideoItem(BaseModel):
    id: str
    title: str
    category: str
    aspectRatio: Literal["9:16", "16:9"]
    createdAt: str
    videoUrl: str
    thumbnailUrl: Optional[str] = None
    durationSeconds: int

# --- SQLModel Entities for Persistence ---

class QuizRecord(SQLModel, table=True):
    id: str = DBField(primary_key=True)
    title: str
    category: str
    aspect_ratio: str
    props_json: str
    created_at: datetime = DBField(default_factory=get_utc_now)

class RenderJobRecord(SQLModel, table=True):
    id: str = DBField(primary_key=True)
    quiz_id: str
    status: str
    progress: float = 0.0
    output_path: Optional[str] = None
    output_url: Optional[str] = None
    error_message: Optional[str] = None
    created_at: datetime = DBField(default_factory=get_utc_now)
    updated_at: datetime = DBField(default_factory=get_utc_now)
