import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Textarea } from '@/shared/ui';
import { useSendContact } from '@/features/send-contact/useSendContact';

const schema = z.object({
  name: z
    .string()
    .min(2, 'Минимум 2 символа')
    .max(100, 'Слишком длинное имя'),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{6,14}$/, 'Введите корректный номер телефона'),
  email: z
    .string()
    .email('Введите корректный email'),
  comment: z
    .string()
    .min(10, 'Минимум 10 символов')
    .max(2000, 'Максимум 2000 символов'),
});

type FormValues = z.infer<typeof schema>;

export function ContactFormWidget() {
  const { send, reset: resetState, isLoading, isSuccess, isError, errorMessage } =
    useSendContact();

  const {
    register,
    handleSubmit,
    reset: resetForm,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    await send(data);
  };

  const handleReset = () => {
    resetForm();
    resetState();
  };

  return (
    <section id="contact" className="px-6 md:px-16 lg:px-24 py-24 md:py-32 border-t border-paper/10">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

        {/* Левая колонка — текст */}
        <div>
          <div className="flex items-baseline gap-6 mb-8">
            <span className="font-mono text-xs text-muted tracking-widest uppercase">03</span>
            <h2 className="text-4xl md:text-5xl font-extrabold">Контакты</h2>
          </div>
          <p className="text-paper/60 text-sm leading-relaxed max-w-sm">
            Готов рассмотреть интересные предложения. Расскажите о проекте —
            отвечу в течение 24 часов.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted w-16">Email</span>
              <span className="text-paper text-sm">egoshinvit@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted w-16">Город</span>
              <span className="text-paper text-sm">Новосибирск</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted w-16">Формат</span>
              <span className="text-paper text-sm">Удалённо / Релокация</span>
            </div>
          </div>
        </div>

        {/* Правая колонка — форма */}
        <div>
          {isSuccess ? (
            <SuccessState onReset={handleReset} />
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-7" noValidate>
              <Input
                label="Имя"
                placeholder="Александр"
                error={errors.name?.message}
                {...register('name')}
              />
              <Input
                label="Телефон"
                placeholder="+7 999 123-45-67"
                type="tel"
                error={errors.phone?.message}
                {...register('phone')}
              />
              <Input
                label="Email"
                placeholder="alex@company.ru"
                type="email"
                error={errors.email?.message}
                {...register('email')}
              />
              <Textarea
                label="Комментарий"
                placeholder="Расскажите о проекте, стеке, задачах..."
                error={errors.comment?.message}
                {...register('comment')}
              />

              {isError && (
                <p className="text-red-400 text-sm font-mono">{errorMessage}</p>
              )}

              <Button type="submit" loading={isLoading} className="w-full">
                Отправить сообщение
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div className="text-center py-8">
      <div className="text-5xl mb-6">✓</div>
      <h3 className="text-xl font-bold mb-2">Сообщение отправлено!</h3>
      <p className="text-paper/60 text-sm mb-8">
        Проверьте почту — я выслал копию вашего сообщения. Отвечу в течение 24 часов.
      </p>
      <Button variant="ghost" onClick={onReset}>
        Отправить ещё
      </Button>
    </div>
  );
}
