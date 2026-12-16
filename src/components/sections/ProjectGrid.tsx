import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../../data/projects';
import type { ProjectCategory } from '../../types/projects';
import { ExternalLink, Download, ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useTheme } from '../../context/ThemeContext';

type FilterTab = 'all' | 'web' | 'mobile' | 'ai' | 'fullstack';

const filterTabs: { label: string; value: FilterTab }[] = [
    { label: 'All', value: 'all' },
    { label: 'Web', value: 'web' },
    { label: 'Mobile', value: 'mobile' },
    { label: 'AI', value: 'ai' },
    { label: 'Full-Stack', value: 'fullstack' },
];

export const ProjectGrid: React.FC = () => {
    const { theme } = useTheme();
    const [activeTab, setActiveTab] = useState<FilterTab>('all');

    const showcaseProjects = projects.filter((project) => {
        if (activeTab === 'all') return true;
        return project.category.includes(activeTab as ProjectCategory);
    });

    return (
        <section id="showcase" className="space-y-4">
            {/* Section Header & Filter Tabs */}
            <ScrollReveal>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium tracking-widest bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20 uppercase">
                            Projects Showcase
                        </span>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex justify-center sm:justify-end w-full sm:w-auto">
                        <div className="inline-flex max-w-full overflow-x-auto items-center gap-1 bg-slate-100 dark:bg-white/[0.04] p-1 rounded-lg border border-slate-200 dark:border-white/[0.08] no-scrollbar">
                            {filterTabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => setActiveTab(tab.value)}
                                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer outline-none focus:outline-none select-none ${
                                        activeTab === tab.value
                                            ? 'bg-sky-600 dark:bg-sky-600 text-white shadow-sm'
                                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                                    }`}
                                    style={{ fontFamily: "'Inter', sans-serif" }}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </ScrollReveal>

            {/* Showcase Grid */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <AnimatePresence mode="popLayout">
                    {showcaseProjects.map((project) => {
                        const activeImage = theme === 'light'
                            ? (project.image_light || project.image || project.image_dark)
                            : (project.image_dark || project.image || project.image_light);

                        return (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.05 }}
                                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                className="h-full"
                            >
                                <div className="group relative flex flex-col justify-between rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-3.5 transition-all duration-200 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/5 h-full shadow-sm dark:shadow-xl">
                                    <div className="space-y-2.5">
                                        {/* Thumbnail Preview Area — Clickable to open live project */}
                                        {(() => {
                                            const mainLink = project.links.web || project.links.apk || project.links.github;
                                            const ContainerTag = mainLink ? 'a' : 'div';
                                            const linkProps = mainLink ? { href: mainLink, target: '_blank', rel: 'noreferrer', title: `Open ${project.title}` } : {};

                                            return (
                                                <ContainerTag
                                                    {...linkProps}
                                                    className="block relative aspect-video w-full rounded-lg bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.07] flex items-center justify-center overflow-hidden cursor-pointer group-hover:border-sky-500/40 transition-colors"
                                                >
                                                    {activeImage ? (
                                                        <img
                                                            key={activeImage}
                                                            src={activeImage}
                                                            alt={project.title}
                                                            className={`w-full h-full rounded-md ${project.image_position === 'object-contain' ? 'object-contain' : 'object-cover'} ${project.image_position === 'object-left-top' ? 'object-left-top' : project.image_position || 'object-center'} group-hover:scale-[1.02] transition-transform duration-300`}
                                                            onError={(e) => {
                                                                (e.target as HTMLElement).style.display = 'none';
                                                                const fallback = (e.target as HTMLElement).nextElementSibling;
                                                                if (fallback) fallback.classList.remove('hidden');
                                                            }}
                                                        />
                                                    ) : null}
                                                    <div className={`${activeImage ? 'hidden' : 'flex'} w-9 h-9 rounded-md bg-sky-500/10 border border-sky-500/20 items-center justify-center text-sky-600 dark:text-sky-400 font-mono font-bold text-sm`}>
                                                        &lt;/&gt;
                                                    </div>
                                                </ContainerTag>
                                            );
                                        })()}

                                        {/* Title & Tech */}
                                        <div>
                                            <Link
                                                to={`/projects/${project.slug}`}
                                                className="block text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors line-clamp-1"
                                                style={{ fontFamily: "'Inter', sans-serif" }}
                                            >
                                                {project.title}
                                            </Link>
                                            <p className="text-[10px] sm:text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                                                {project.tech_stack.join(', ')}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Quick links */}
                                    <div className="flex items-center gap-2 pt-2.5 border-t border-slate-200 dark:border-white/[0.06] mt-2.5">
                                        {project.links.web && (
                                            <a href={project.links.web} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300 transition-colors p-1" title="Live Demo">
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        )}
                                        {project.links.apk && (
                                            <a href={project.links.apk} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300 transition-colors p-1" title="Download APK">
                                                <Download className="w-3.5 h-3.5" />
                                            </a>
                                        )}
                                        {project.links.github && (
                                            <a href={project.links.github} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-1" title="GitHub">
                                                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                                </svg>
                                            </a>
                                        )}
                                        <Link
                                            to={`/projects/${project.slug}`}
                                            className="ml-auto inline-flex items-center gap-0.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300 transition-colors"
                                        >
                                            <span>Details</span>
                                            <ArrowUpRight className="w-3 h-3" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </motion.div>
        </section>
    );
};
