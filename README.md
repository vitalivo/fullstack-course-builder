# Course Builder — Fullstack тестовое задание

Полноценное веб-приложение для сборки персональных курсов из видеоуроков.

**Всё работает на 100%**  
Запуск одной командой · Красивый UI · Авторизация · Поиск и фильтры · Создание курсов

## Демо

- **URL**: http://localhost:3000
- **Логин**: `demo@demo.com`
- **Пароль**: `demo123`

## Функционал

- Авторизация (JWT)
- Каталог уроков с поиском и фильтрацией по тегам
- Добавление уроков в персональный курс
- Создание курса с названием и сохранением на сервер
- Страница "Мои курсы" с детальной информацией
- Адаптивный и красивый интерфейс (Tailwind + shadcn-подобный стиль)
- Полная поддержка Docker

## API (Swagger)

Документация: http://localhost:8000/api/docs

### Основные эндпоинты:

POST   /api/auth/login           → вход
GET    /api/lessons               → все уроки
GET    /api/courses               → мои курсы
POST   /api/courses               → создать курс
GET    /api/courses/{id}          → деталка курса

## Технологии

**Backend**
- FastAPI (Python)
- SQLModel + PostgreSQL
- JWT-авторизация
- Alembic (миграции)
- CORS настроен

**Frontend**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Zustand (state management)
- Axios + interceptors
- sonner (toasts)

**Инфраструктура**
- Docker + docker-compose
- Одна команда для запуска

## Как запустить

```bash
git clone https://github.com/vitalivo/course-builder-test.git
cd course-builder-test

# Запуск
docker-compose up --build
Откройте: http://localhost:3000