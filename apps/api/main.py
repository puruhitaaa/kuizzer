from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from config import settings, STORAGE_DIR
from database import init_db
from routers import quizzes, renders, videos

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize SQLite tables
    init_db()
    print(f"[Kuizzer API] Database and storage initialized at: {STORAGE_DIR}")
    yield

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.VERSION,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount local storage as static route for audio & videos
app.mount("/static", StaticFiles(directory=str(STORAGE_DIR)), name="static")

# Include Routers
app.include_router(quizzes.router)
app.include_router(renders.router)
app.include_router(videos.router)

@app.get("/health")
def healthcheck():
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "version": settings.VERSION,
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
