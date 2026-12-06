import React, { useId } from 'react';
import { useTheme } from '../../context/ThemeContext';

/**
 * <C/> logo mark — "Chilly" rendered as a self-closing JSX component tag.
 */
export const LogoMark: React.FC<{ className?: string; showWordmark?: boolean }> = ({
    className = '',
    showWordmark = true,
}) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const uid = useId();
    const gradientId = `${uid}-${isDark ? 'dark' : 'light'}`;

    return (
        <div className={`flex items-center gap-2 select-none pointer-events-none bg-transparent [-webkit-tap-highlight-color:transparent] [-webkit-user-select:none] ${className}`}>
            <svg width="52" height="26" viewBox="0 0 168 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="overflow-visible flex-shrink-0">
                <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                        {isDark ? (
                            <>
                                <stop offset="0%" stopColor="#818cf8" />
                                <stop offset="100%" stopColor="#38bdf8" />
                            </>
                        ) : (
                            <>
                                <stop offset="0%" stopColor="#4f46e5" />
                                <stop offset="100%" stopColor="#0284c7" />
                            </>
                        )}
                    </linearGradient>
                </defs>

                <g>
                    <text x="10" y="56" fontFamily="'Fira Code', monospace" fontWeight="700" fontSize="48" fill={`url(#${gradientId})`}>
                        {'<'}
                    </text>
                    <text x="54" y="60" fontFamily="'Geist', sans-serif" fontWeight="800" fontSize="56" fill={`url(#${gradientId})`}>
                        C
                    </text>
                    <text x="108" y="56" fontFamily="'Fira Code', monospace" fontWeight="700" fontSize="48" fill={`url(#${gradientId})`}>
                        {'/>'}
                    </text>
                </g>
            </svg>

            {showWordmark && (
                <span
                    className="font-extrabold text-lg sm:text-xl tracking-wider text-slate-900 dark:text-white uppercase"
                    style={{ fontFamily: "'Geist', sans-serif" }}
                >
                    CHILLY
                </span>
            )}
        </div>
    );
};
