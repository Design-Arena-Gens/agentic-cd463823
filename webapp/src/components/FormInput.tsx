'use client';

import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function FormInput({ label, error, className, ...props }: FormInputProps) {
  const inputId = useId();
  return (
    <label htmlFor={inputId} className="flex flex-col gap-2 text-left">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <input
        id={inputId}
        className={cn(
          'rounded-lg border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/40',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/40',
          className
        )}
        {...props}
      />
      {error ? <span className="text-xs text-red-400">{error}</span> : null}
    </label>
  );
}
