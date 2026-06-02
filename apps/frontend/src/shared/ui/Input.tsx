import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../lib/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-xs font-mono uppercase tracking-widest text-muted"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full bg-transparent border-b border-paper/20 py-2.5 text-paper placeholder:text-muted/50 text-sm font-sans',
            'focus:outline-none focus:border-accent transition-colors duration-200',
            error && 'border-red-500 focus:border-red-500',
            className,
          )}
          {...props}
        />
        {error && (
          <span className="text-xs text-red-400 font-mono">{error}</span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
