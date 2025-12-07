from sqlmodel import SQLModel
from typing import Any

# Здесь будут импортироваться все модели для создания таблиц
from app.models.user import User
from app.models.lesson import Lesson, LessonTag
from app.models.course import Course, CourseLesson

class Base(SQLModel):
    pass