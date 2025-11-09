'use client';

import { cn } from '@/lib/utils';
import React from 'react';

type UIButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline' | 'ghost';
};

export const UIButton = React.forwardRef<HTMLButtonElement, UIButtonProps>(
  ({ className, variant = 'primary', disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50',
          variant === 'primary' && 'bg-primary text-white hover:bg-primary-dark focus-visible:ring-primary/60',
          variant === 'outline' &&
            'border border-slate-700/80 bg-slate-900/60 text-slate-100 hover:border-primary hover:text-primary focus-visible:ring-primary/40',
          variant === 'ghost' && 'bg-transparent text-slate-300 hover:text-white',
          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

UIButton.displayName = 'UIButton';
