"use client";

import api from "@/lib/api";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState<any>(null);

  useEffect(() => {
    api.get(`/api/v1/courses/${id}`).then(res => setCourse(res.data));
  }, [id]);

  if (!course) return <div className="min-h-screen flex items-center justify-center">Загрузка...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link href="/my-courses" className="text-indigo-600 hover:underline mb-6 inline-block">← Назад</Link>
        <h1 className="text-4xl font-bold mb-8">{course.name}</h1>
        <p className="text-xl text-gray-600 mb-8">{course.lessons?.length || 0} уроков · {course.total_duration} минут</p>

        <div className="space-y-4">
          {(course.lessons || []).map((l: any) => (
            <div key={l.id} className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-medium">{l.title}</h3>
                <p className="text-gray-500">{l.duration_minutes} мин</p>
              </div>
              <a
                href={l.video_url || "#"}
                target="_blank"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Смотреть
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
