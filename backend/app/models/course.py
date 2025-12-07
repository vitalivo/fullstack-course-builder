from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
from datetime import UTC, datetime

class Course(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    name: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

    lessons: List["CourseLesson"] = Relationship(back_populates="course")

class CourseLesson(SQLModel, table=True):
    course_id: int = Field(foreign_key="course.id", primary_key=True)
    lesson_id: int = Field(foreign_key="lesson.id", primary_key=True)
    order_index: int = Field(default=0)

    course: "Course" = Relationship(back_populates="lessons")
    lesson: "Lesson" = Relationship()