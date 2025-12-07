// frontend/app/builder/page.tsx (Исправлено)

"use client";

import { useCourseStore } from "@/store/useCourseStore";
import api from "@/lib/api";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function Builder() {
  const { selectedLessons, totalDuration, clear } = useCourseStore();
  const [name, setName] = useState("");
  const router = useRouter();

  const handleSave = async () => {
    if (!name.trim()) return toast.error("Введите название курса");
    if (selectedLessons.length === 0) return toast.error("Выберите хотя бы один урок");

    try {
      // 🚀 ИСПРАВЛЕНИЕ: Добавлен префикс /api/v1
      const res = await api.post("/api/v1/courses", { 
        name: name.trim(),
        lesson_ids: selectedLessons.map(l => l.id),
      });
      
      toast.success("Курс успешно сохранён!");
      clear();
      router.push("/my-courses");
    } catch (error) {
      // Лучше использовать сообщение от сервера, если оно доступно
      const errorMessage = error.response?.data?.detail || "Ошибка сохранения";
      toast.error(errorMessage);
    }
  };

  // ... остальная часть компонента остается без изменений
  if (selectedLessons.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Вы пока ничего не выбрали. <a href="/catalog" className="text-indigo-600 hover:underline">Вернуться в каталог →</a></p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Создание курса</h1>

        <input
          type="text"
          placeholder="Название вашего курса"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 border rounded-lg text-lg mb-6"
        />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Выбранные уроки ({selectedLessons.length})
          </h2>
          <ul className="space-y-3">
            {selectedLessons.map((l) => (
              <li key={l.id} className="flex justify-between items-center py-2 border-b">
                <span>{l.title}</span>
                <span className="text-gray-500">{l.duration_minutes} мин</span>
              </li>
            ))}
          </ul>
          <div className="text-right mt-4 text-xl font-bold">
            Общая длительность: {totalDuration()} минут
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleSave}
            className="px-8 py-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            Сохранить курс
          </button>
          <a href="/catalog" className="px-8 py-4 border rounded-lg hover:bg-gray-50 transition">
            Добавить ещё
          </a>
        </div>
      </div>
    </div>
  );
}