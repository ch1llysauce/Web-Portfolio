import React from 'react';
import { journeyMilestones } from '../../data/journey';
import { Terminal, Globe, Code2, Server, Smartphone, Cpu, Layers } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';

const milestoneIcons = [
    Terminal,
    Globe,
    Code2,
    Server,
    Smartphone,
    Layers,
    Cpu,
];

export const Journey: React.FC = () => {
    return (
        <section id="journey" className="scroll-mt-24 space-y-6">
            {/* Section Tag */}
            <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium tracking-widest bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 uppercase">
                    04 · Development Journey
                </span>
            </div>

            {/* Timeline Container */}
            <div className="relative rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-6 sm:p-8 shadow-sm dark:shadow-xl overflow-hidden">
                {/* Timeline Layout */}
                <div className="relative flex flex-col md:grid md:grid-cols-7 gap-6 md:gap-3 z-10">
                    {/* Horizontal Line (Desktop) — spans strictly from center of node 01 to center of node 07 */}
                    <div
                        className="hidden md:block absolute top-[22px] h-px bg-slate-200 dark:bg-white/10 z-0 pointer-events-none"
                        style={{
                            left: 'calc((100% - 72px) / 14)',
                            right: 'calc((100% - 72px) / 14)',
                        }}
                    />

                    {journeyMilestones.map((item, idx) => {
                        const Icon = milestoneIcons[idx % milestoneIcons.length];
                        return (
                            <ScrollReveal key={item.id} className="h-full">
                                <div className="relative flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-4 md:gap-3 group">
                                    {/* Vertical Line Segments (Mobile) — exact center-to-center across gap-6 */}
                                    {idx > 0 && (
                                        <div className="md:hidden absolute left-[19.5px] sm:left-[21.5px] top-0 h-[20px] sm:h-[22px] w-px bg-slate-200 dark:bg-white/10 z-0 pointer-events-none" />
                                    )}
                                    {idx < journeyMilestones.length - 1 && (
                                        <div className="md:hidden absolute left-[19.5px] sm:left-[21.5px] top-[20px] sm:top-[22px] -bottom-6 w-px bg-slate-200 dark:bg-white/10 z-0 pointer-events-none" />
                                    )}

                                    {/* Uniform Indigo Icon Node */}
                                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white dark:bg-[#12182b] border border-slate-300 dark:border-white/15 group-hover:border-indigo-500 dark:group-hover:border-indigo-400 flex items-center justify-center shadow-xs transition-colors duration-200 shrink-0 relative z-20">
                                        <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                    </div>

                                    {/* Info Text */}
                                    <div className="space-y-1 flex-1">
                                        <h4 className="text-xs font-bold text-slate-900 dark:text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
                                            {item.title}
                                        </h4>
                                        <p className="text-[11px] font-mono font-medium text-indigo-600 dark:text-indigo-400">
                                            {item.year} · {item.subtitle}
                                        </p>
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug pt-0.5">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
