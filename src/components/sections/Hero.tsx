import React from 'react';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
    return (
        <section id="hero" className="relative pt-28 pb-2 md:pt-36 md:pb-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    {/* Display Headline & Discipline Line */}
                    <div className="space-y-3">
                        <h1
                            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.06] text-slate-900 dark:text-white"
                            style={{ fontFamily: "'Geist', sans-serif" }}
                        >
                            Hi, I&apos;m{' '}
                            <span className="text-sky-600 dark:text-cyan-400">
                                Chilly.
                            </span>
                            <br />
                            Software Developer.
                        </h1>

                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tracking-[0.14em] uppercase">
                            Full-Stack &nbsp;·&nbsp; Mobile &nbsp;·&nbsp; AI
                        </p>
                    </div>

                    {/* Grounded Intro */}
                    <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-normal">
                        I build full-stack web applications with React and Node.js, mobile apps with
                        React Native and Flutter, and practical AI integrations.
                    </p>

                    {/* Primary & Secondary CTAs */}
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <Button
                            variant="primary"
                            size="md"
                            onClick={() => {
                                const el = document.getElementById('projects');
                                if (el) {
                                    const y = el.getBoundingClientRect().top + window.pageYOffset - 90;
                                    window.scrollTo({ top: y, behavior: 'smooth' });
                                }
                            }}
                        >
                            View Projects
                        </Button>
                        <Button
                            variant="outline"
                            size="md"
                            href="https://github.com/ch1llysauce"
                            external
                        >
                            <svg className="w-4 h-4 mr-1.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                            GitHub
                        </Button>
                    </div>
                </div>

                {/* Subtle section divider */}
                <div className="mt-10 md:mt-14 h-px bg-slate-200/80 dark:bg-white/[0.08]" />
            </div>
        </section>
    );
};
