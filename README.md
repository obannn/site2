# MentorHub Platform

Премиальная платформа для IT-менторства с современным дизайном, вдохновлённым Skillbox, Solvery и Future Today.

## 🎨 Дизайн-система

### Референсы и что взято от каждого:

| Источник | Элементы |
|----------|----------|
| **Skillbox** | Структура образовательных программ, карточки с метаданными, социальное доказательство |
| **Solvery** | Логика маркетплейса менторов, карточки специалистов, фильтрация, отзывы с привязкой к менторам |
| **Future Today** | Glassmorphism UI, gradient accents, dark/light theme, микро-анимации |

## 🛠 Технологический стек

### Frontend
- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS** (с кастомной темой Future Today)
- **Framer Motion** (анимации)
- **Lenis** (плавный скролл)
- **Lucide React** (иконки)

### Backend
- **NestJS** (Strict OOP, SOLID)
- **Prisma ORM**
- **PostgreSQL**
- **JWT Authentication**
- **Swagger API Docs**

## 📁 Структура проекта

```
mentor-platform/
├── frontend/                 # Next.js приложение
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/
│   │   │   ├── common/      # Общие компоненты (ErrorBoundary)
│   │   │   ├── layout/      # Header, Footer
│   │   │   ├── providers/   # Context providers (Theme, Lenis)
│   │   │   ├── sections/    # Секции страниц
│   │   │   └── ui/          # UI компоненты
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Утилиты
│   │   ├── store/           # Zustand stores
│   │   ├── styles/          # Global CSS
│   │   └── types/           # TypeScript типы
│   ├── public/
│   ├── tailwind.config.ts
│   └── package.json
│
├── backend/                  # NestJS приложение
│   ├── src/
│   │   ├── common/          # Общие модули
│   │   │   ├── filters/     # Exception filters
│   │   │   ├── interceptors/# Response interceptors
│   │   │   └── prisma/      # Database service
│   │   ├── modules/
│   │   │   ├── auth/        # Аутентификация
│   │   │   ├── mentors/     # Менторы
│   │   │   ├── bookings/    # Бронирования
│   │   │   ├── categories/  # Категории
│   │   │   └── admin/       # Админ панель
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
│
└── README.md
```

## 🚀 Быстрый старт

### 1. Клонируйте репозиторий и установите зависимости

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### 2. Настройте окружение

```bash
# Backend
cp .env.example .env
# Отредактируйте .env и укажите DATABASE_URL
```

### 3. Инициализируйте базу данных

```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Запустите проекты

```bash
# Terminal 1 - Backend
cd backend
npm run start:dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Откройте в браузере

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- API Docs: http://localhost:4000/api/docs

## 🎯 Ключевые особенности

### Стабильность и отказоустойчивость
- **Error Boundaries** — если один блок упадёт, сайт продолжит работать
- **TypeScript Strict Mode** — предотвращение ошибок на этапе компиляции
- **Модульная архитектура** — изолированные модули для лёгкого масштабирования

### UX/UI
- **Glassmorphism** эффекты
- **Плавные анимации** с Framer Motion
- **Инерционный скролл** с Lenis
- **Dark/Light** темы
- **Responsive** дизайн

### API
- **RESTful** архитектура
- **Swagger** документация
- **JWT** аутентификация
- **Валидация** входных данных

## 📝 Следующие шаги

1. Добавить страницу списка менторов с фильтрами
2. Реализовать профиль ментора
3. Добавить систему бронирования
4. Интегрировать платежи
5. Добавить чат между ментором и учеником
6. Реализовать админ-панель
