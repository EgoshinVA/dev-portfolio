export function HeroWidget() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 overflow-hidden">
      {/* Фоновая сетка */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f5f4f0 1px, transparent 1px), linear-gradient(to bottom, #f5f4f0 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Акцентный блок */}
      <div className="absolute top-12 right-6 md:right-16 font-mono text-xs text-muted tracking-widest uppercase">
        <span className="text-accent">●</span> Открыт к предложениям
      </div>

      <div className="relative max-w-5xl">
        {/* Надпись над именем */}
        <p className="font-mono text-xs tracking-[0.3em] text-muted uppercase mb-6 opacity-0 animate-fade-up">
          Fullstack Developer — Новосибирск
        </p>

        {/* Имя */}
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-sans font-extrabold leading-[0.9] tracking-tight mb-8 opacity-0 animate-fade-up animate-delay-100">
          Виталий
          <br />
          <span className="text-paper/30">Алексеевич</span>
        </h1>

        {/* Описание */}
        <p className="max-w-lg text-muted text-lg leading-relaxed opacity-0 animate-fade-up animate-delay-200">
          3 года коммерческого опыта. Строю микросервисные системы на NestJS и Go,
          работаю с геоданными и проектирую надёжные распределённые архитектуры.
        </p>

        {/* Кнопки */}
        <div className="flex flex-wrap gap-4 mt-10 opacity-0 animate-fade-up animate-delay-300">
          <a
            href="#contact"
            className="bg-accent text-ink px-7 py-3 font-semibold text-sm tracking-wide hover:bg-accent/90 transition-colors active:scale-95 inline-block"
          >
            Написать мне
          </a>
          <a
            href="#stack"
            className="border border-paper/20 text-paper px-7 py-3 font-semibold text-sm tracking-wide hover:border-paper/60 transition-colors active:scale-95 inline-block"
          >
            Мой стек
          </a>
        </div>
      </div>

      {/* Скролл-индикатор */}
      <div className="absolute bottom-10 left-6 md:left-16 flex items-center gap-3 opacity-0 animate-fade-up animate-delay-400">
        <div className="w-px h-12 bg-paper/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full bg-accent animate-[scrollLine_2s_ease-in-out_infinite]" style={{ height: '40%' }} />
        </div>
        <span className="font-mono text-xs text-muted uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  );
}
