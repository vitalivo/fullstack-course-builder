# backend/app/api/v1/courses.py

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel # <-- НУЖНО ДЛЯ ВХОДЯЩИХ ДАННЫХ
from typing import List
from sqlmodel import Session, select
from app.db.session import get_session
from app.models.course import Course, CourseLesson # Ваши модели
from app.models.user import User
from app.api.deps import get_current_user # Зависимость
from sqlalchemy.orm import selectinload

# --- 1. Pydantic Модель для входящих данных POST-запроса ---
class CourseCreate(BaseModel):
    # Фронтенд будет отправлять эти поля:
    name: str
    lesson_ids: List[int] # Список ID уроков для привязки

router = APIRouter()

# --- GET /courses --- (Остается без изменений)
@router.get("/courses")
async def get_courses(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):

    courses = session.exec(
        select(Course)
        .where(Course.user_id == current_user.id)
        .options(selectinload(Course.lessons))
    ).all()
    return courses

@router.post("/courses")
async def create_course(
    course_data: CourseCreate, # <-- ПРИНИМАЕМ JSON-ТЕЛО ЧЕРЕЗ Pydantic
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):

    new_course = Course(
        name=course_data.name, 
        user_id=current_user.id
    )
    
    session.add(new_course)
    session.commit()
    session.refresh(new_course)
    

    order_index = 0
    for lesson_id in course_data.lesson_ids:
        course_lesson_link = CourseLesson(
            course_id=new_course.id, 
            lesson_id=lesson_id,
            order_index=order_index
        )
        session.add(course_lesson_link)
        order_index += 1
    
    session.commit()
    session.refresh(new_course)
    

    return new_course

@router.get("/courses/{course_id}")
async def get_single_course(
    course_id: int, # <-- ID курса из URL
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Получает детальную информацию об одном курсе.
    """
    
    # 1. Формирование запроса с проверкой владельца и явной загрузкой уроков
    statement = (
        select(Course)
        .where(Course.id == course_id)
        .where(Course.user_id == current_user.id) # <-- Проверка безопасности: только свои курсы
        .options(selectinload(Course.lessons))    # <-- Обязательная загрузка связанных уроков
    )
    
    course = session.exec(statement).first()

    # 2. Проверка, был ли курс найден
    if not course:
        # Если курс не найден ИЛИ не принадлежит пользователю
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Курс с ID {course_id} не найден или у вас нет доступа."
        )

    # 3. Возвращаем найденный объект Course
    return course