from sqlmodel import create_engine, Session
from app.core.config import get_settings

settings = get_settings()
engine = create_engine(settings.DATABASE_URL, echo=False, future=True)

def get_session() -> Session:
    with Session(engine) as session:
        yield session