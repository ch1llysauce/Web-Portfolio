import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { ProjectCard } from '../ui/ProjectCard';
import { ScrollReveal } from '../ui/ScrollReveal';

export const FeaturedProjects: React.FC = () => {
    const featured = projects.filter((p) => p.featured);

    return (
        <section id="projects" className="scroll-mt-24 space-y-6">
            {/* Section Tag */}
            <div className="flex items-center justify-between gap-4">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium tracking-widest bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 uppercase">
                    03 · Featured Projects
                </span>
                <Link
                    to="/projects"
                    className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                    <span>All projects ({projects.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                </Link>
            </div>

            {/* 3-Column Uniform Grid with Individual Card Scroll Reveals */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((project) => (
                    <ScrollReveal key={project.id || project.slug} className="h-full">
                        <ProjectCard project={project} />
                    </ScrollReveal>
                ))}
            </div>

            {/* Footer CTA */}
            <div className="flex justify-center pt-2">
                <Link
                    to="/projects"
                    className="inline-flex items-center justify-center font-medium rounded-lg px-5 py-2.5 text-sm gap-2 bg-white/90 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/[0.1] hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-300 active:scale-[0.98] transition-all shadow-sm"
                >
                    <span>View All Projects</span>
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </section>
    );
};
