import { useState } from 'react';
import { api } from '@/shared/api';
import type { ContactDto, ContactResponseDto } from '@portfolio/shared';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useSendContact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const send = async (data: ContactDto) => {
    setStatus('loading');
    setErrorMessage(null);

    try {
      await api.post<ContactResponseDto>('/contact', data);
      setStatus('success');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Произошла ошибка. Попробуйте позже.',
      );
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setErrorMessage(null);
  };

  return {
    send,
    reset,
    isLoading: status === 'loading',
    isSuccess: status === 'success',
    isError: status === 'error',
    errorMessage,
  };
}
