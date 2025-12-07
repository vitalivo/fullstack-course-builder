from fastapi import APIRouter, Depends
from sqlmodel import Session, select
from app.db.session import get_session # <-- ДОБАВИТЬ ЭТО
from app.models.lesson import Lesson, LessonTag # <-- ДОБАВИТЬ ЭТО
from app.models.user import User # <-- ДОБАВИТЬ ЭТО
from app.api.deps import get_current_user # <-- ДОБАВИТЬ ЭТО

router = APIRouter()

@router.get("/lessons")
async def get_lessons(
    # 1. ТРЕБУЕМ АУТЕНТИФИКАЦИИ: Если токена нет/неверен, FastAPI вернет 401
    current_user: User = Depends(get_current_user), 
    session: Session = Depends(get_session) # 2. Получаем сессию БД
):
    # 3. ПОЛУЧАЕМ ДАННЫЕ: Извлекаем все уроки
    lessons = session.exec(
        select(Lesson)
    ).all()
    
    # 4. Получаем теги для каждого урока (дополнительная логика для полной модели)
    result = []
    for lesson in lessons:
        tags = session.exec(
            select(LessonTag.tag).where(LessonTag.lesson_id == lesson.id)
        ).all()
        
        # Конвертируем SQLModel в dict и добавляем теги
        lesson_data = lesson.model_dump()
        lesson_data["tags"] = tags
        result.append(lesson_data)
        
    return result