import React from 'react';
import { cn } from '@/src/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'flat' | 'outline';
  children?: React.ReactNode;
}

export const Card = ({ className, variant = 'elevated', children, ...props }: CardProps) => {
  const variants = {
    elevated: 'bg-white shadow-sm border border-zinc-100',
    flat: 'bg-zinc-50 border-transparent',
    outline: 'bg-transparent border border-zinc-200',
  };

  return (
    <div
      className={cn('rounded-2xl p-4', variants[variant], className)}
      {...props}
    >
      {children}
    </div>
  );
};
