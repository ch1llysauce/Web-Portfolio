import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Download, Maximize2, X } from 'lucide-react';
import { projects } from '../data/projects';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';

export const ProjectDetails: React.FC = () => {
  const { theme } = useTheme();
  const { slug } = useParams<{ slug: string }>();
  const [lightboxSlug, setLightboxSlug] = useState<string | null>(null);
  const isLightboxOpen = Boolean(slug && lightboxSlug === slug);
  const projectIndex = projects.findIndex((p) => p.slug === slug || p.id === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxSlug(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: "'Geist', sans-serif" }}>
          Project Not Found
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm">The project you are looking for does not exist or has been moved.</p>
        <Link to="/projects">
          <Button variant="primary" size="md">
            Back to All Projects
          </Button>
        </Link>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  const activeImage = theme === 'light'
    ? (project.image_light || project.image || project.image_dark)
    : (project.image_dark || project.image || project.image_light);

  const hasHighlights = Boolean(project.highlights && project.highlights.length > 0);

  return (
    <>
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 space-y-6">
        {/* Back Button */}
        <div>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-white/95 dark:bg-[#12182b]/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/[0.12] hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-300 shadow-sm active:scale-[0.98] transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-sky-600 dark:text-sky-400 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* 2-Column Hero Split (Info Left + Media Right on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Header Info */}
          <div className={`${activeImage ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-4`}>
            <div className="flex flex-wrap gap-2">
              {project.category.map((cat) => (
                <Badge key={cat} variant="category">
                  {cat}
                </Badge>
              ))}
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 dark:text-white tracking-[-0.03em] leading-tight"
              style={{ fontFamily: "'Geist', sans-serif" }}
            >
              {project.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.links.web && (
                <Button variant="primary" size="md" href={project.links.web} external>
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </Button>
              )}
              {project.links.apk && (
                <Button variant={project.links.web ? 'outline' : 'primary'} size="md" href={project.links.apk} external>
                  <Download className="w-4 h-4" />
                  <span>Download APK</span>
                </Button>
              )}
              {project.links.github && (
                <Button variant="outline" size="md" href={project.links.github} external>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>Source Code</span>
                </Button>
              )}
            </div>
          </div>

          {/* Hero / Media Preview (Click to Zoom) */}
          {activeImage && (
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setLightboxSlug(slug ?? null)}
                className="group relative block w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#161c2e] border border-slate-200 dark:border-white/[0.08] hover:border-sky-500/50 ring-1 ring-inset ring-black/[0.03] dark:ring-white/[0.04] shadow-lg dark:shadow-2xl cursor-zoom-in transition-colors text-left"
                title={`View ${project.title} screenshot full size`}
              >
                <img
                  key={activeImage}
                  src={activeImage}
                  alt={project.title}
                  className="block w-full h-auto transition-transform duration-300 group-hover:scale-[1.01]"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-slate-900/75 text-white backdrop-blur-sm border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-3 h-3" />
                  <span>Zoom</span>
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Highlights & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {hasHighlights && (
            <div className="lg:col-span-8 rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-6 space-y-3 shadow-sm dark:shadow-xl">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Architecture &amp; Highlights
              </h2>
              <ul className="space-y-2.5 pt-1">
                {project.highlights!.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack Breakdown */}
          <div className={`${hasHighlights ? 'lg:col-span-4' : 'lg:col-span-12'} rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-6 space-y-3 shadow-sm dark:shadow-xl`}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Technologies &amp; Tools Used
            </h2>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.tech_stack.map((tech) => (
                <Badge key={tech} variant="tech" className="text-xs py-1 px-3">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Project Navigation Footer */}
        {(prevProject || nextProject) && (
          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5 sm:gap-3 pt-4 border-t border-slate-200 dark:border-white/[0.08]">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group flex items-center gap-2 px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-300 transition-colors text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm min-w-0"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span className="leading-snug text-left">{prevProject.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group flex items-center justify-end gap-2 px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-300 transition-colors text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm min-w-0"
              >
                <span className="leading-snug text-right">{nextProject.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        )}
      </article>

      {/* Full-Size Screenshot Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && activeImage && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-900/70 dark:bg-black/80 backdrop-blur-md cursor-pointer"
              onClick={() => setLightboxSlug(null)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', damping: 26, stiffness: 350 }}
              className="relative z-10 w-full max-w-6xl flex flex-col items-end gap-2"
            >
              <button
                type="button"
                onClick={() => setLightboxSlug(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/95 dark:bg-[#12182b]/95 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:border-sky-500/50 shadow-lg cursor-pointer transition-colors"
                aria-label="Close full-size preview"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close (Esc)</span>
              </button>
              <div className="w-full overflow-hidden rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0b1020] shadow-2xl">
                <img
                  src={activeImage}
                  alt={project.title}
                  className="block w-full max-h-[84dvh] object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
