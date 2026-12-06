import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogoMark } from './LogoMark';

/**
 * Brief (~400ms) <C/> brand intro with full Light/Dark parity and no fake progress timers.
 */
export const LoadingScreen: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, prefersReducedMotion ? 100 : 400);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-50 dark:bg-[#0b1020] pointer-events-none"
                    aria-hidden="true"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col items-center"
                    >
                        <LogoMark showWordmark={false} className="scale-150 sm:scale-[1.75] origin-center" />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
