"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api"; // <-- ИМПОРТ ИСПРАВЛЕН
import { toast } from "sonner";

export default function Login() {
  const [email, setEmail] = useState("demo@demo.com");
  const [password, setPassword] = useState("demo123");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/api/auth/login", new URLSearchParams({
        username: email,
        password: password,
      }), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
      });

      const token = res.data.access_token;
      localStorage.setItem("token", token); // <-- ТОЛЬКО СОХРАНЯЕМ ТОКЕН
      
      toast.success("Успешный вход!");
      router.push("/catalog"); // <-- ИНТЕРЦЕПТОР В api.ts АВТОМАТИЧЕСКИ ВОЗЬМЕТ ТОКЕН ДЛЯ ЭТОГО ПЕРЕНАПРАВЛЕНИЯ
    } catch (err: any) {
      toast.error("Неверный логин или пароль");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-indigo-600">Course Builder</h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Пароль</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 border rounded-lg" required />
          </div>
          <button type="submit" disabled={loading} className="w-full py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            {loading ? "Входим..." : "Войти"}
          </button>
        </form>
        <p className="text-center mt-6 text-gray-600">
          Демо: <strong>demo@demo.com</strong> / <strong>demo123</strong>
        </p>
      </div>
    </div>
  );
}