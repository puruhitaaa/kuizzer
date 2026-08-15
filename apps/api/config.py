from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent.parent
STORAGE_DIR = BASE_DIR / "storage"
MEDIA_DIR = STORAGE_DIR / "media"
AUDIO_DIR = STORAGE_DIR / "audio"
RENDERS_DIR = STORAGE_DIR / "renders"

for d in [STORAGE_DIR, MEDIA_DIR, AUDIO_DIR, RENDERS_DIR]:
    d.mkdir(parents=True, exist_ok=True)

class Settings(BaseSettings):
    APP_NAME: str = "Kuizzer API"
    VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # API Keys & Models
    GEMINI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-1.5-flash"
    GROQ_API_KEY: str = ""
    PEXELS_API_KEY: str = ""
    UNSPLASH_ACCESS_KEY: str = ""
    
    # Storage & DB
    DATABASE_URL: str = f"sqlite:///{STORAGE_DIR / 'kuizzer.db'}"
    BASE_URL: str = "http://localhost:8000"
    
    # CORS
    CORS_ORIGINS: list[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
    ]
    
    model_config = SettingsConfigDict(
        env_file=(BASE_DIR / ".env", BASE_DIR / "apps/api/.env"),
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()
