"use client";

import { useState, useEffect } from "react";
import api from "@/lib/api";
import { useCourseStore } from "@/store/useCourseStore";
import { Search, Clock, Plus, Check } from "lucide-react";

interface Lesson {
  id: number;
  title: string;
  description: string;
  duration_minutes: number;
  tags: string[];
}

export default function Catalog() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const { selectedLessons, addLesson, removeLesson } = useCourseStore();

  useEffect(() => {
    console.log("Проверка токена перед запросом:", localStorage.getItem('token'));
    api.get("/api/v1/lessons").then((res) => {
      console.log("Полученные данные:", res.data);
      const data = res.data.map((l: any) => ({
        ...l,
        tags: l.tags?.map((t: any) => t.tag) || [],
      }));
      setLessons(data);
    });
  }, []);

  const allTags = Array.from(new Set(lessons.flatMap((l) => l.tags)));

  const filtered = lessons.filter((lesson) => {
    const matchesSearch = lesson.title.toLowerCase().includes(search.toLowerCase());
    const matchesTag = !selectedTag || lesson.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const isSelected = (id: number) => selectedLessons.some((l) => l.id === id);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Каталог уроков</h1>

        <div className="flex gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Поиск по названию..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border rounded-lg"
            />
          </div>
          <select
            onChange={(e) => setSelectedTag(e.target.value || null)}
            className="px-4 py-3 border rounded-lg"
          >
            <option value="">Все теги</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((lesson) => (
            <div key={lesson.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">{lesson.title}</h3>
              <p className="text-gray-600 mb-4">{lesson.description}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Clock size={16} />
                {lesson.duration_minutes} мин
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {lesson.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => isSelected(lesson.id) ? removeLesson(lesson.id) : addLesson(lesson)}
                className={`w-full py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                  isSelected(lesson.id)
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {isSelected(lesson.id) ? <Check size={20} /> : <Plus size={20} />}
                {isSelected(lesson.id) ? "Добавлено" : "Добавить в курс"}
              </button>
            </div>
          ))}
        </div>

        {selectedLessons.length > 0 && (
          <div className="fixed bottom-8 right-8 bg-indigo-600 text-white px-6 py-4 rounded-xl shadow-2xl">
            Выбрано: {selectedLessons.length} · {useCourseStore.getState().totalDuration()} мин
          </div>
        )}
      </div>
    </div>
  );
}