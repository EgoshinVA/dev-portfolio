import { HeroWidget } from '@/widgets/hero/HeroWidget';
import { StackWidget } from '@/widgets/stack/StackWidget';
import { ContactFormWidget } from '@/widgets/contact-form/ContactFormWidget';
import { ChatWidget } from '@/widgets/chat/ChatWidget';

export function HomePage() {
  return (
    <main className="bg-ink min-h-screen">
      {/* Навигация */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-16 py-5 bg-ink/80 backdrop-blur-sm border-b border-paper/5">
        <a href="/" className="font-mono text-xs tracking-widest uppercase text-muted hover:text-paper transition-colors">
          VA.dev
        </a>
        <div className="flex items-center gap-8">
          <a href="#stack" className="font-mono text-xs tracking-widest uppercase text-muted hover:text-paper transition-colors hidden sm:block">
            Стек
          </a>
          <a
            href="#contact"
            className="font-mono text-xs tracking-widest uppercase bg-accent text-ink px-4 py-2 hover:bg-accent/90 transition-colors"
          >
            Контакт
          </a>
        </div>
      </nav>

      {/* Секции */}
      <HeroWidget />
      <StackWidget />
      <ContactFormWidget />

      {/* Футер */}
      <footer className="px-6 md:px-16 py-8 border-t border-paper/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} Виталий Алексеевич
        </span>
        <span className="font-mono text-xs text-muted">
          NestJS · React · Go · PostgreSQL
        </span>
      </footer>

      {/* Плавающий AI-чат */}
      <ChatWidget />
    </main>
  );
}
