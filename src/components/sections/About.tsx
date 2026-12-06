import React from 'react';
import { Code2, GraduationCap, MapPin, Briefcase, Layers } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';

export const About: React.FC = () => {
    return (
        <ScrollReveal className="h-full">
            <div className="space-y-4 h-full flex flex-col justify-between">
                {/* Section Tag */}
                <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium tracking-widest bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 uppercase">
                        01 · About Me
                    </span>
                </div>

                <div className="rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-4 sm:p-6 space-y-4 sm:space-y-5 flex-grow flex flex-col justify-between shadow-sm dark:shadow-xl">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-5">
                        {/* Avatar photo */}
                        <div className="relative shrink-0 flex flex-col items-center">
                            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-lg overflow-hidden border border-slate-300 dark:border-white/15 shadow-sm flex items-center justify-center bg-slate-100 dark:bg-white/[0.04]">
                                <img
                                    src="/2x2.png"
                                    alt="Chilldon Paul Carreon"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLElement).style.display = 'none';
                                        const fallback = (e.target as HTMLElement).nextElementSibling;
                                        if (fallback) fallback.classList.remove('hidden');
                                    }}
                                />
                                <div className="hidden flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                                    <Code2 className="w-8 h-8 sm:w-10 sm:h-10" />
                                </div>
                            </div>
                            <div className="mt-2">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                                    Available for work
                                </span>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="space-y-2 text-center sm:text-left flex-1">
                            <h2 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Geist', sans-serif" }}>
                                Chilldon Paul Carreon
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                I&apos;m a senior Computer Science student focused on full-stack web, mobile, and AI applications.
                            </p>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                I work across React, TypeScript, Node.js, MongoDB, React Native, and Flutter, taking projects from database schema and API design to responsive mobile and web UIs.
                            </p>
                        </div>
                    </div>

                    {/* Bottom Bento Highlights (2x2 Grid on ALL screens) */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-2.5 pt-3 border-t border-slate-200 dark:border-white/[0.06]">
                        {/* 1. Education */}
                        <div className="rounded-lg bg-slate-50/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] p-2 sm:p-2.5 flex items-start gap-2 sm:gap-2.5">
                            <div className="p-1.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
                                <GraduationCap className="w-3.5 h-3.5" />
                            </div>
                            <div className="space-y-0.5 min-w-0">
                                <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Education</div>
                                <div className="text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white leading-tight">BS Computer Science</div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">TIP QC · 4th Year</div>
                            </div>
                        </div>

                        {/* 2. Location */}
                        <div className="rounded-lg bg-slate-50/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] p-2 sm:p-2.5 flex items-start gap-2 sm:gap-2.5">
                            <div className="p-1.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
                                <MapPin className="w-3.5 h-3.5" />
                            </div>
                            <div className="space-y-0.5 min-w-0">
                                <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Location</div>
                                <div className="text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white leading-tight">Quezon City, PH</div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">On-site · Hybrid · Remote</div>
                            </div>
                        </div>

                        {/* 3. Target Role */}
                        <div className="rounded-lg bg-slate-50/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] p-2 sm:p-2.5 flex items-start gap-2 sm:gap-2.5">
                            <div className="p-1.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
                                <Briefcase className="w-3.5 h-3.5" />
                            </div>
                            <div className="space-y-0.5 min-w-0">
                                <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Target Role</div>
                                <div className="text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white leading-tight">Software Developer</div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">Full-Stack &amp; Mobile</div>
                            </div>
                        </div>

                        {/* 4. Core Stack */}
                        <div className="rounded-lg bg-slate-50/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] p-2 sm:p-2.5 flex items-start gap-2 sm:gap-2.5">
                            <div className="p-1.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
                                <Layers className="w-3.5 h-3.5" />
                            </div>
                            <div className="space-y-0.5 min-w-0">
                                <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Core Stack</div>
                                <div className="text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white leading-tight">MERN &amp; Mobile</div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">React Native · Flutter · AI</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ScrollReveal>
    );
};
