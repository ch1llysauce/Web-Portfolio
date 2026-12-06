import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { projects } from '../data/projects';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';

export const ProjectDetails: React.FC = () => {
  const { theme } = useTheme();
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug || p.id === slug);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-40 pb-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Project Not Found</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm">The project you are looking for does not exist or has been moved.</p>
        <Link to="/projects">
          <Button variant="primary" size="md">
            Back to All Projects
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 space-y-8">
      {/* Back Button */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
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

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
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
      {(() => {
        const activeImage = theme === 'light'
          ? (project.image_light || project.image || project.image_dark)
          : (project.image_dark || project.image || project.image_light);

        return (
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#161c2e] border border-slate-200 dark:border-white/[0.08] shadow-lg dark:shadow-2xl">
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
        );
      })()}

      {/* Tech Stack Breakdown */}
      <div className="rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-6 space-y-3 shadow-sm dark:shadow-xl">
        <h2 className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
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
    </article>
  );
};
