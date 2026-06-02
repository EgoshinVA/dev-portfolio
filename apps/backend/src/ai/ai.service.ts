import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { ChatMessageDto } from '@portfolio/shared';

// База знаний об опыте разработчика
const KNOWLEDGE_BASE: Record<string, string> = {
  grpc: `
    Виталий имеет около 2 лет опыта работы с gRPC в контексте микросервисной архитектуры.
    Использовал Protocol Buffers (protobuf) для определения контрактов между сервисами.
    Реализовывал bidirectional streaming для real-time уведомлений.
    Настраивал gRPC gateway для проброса HTTP API поверх gRPC.
    Опыт с gRPC-web для интеграции с браузерными клиентами.
    Решал проблемы балансировки нагрузки gRPC в Kubernetes (headless services + client-side LB).
  `,
  postgis: `
    Виталий работал с PostGIS в геосервисах для хранения и анализа геопространственных данных.
    Использовал типы данных GEOMETRY и GEOGRAPHY, функции ST_Within, ST_Distance, ST_Contains.
    Строил геозоны (geofencing) для определения нахождения объектов в полигонах.
    Оптимизировал пространственные запросы с помощью GIST-индексов.
    Реализовывал поиск ближайших объектов (K-NN) с использованием оператора <->.
    Интегрировал PostGIS с NestJS через TypeORM и кастомные репозитории.
  `,
  microservices: `
    Виталий проектировал и разрабатывал микросервисные системы на протяжении 2+ лет.
    Ключевые паттерны в опыте:
    — Transactional Outbox: надёжная публикация доменных событий через таблицу outbox + polling/CDC (Debezium).
    — Saga Pattern (оркестрация): координация распределённых транзакций через оркестратор.
    — Database-per-Service: каждый сервис владеет своей БД, интеграция только через API/события.
    — Event Sourcing для аудит-лога критичных операций.
    Использовал RabbitMQ и Kafka как message broker.
    Опыт с NestJS Microservices (TCP, AMQP транспорты).
  `,
  typescript: `
    TypeScript — основной язык Виталия, используется во всех проектах более 3 лет.
    Глубокое знание системы типов: Generics, Conditional Types, Mapped Types, Template Literal Types.
    Настройка strict tsconfig, написание кастомных type guards и assertion functions.
    Опыт работы с декораторами в NestJS и TypeORM.
  `,
  nestjs: `
    NestJS — основной backend-фреймворк Виталия (1.5 года коммерческого опыта).
    Архитектура модулей, DI-контейнер, Interceptors, Guards, Pipes, Exception Filters.
    Опыт с @nestjs/microservices, @nestjs/config, @nestjs/typeorm.
    Написание кастомных декораторов и провайдеров.
    Реализация CQRS с @nestjs/cqrs.
  `,
  go: `
    Виталий имеет опыт написания микросервисов на Go (около 1 года).
    Разрабатывал высоконагруженные сервисы для обработки событий.
    Использовал goroutines и channels для конкурентной обработки.
    Опыт с net/http, chi router, sqlx.
  `,
  docker: `
    Docker и Docker Compose используются Виталием ежедневно более 3 лет.
    Написание multi-stage Dockerfile для минимизации образов.
    Опыт с Docker Compose для локальной разработки и staging.
    Базовые знания Kubernetes: Deployments, Services, ConfigMaps, Secrets, Ingress.
  `,
  postgresql: `
    PostgreSQL — основная СУБД в проектах Виталия.
    Глубокое понимание планировщика запросов, использование EXPLAIN ANALYZE.
    Партиционирование таблиц (range и list), оконные функции, CTE.
    Опыт с репликацией (streaming replication), pg_bouncer для пулинга соединений.
    Написание сложных миграций с минимальным downtime (zero-downtime migrations).
  `,
  nextjs: `
    Виталий использует Next.js для fullstack и SSR-проектов около 1.5 лет.
    App Router (Next.js 13+), Server Components, Server Actions.
    Опыт с оптимизацией производительности: ISR, dynamic imports, Image optimization.
    Деплой на Vercel и self-hosted (Docker + nginx).
  `,
  general: `
    Виталий Алексеевич — Fullstack разработчик из Новосибирска с 3 годами коммерческого опыта.
    Специализация: backend-архитектура, микросервисы, геосервисы.
    Основной стек: TypeScript, NestJS, Next.js, Go, PostgreSQL (PostGIS), Docker.
    Открыт к новым предложениям, предпочитает проекты с интересной технической задачей.
    Готов к удалённой работе и релокации.
    Контакты: доступны через форму обратной связи на этом сайте.
  `,
};

