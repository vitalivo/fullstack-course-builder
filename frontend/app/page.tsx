import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="text-center text-white p-10 rounded-2xl bg-black/20 backdrop-blur-md">
        <h1 className="text-6xl font-bold mb-4">Course Builder</h1>
        <p className="text-xl mb-8">Собери свой идеальный курс из лучших видеоуроков</p>
        <div className="space-x-4">
          <Link
            href="/catalog"
            className="inline-block px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition"
          >
            Начать сборку
          </Link>
          <Link
            href="/login"
            className="inline-block px-8 py-4 border-2 border-white rounded-lg font-semibold text-lg hover:bg-white/10 transition"
          >
            Войти
          </Link>
        </div>
      </div>
    </main>
  );
}