from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    PROJECT_NAME: str = "Course Builder API"
    API_V1_STR: str = "/api"
    SECRET_KEY: str = "change-me-in-production-please-very-long-random-string"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 дней
    DATABASE_URL: str = "postgresql+psycopg2://postgres:postgres@db:5432/course_builder"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

@lru_cache()
def get_settings() -> Settings:
    return Settings()