import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { useChatWithAi } from '@/features/chat-with-ai/useChatWithAi';
import { cn } from '@/shared/lib/cn';

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, sendMessage, isLoading, error } = useChatWithAi();
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Авто-скролл к последнему сообщению
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Фокус на инпут при открытии
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Кнопка открытия */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Открыть AI-чат"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-accent text-ink flex items-center justify-center hover:bg-accent/90 transition-all active:scale-95 shadow-lg shadow-accent/20"
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>

      {/* Панель чата */}
      <div
        className={cn(
          'fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-ink border border-paper/15 flex flex-col shadow-2xl transition-all duration-300 origin-bottom-right',
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none',
        )}
        style={{ maxHeight: '560px' }}
      >
        {/* Шапка */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-paper/10">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <div>
            <p className="text-sm font-semibold">AI-ассистент</p>
            <p className="font-mono text-xs text-muted">Виталий Алексеевич · GPT-4o mini</p>
          </div>
        </div>

        {/* Сообщения */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={cn(
                'flex flex-col gap-1 max-w-[85%] text-sm leading-relaxed',
                msg.role === 'user' ? 'ml-auto items-end' : 'items-start',
              )}
            >
              <span className="font-mono text-[10px] text-muted uppercase tracking-widest">
                {msg.role === 'user' ? 'Вы' : 'AI'}
              </span>
              <div
                className={cn(
                  'px-3 py-2',
                  msg.role === 'user'
                    ? 'bg-accent text-ink font-medium'
                    : 'bg-paper/8 text-paper/90 border border-paper/10',
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex flex-col gap-1 items-start">
              <span className="font-mono text-[10px] text-muted uppercase tracking-widest">AI</span>
              <div className="bg-paper/8 border border-paper/10 px-3 py-2">
                <TypingDots />
              </div>
            </div>
          )}

          {error && (
            <p className="text-red-400 text-xs font-mono text-center">{error}</p>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Саджесты */}
        {messages.length === 1 && (
          <div className="px-4 pb-2 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => { sendMessage(s); }}
                className="text-xs font-mono border border-paper/15 text-muted px-2 py-1 hover:border-accent hover:text-accent transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Инпут */}
        <div className="flex items-center gap-2 px-4 py-3 border-t border-paper/10">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Спросите об опыте..."
            disabled={isLoading}
            className="flex-1 bg-transparent text-paper text-sm placeholder:text-muted/50 focus:outline-none disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="text-accent disabled:opacity-30 hover:opacity-70 transition-opacity"
            aria-label="Отправить"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </>
  );
}

const SUGGESTIONS = [
  'Расскажи о gRPC',
  'Опыт с PostGIS?',
  'Микросервисы',
  'Готов к релокации?',
];

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function TypingDots() {
  return (
    <span className="flex gap-1 items-center h-4">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-paper/40 animate-bounce"
          style={{ animationDelay: `${i * 150}ms`, animationDuration: '800ms' }}
        />
      ))}
    </span>
  );
}
