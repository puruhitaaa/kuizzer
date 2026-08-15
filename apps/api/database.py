from sqlmodel import SQLModel, create_engine, Session
from config import settings

engine = create_engine(
    settings.DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in settings.DATABASE_URL else {}
)

def init_db():
    # Import all models to register them in SQLModel.metadata
    import models.quiz  # noqa: F401
    SQLModel.metadata.create_all(engine)

# Auto-initialize DB on import
init_db()

def get_session():
    with Session(engine) as session:
        yield session
