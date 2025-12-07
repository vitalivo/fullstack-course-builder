from datetime import datetime, UTC
from sqlmodel import Session, select
from app.models.user import User
from app.models.lesson import Lesson, LessonTag
from app.db.session import engine
from app.core.security import get_password_hash

with Session(engine) as session:
    # демо-пользователь
    if not session.exec(select(User).where(User.email == "demo@demo.com")).first():
        user = User(
            email="demo@demo.com", 
            hashed_password=get_password_hash("demo123")
        )
        session.add(user)
        session.commit()
        print("Пользователь demo@demo.com создан")

    data = [
        ("Python за час", "Основы языка", 45, ["python"]),
        ("React Hooks", "useState/useEffect", 60, ["react", "frontend"]),
        ("Docker с нуля", "Контейнеры", 55, ["docker", "devops"]),
        ("FastAPI от А до Я", "API за вечер", 70, ["python", "fastapi"]),
        ("TypeScript", "Типы и дженерики", 65, ["typescript"]),
        ("PostgreSQL", "Индексы и CTE", 50, ["sql"]),
        ("Tailwind Magic", "UI без CSS", 40, ["tailwind"]),
        ("Next.js 15", "App Router", 75, ["nextjs", "react"]),
        ("Тестирование", "pytest", 48, ["testing"]),
        ("Git как профи", "rebase", 38, ["git"]),
    ]

    for title, desc, dur, tags in data:
        if not session.exec(select(Lesson).where(Lesson.title == title)).first():
            lesson = Lesson(
                title=title,
                description=desc,
                duration_minutes=dur,
                video_url="https://youtube.com/watch?v=dQw4w9WgXcQ"
            )
            session.add(lesson)
            session.commit()
            session.refresh(lesson)
            for t in tags:
                session.add(LessonTag(lesson_id=lesson.id, tag=t))
            session.commit()

    print("10 уроков создано")