type Topic = keyof typeof KNOWLEDGE_BASE;

function getDeveloperExperience(topic: string): string {
  const key = topic.toLowerCase() as Topic;
  return KNOWLEDGE_BASE[key] ?? KNOWLEDGE_BASE['general'];
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI;

  constructor(private readonly config: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.config.getOrThrow<string>('OPENAI_API_KEY'),
    });
  }

  async chat(messages: ChatMessageDto[]): Promise<string> {
    const tools: OpenAI.Chat.ChatCompletionTool[] = [
      {
        type: 'function',
        function: {
          name: 'getDeveloperExperience',
          description:
            'Получить информацию об опыте и навыках разработчика по конкретной теме. ' +
            'Используй этот инструмент, когда пользователь спрашивает о конкретных технологиях или опыте.',
          parameters: {
            type: 'object',
            properties: {
              topic: {
                type: 'string',
                enum: [
                  'grpc',
                  'postgis',
                  'microservices',
                  'typescript',
                  'nestjs',
                  'go',
                  'docker',
                  'postgresql',
                  'nextjs',
                  'general',
                ],
                description:
                  'Тема для поиска опыта. Используй "general" для общей информации о разработчике.',
              },
            },
            required: ['topic'],
          },
        },
      },
    ];

    const systemPrompt = `Ты — AI-ассистент на сайте-портфолио Виталия Алексеевича, Fullstack разработчика.
Твоя задача — отвечать на вопросы рекрутеров и потенциальных работодателей об опыте Виталия.
Общайся профессионально, но дружелюбно. Отвечай на том языке, на котором спрашивают.
Когда тебя спрашивают о конкретной технологии или опыте — ВСЕГДА используй инструмент getDeveloperExperience,
чтобы получить точные данные, а не придумывать их. Не выдумывай информацию, которой нет в базе знаний.
Если вопрос не связан с Виталием или разработкой — вежливо верни разговор к теме.`;

    const openAiMessages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: 'system', content: systemPrompt },
      ...messages.map((m) => ({ role: m.role, content: m.content })),
    ];

    try {
      // Первый вызов — AI может решить использовать tool
      const firstResponse = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: openAiMessages,
        tools,
        tool_choice: 'auto',
        max_tokens: 1000,
      });

      const firstChoice = firstResponse.choices[0];

      // Если AI решил вызвать tool — обрабатываем
      if (firstChoice.finish_reason === 'tool_calls' && firstChoice.message.tool_calls) {
        const toolResults: OpenAI.Chat.ChatCompletionMessageParam[] = [];

        for (const toolCall of firstChoice.message.tool_calls) {
          if (toolCall.function.name === 'getDeveloperExperience') {
            const args = JSON.parse(toolCall.function.arguments) as { topic: string };
            const result = getDeveloperExperience(args.topic);

            toolResults.push({
              role: 'tool',
              tool_call_id: toolCall.id,
              content: result,
            });
          }
        }

        // Второй вызов — AI формирует ответ на основе данных из tool
        const secondResponse = await this.openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            ...openAiMessages,
            firstChoice.message,
            ...toolResults,
          ],
          max_tokens: 1000,
        });

        return secondResponse.choices[0].message.content ?? 'Не удалось получить ответ.';
      }

      return firstChoice.message.content ?? 'Не удалось получить ответ.';
    } catch (err) {
      this.logger.error('OpenAI API error', err);
      throw new InternalServerErrorException(
        'Ошибка AI-сервиса. Попробуйте позже.',
      );
    }
  }
}
