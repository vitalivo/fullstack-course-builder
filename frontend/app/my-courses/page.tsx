"use client";

import api from "@/lib/api";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Course {
  id: number;
  name: string;
  lessons: { id: number; title: string; duration_minutes: number }[];
  total_duration: number;
}

export default function MyCourses() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    api.get("/api/v1/courses").then(res => setCourses(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Мои курсы</h1>

        {courses.length === 0 ? (
          <p className="text-xl text-gray-500">У вас пока нет курсов. <Link href="/catalog" className="text-indigo-600 hover:underline">Создать первый →</Link></p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <Link href={`/my-courses/${c.id}`} key={c.id} className="block">
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
                  <h3 className="text-2xl font-semibold mb-2">{c.name}</h3>
                  <p className="text-gray-600">{c.lessons ? c.lessons.length : 0} уроков · {c.total_duration || 0} мин</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
