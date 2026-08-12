import React from 'react';

interface GoldBadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'emerald' | 'amber' | 'rose' | 'slate' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const GoldBadge: React.FC<GoldBadgeProps> = ({
  children,
  variant = 'gold',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs font-medium',
    md: 'px-2.5 py-1 text-xs font-semibold',
    lg: 'px-3 py-1.5 text-sm font-semibold',
  };

  const variantClasses = {
    gold: 'bg-amber-500/10 text-amber-300 border border-amber-500/30 shadow-sm shadow-amber-500/5',
    emerald: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30',
    amber: 'bg-amber-600/15 text-amber-400 border border-amber-600/30',
    rose: 'bg-rose-500/10 text-rose-400 border border-rose-500/30',
    slate: 'bg-zinc-800 text-zinc-300 border border-zinc-700',
    blue: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/30',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full tracking-wide transition-all ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
