from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
from datetime import datetime, UTC

class Lesson(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    description: str = ""
    duration_minutes: int
    video_url: str = ""
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

    tags: List["LessonTag"] = Relationship(back_populates="lesson")

class LessonTag(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    lesson_id: int = Field(foreign_key="lesson.id")
    tag: str

    lesson: "Lesson" = Relationship(back_populates="tags")