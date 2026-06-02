# Виталий Алексеевич — Portfolio

Лендинг-портфолио Fullstack-разработчика с формой обратной связи и AI-ассистентом.

## Стек

| Слой | Технологии |
|---|---|
| Монорепо | Turborepo + npm workspaces |
| Frontend | React 18, Vite, TypeScript, Tailwind CSS, React Hook Form, Zod |
| Backend | NestJS, TypeScript, nodemailer, OpenAI SDK |
| Shared | Общие DTO и интерфейсы (`@portfolio/shared`) |
| Инфраструктура | Docker, docker-compose, nginx |

## Быстрый старт

### 1. Клонировать и настроить окружение

```bash
git clone <repo>
cd dev-portfolio
cp .env.example .env
# Заполнить .env своими данными (см. раздел ниже)
```

### 2. Запустить через Docker

```bash
docker-compose up -d
```

- Фронтенд: http://localhost:5173
- Backend API: http://localhost:3001/api

### Локальная разработка (без Docker)

```bash
npm install
npm run dev
```

Запустит фронт (`:5173`) и бэк (`:3001`) одновременно через Turborepo.

---

## Переменные окружения (`.env`)

```env
# SMTP (пример для Gmail с App Password)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=xxxx_xxxx_xxxx_xxxx   # App Password из Google Account
SMTP_FROM=your@gmail.com
OWNER_EMAIL=your@gmail.com       # Куда приходят уведомления

# OpenAI
OPENAI_API_KEY=sk-...

# Сервер
PORT=3001
CORS_ORIGIN=http://localhost:5173
```

> **Gmail App Password**: аккаунт → Безопасность → Двухэтапная аутентификация → Пароли приложений

---

## Как работает AI-ассистент (Tool Calling)

`POST /api/chat` принимает историю сообщений и использует OpenAI API с **Function Calling**.

### Схема работы

```
Пользователь → POST /api/chat { messages: [...] }
                    ↓
           AiService.chat()
                    ↓
    1й вызов OpenAI (model: gpt-4o-mini)
    tools: [getDeveloperExperience(topic)]
                    ↓
       finish_reason === 'tool_calls'?
          /               \
        Да                Нет
         ↓                 ↓
  Вызвать tool        Вернуть ответ
  getDeveloperExperience(topic)
         ↓
  2й вызов OpenAI
  (с результатом tool)
         ↓
    Финальный ответ → клиент
```

### Инструмент `getDeveloperExperience`

Принимает параметр `topic` (enum: `grpc`, `postgis`, `microservices`, `typescript`, `nestjs`, `go`, `docker`, `postgresql`, `nextjs`, `general`) и возвращает текстовое описание опыта из встроенной базы знаний.

AI **никогда не придумывает** данные — только интерпретирует то, что вернул инструмент. Это гарантирует точность ответов на вопросы рекрутеров.

---

## Архитектура фронтенда (FSD)

```
src/
├── app/           # Точка входа, глобальные стили
├── pages/
│   └── home/      # Главная страница — собирает виджеты
├── widgets/
│   ├── hero/      # Hero-секция
│   ├── stack/     # Секция стека и опыта
│   ├── contact-form/  # Форма контактов
│   └── chat/      # AI-чат виджет
├── features/
│   ├── send-contact/  # хук useSendContact
│   └── chat-with-ai/  # хук useChatWithAi
└── shared/
    ├── api/       # HTTP-клиент
    ├── ui/        # Button, Input, Textarea
    └── lib/       # cn() utility
```

---

## Структура монорепозитория

```
dev-portfolio/
├── apps/
│   ├── backend/   # NestJS API
│   └── frontend/  # React + Vite
├── packages/
│   └── shared/    # Общие типы и DTO
├── docker-compose.yml
├── turbo.json
└── package.json
```
