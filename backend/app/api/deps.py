# backend/app/api/deps.py (или расширение вашего текущего файла)

from typing import Annotated
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from sqlmodel import Session, select
# Убедитесь, что эти импорты верны в вашем проекте:
from app.db.session import get_session 
from app.models.user import User 
from app.core.config import get_settings # Должен быть правильный импорт

# 1. Схема для извлечения токена из заголовка Authorization
oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/api/auth/login" # Путь к вашему роуту логина
)

def get_current_user(
    session: Annotated[Session, Depends(get_session)],
    token: Annotated[str, Depends(oauth2_scheme)]
) -> User:
    """Извлекает текущего аутентифицированного пользователя из JWT-токена."""
    
    settings = get_settings()
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Не удалось проверить учетные данные или срок действия токена истек",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        # Декодируем токен
        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=["HS256"],
        )
        
        # Проверяем наличие 'sub' (ID пользователя)
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception

    except JWTError:
        raise credentials_exception # Ошибка при декодировании токена
    
    # Ищем пользователя в базе данных
    user = session.exec(select(User).where(User.id == int(user_id))).first()

    if user is None:
        raise credentials_exception # Пользователь не найден
        
    return user