from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import auth, lessons, courses

app = FastAPI(title="Course Builder API", openapi_url="/api/openapi.json", docs_url="/api/docs")

# CORS — разрешаем фронтенд
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Подключаем роутеры
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(lessons.router, prefix="/api/v1", tags=["lessons"])
app.include_router(courses.router, prefix="/api/v1", tags=["courses"])

@app.get("/")
async def root():
    return {"message": "Course Builder API работает!"}
