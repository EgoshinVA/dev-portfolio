interface SkillItem {
  name: string;
  note: string;
}

interface SkillGroup {
  category: string;
  items: SkillItem[];
}

const STACK: SkillGroup[] = [
  {
    category: 'Backend',
    items: [
      { name: 'NestJS', note: '1.5 года' },
      { name: 'Node.js', note: 'основа' },
      { name: 'Go', note: '1 год' },
      { name: 'gRPC / Protobuf', note: 'микросервисы' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'TypeScript', note: '3+ года' },
      { name: 'React', note: 'SPA & SSR' },
      { name: 'Next.js', note: 'App Router' },
      { name: 'Tailwind CSS', note: 'стилизация' },
    ],
  },
  {
    category: 'Данные',
    items: [
      { name: 'PostgreSQL', note: 'основная СУБД' },
      { name: 'PostGIS', note: 'геоданные' },
      { name: 'RabbitMQ / Kafka', note: 'события' },
      { name: 'Redis', note: 'кэш / очереди' },
    ],
  },
  {
    category: 'Инфраструктура',
    items: [
      { name: 'Docker', note: 'ежедневно' },
      { name: 'Kubernetes', note: 'базовый опыт' },
      { name: 'GitHub Actions', note: 'CI/CD' },
      { name: 'nginx', note: 'reverse proxy' },
    ],
  },
];

const PATTERNS = [
  'Transactional Outbox',
  'Saga (оркестрация)',
  'Database-per-Service',
  'Event Sourcing',
  'CQRS',
  'Domain Events',
  'API Gateway',
  'Circuit Breaker',
];

export function StackWidget() {
  return (
    <section id="stack" className="px-6 md:px-16 lg:px-24 py-24 md:py-32">
      <div className="max-w-5xl mx-auto">
        {/* Заголовок */}
        <div className="flex items-baseline gap-6 mb-16">
          <span className="font-mono text-xs text-muted tracking-widest uppercase">02</span>
          <h2 className="text-4xl md:text-5xl font-extrabold">Стек и опыт</h2>
        </div>

        {/* Сетка навыков */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-paper/10">
          {STACK.map((group) => (
            <div key={group.category} className="bg-ink p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-accent mb-5">
                {group.category}
              </p>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item.name} className="flex flex-col gap-0.5">
                    <span className="text-paper font-semibold text-sm">{item.name}</span>
                    <span className="font-mono text-xs text-muted">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Архитектурные паттерны */}
        <div className="mt-12">
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-5">
            Архитектурные паттерны
          </p>
          <div className="flex flex-wrap gap-2">
            {PATTERNS.map((p) => (
              <span
                key={p}
                className="border border-paper/15 text-paper/70 text-xs font-mono px-3 py-1.5 hover:border-accent hover:text-accent transition-colors"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Биография */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
              О проектах
            </p>
            <p className="text-paper/70 text-sm leading-relaxed">
              Участвовал в разработке геосервисов с PostGIS — строил геозоны, реализовывал K-NN поиск
              и пространственные агрегации. Проектировал Outbox-паттерн с CDC через Debezium для
              надёжной доставки событий между сервисами.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
              Подход к работе
            </p>
            <p className="text-paper/70 text-sm leading-relaxed">
              Ценю чистую архитектуру и читаемость кода. Предпочитаю решать сложные задачи
              с ясным разделением ответственности. Люблю проекты, где инженерный
              вызов важнее количества CRUD-эндпоинтов.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
