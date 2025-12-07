import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Toaster } from "sonner";
import { LogOut } from "lucide-react";
import ClientNav from "./ClientNav";

export const metadata: Metadata = {
  title: "Course Builder",
  description: "Собери свой курс",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-gray-50">
        <nav className="bg-white shadow-md px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-indigo-600">CourseBuilder</Link>
            <ClientNav />
          </div>
        </nav>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
