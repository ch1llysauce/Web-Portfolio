import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';

export const ProjectDetails: React.FC = () => {
  const { theme } = useTheme();
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projects.findIndex((p) => p.slug === slug || p.id === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-40 pb-20 text-center space-y-4">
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

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 space-y-8">
      {/* Back Button */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.category.map((cat) => (
            <Badge key={cat} variant="category">
              {cat}
            </Badge>
          ))}
        </div>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-[-0.03em]"
          style={{ fontFamily: "'Geist', sans-serif" }}
        >
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.description}
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.links.web && (
            <Button variant="primary" size="md" href={project.links.web} external>
              Live Demo
            </Button>
          )}
          {project.links.apk && (
            <Button variant={project.links.web ? 'outline' : 'primary'} size="md" href={project.links.apk} external>
              Download APK
            </Button>
          )}
          {project.links.github && (
            <Button variant="outline" size="md" href={project.links.github} external>
              Source Code
            </Button>
          )}
        </div>
      </div>

      {/* Hero / Media Banner */}
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#161c2e] border border-slate-200 dark:border-white/[0.08] ring-1 ring-inset ring-black/[0.03] dark:ring-white/[0.04] shadow-lg dark:shadow-2xl">
        {activeImage && (
          <img
            key={activeImage}
            src={activeImage}
            alt={project.title}
            className={`w-full h-full ${project.image_position === 'object-contain' ? 'object-contain' : 'object-cover'} ${project.image_position === 'object-left-top' ? 'object-left-top' : project.image_position || 'object-center'}`}
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        )}
      </div>

      {/* Engineering Highlights (if available) */}
      {project.highlights && project.highlights.length > 0 && (
        <div className="rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-6 space-y-3 shadow-sm dark:shadow-xl">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Architecture &amp; Highlights
          </h2>
          <ul className="space-y-2.5 pt-1">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tech Stack Breakdown */}
      <div className="rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-6 space-y-3 shadow-sm dark:shadow-xl">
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

      {/* Project Navigation Footer */}
      {(prevProject || nextProject) && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-white/[0.08]">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] hover:border-sky-500/50 transition-colors text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
              <span className="truncate">{prevProject.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="flex items-center justify-end gap-2 px-4 py-3 rounded-lg bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] hover:border-sky-500/50 transition-colors text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <span className="truncate">{nextProject.title}</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
            </Link>
          )}
        </div>
      )}
    </article>
  );
};
