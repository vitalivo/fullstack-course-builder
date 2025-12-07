"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";

export default function ClientNav() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="flex items-center gap-6">
      <Link href="/catalog" className="text-lg hover:text-indigo-600 transition">Каталог</Link>
      <Link href="/builder" className="text-lg hover:text-indigo-600 transition">Создать курс</Link>
      <Link href="/my-courses" className="text-lg hover:text-indigo-600 transition">Мои курсы</Link>
      <button onClick={handleLogout} className="text-lg text-red-600 hover:text-red-700 flex items-center gap-2">
        <LogOut size={20} /> Выйти
      </button>
    </div>
  );
}
