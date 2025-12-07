// frontend/store/useCourseStore.ts

import { create } from "zustand";
import api from "@/lib/api";
import { toast } from "sonner"; // Предполагается, что вы используете sonner для уведомлений

export interface Lesson {
  id: number;
  title: string;
  duration_minutes: number;
}

interface CourseStore {
  selectedLessons: Lesson[];
  addLesson: (lesson: Lesson) => void;
  removeLesson: (id: number) => void;
  clear: () => void;
  totalDuration: () => number;
  saveCourse: (name: string) => Promise<any>;
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  selectedLessons: [],
  addLesson: (lesson) =>
    set((state) => ({
      selectedLessons: [...state.selectedLessons, lesson],
    })),
  removeLesson: (id) =>
    set((state) => ({
      selectedLessons: state.selectedLessons.filter((l) => l.id !== id),
    })),
  clear: () => set({ selectedLessons: [] }),
  totalDuration: () =>
    get().selectedLessons.reduce((sum, l) => sum + l.duration_minutes, 0),

  // 🚀 Реализация функции сохранения курса (ДОБАВЛЕНО)
  saveCourse: async (name: string) => {
    const { selectedLessons, clear } = get();
    
    if (selectedLessons.length === 0) {
      toast.error("Добавьте хотя бы один урок.");
      return;
    }

    const lesson_ids = selectedLessons.map((l) => l.id);
    
    try {
      // ✅ ИСПРАВЛЕННЫЙ ПУТЬ: /api/v1/courses
      const res = await api.post("/api/v1/courses", { 
        name: name, 
        lesson_ids: lesson_ids 
      });
      
      clear(); 
      toast.success("Курс успешно создан!");
      return res.data;
      
    } catch (error: any) {
      const msg = error.response?.data?.detail || "Ошибка сервера при создании курса";
      toast.error(msg);
      throw error; 
    }
  }
}));