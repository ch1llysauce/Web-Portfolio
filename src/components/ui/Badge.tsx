import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'tech' | 'status' | 'category' | 'counter';
}

export const Badge: React.FC<BadgeProps> = ({
    children,
    className = '',
    variant = 'tech'
}) => {
    const baseStyles = 'inline-flex items-center font-mono font-medium transition-colors';

    const variants = {
        tech: 'px-2.5 py-0.5 rounded-md text-[11px] bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.08] hover:border-indigo-500/40',
        status: 'px-3 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20',
        category: 'px-2.5 py-0.5 rounded-md text-[10px] tracking-wider uppercase bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20',
        counter: 'px-3 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/[0.08]',
    };

    return (
        <span className={`${baseStyles} ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};
