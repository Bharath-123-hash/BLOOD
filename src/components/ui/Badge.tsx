import React from 'react';
import { cn } from '@/src/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'urgent';
  children?: React.ReactNode;
  className?: string;
}

export const Badge = ({ className, variant = 'neutral', children, ...props }: BadgeProps) => {
  const variants = {
    success: 'bg-emerald-100 text-emerald-700 font-semibold',
    warning: 'bg-amber-100 text-amber-700 font-semibold',
    error: 'bg-rose-100 text-rose-700 font-semibold',
    info: 'bg-blue-100 text-blue-700 font-semibold',
    neutral: 'bg-zinc-100 text-zinc-600 font-medium',
    urgent: 'bg-red-600 text-white font-bold animate-pulse px-2 shadow-sm',
  };

  return (
    <span
      className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs', variants[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
};
