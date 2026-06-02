import { useState, useCallback } from 'react';
import { api } from '@/shared/api';
import type { ChatMessageDto, ChatResponseDto } from '@portfolio/shared';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export function useChatWithAi() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Привет! Я AI-ассистент Виталия. Могу рассказать о его опыте, стеке и проектах. Что вас интересует?',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: text.trim() };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Отправляем всю историю, чтобы AI имел контекст разговора
      const history: ChatMessageDto[] = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await api.post<ChatResponseDto>('/chat', {
        messages: history,
      });

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: response.message },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Ошибка соединения с AI.';
      setError(msg);
      // Убираем сообщение пользователя если запрос провалился
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading]);

  return { messages, sendMessage, isLoading, error };
}
