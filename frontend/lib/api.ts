// frontend/lib/api.ts - ФИНАЛЬНАЯ ВЕРСИЯ

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

// Мы полностью полагаемся на ИНТЕРЦЕПТОР для установки токена
// и удаляем setToken.

api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");

      // Логика: Если токен есть в Local Storage И его еще нет в заголовках,
      // то устанавливаем его. Это работает для всех запросов, даже после перезагрузки.
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      // Если токена нет в Local Storage, но он по какой-то причине остался в заголовке
      // (что маловероятно), мы ничего не делаем, чтобы избежать конфликтов.
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;