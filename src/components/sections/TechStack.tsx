import React from 'react';
import { ScrollReveal } from '../ui/ScrollReveal';

interface TechItem {
    name: string;
    iconUrl: string;
    invert?: boolean;
}

interface TechCategory {
    title: string;
    badges: TechItem[];
}

export const TechStack: React.FC = () => {
    const stackData: TechCategory[] = [
        {
            title: 'Languages',
            badges: [
                { name: 'Python', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                { name: 'Java', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
                { name: 'C++', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
                { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
                { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
                { name: 'Dart', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg' },
            ],
        },
        {
            title: 'Frontend',
            badges: [
                { name: 'HTML5', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
                { name: 'CSS3', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
                { name: 'React', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                { name: 'Angular', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg' },
                { name: 'Tailwind', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
                { name: 'Bootstrap', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
            ],
        },
        {
            title: 'Mobile',
            badges: [
                { name: 'React Native', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                { name: 'Flutter', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
                { name: 'Expo', iconUrl: 'https://www.vectorlogo.zone/logos/expoio/expoio-icon.svg', invert: true },
            ],
        },
        {
            title: 'Backend',
            badges: [
                { name: 'Node.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
                { name: 'Express', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', invert: true },
                { name: 'FastAPI', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
                { name: 'Firebase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
            ],
        },
        {
            title: 'Database',
            badges: [
                { name: 'MongoDB', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
                { name: 'PostgreSQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
                { name: 'Supabase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
                { name: 'MySQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
                { name: 'SQLite', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
            ],
        },
        {
            title: 'AI / Data',
            badges: [
                {
                    name: 'Groq AI API',
                    iconUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23f97316"><path d="M13 2L3 14h7v8l10-12h-7l3-8z"/></svg>',
                },
                { name: 'Scikit-Learn', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
                { name: 'NumPy', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
            ],
        },
        {
            title: 'Dev Tools',
            badges: [
                { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
                { name: 'GitHub', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', invert: true },
                { name: 'Postman', iconUrl: 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg' },
            ],
        },
        {
            title: 'Design & Hosting',
            badges: [
                { name: 'Figma', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
                { name: 'Vercel', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg', invert: true },
                {
                    name: 'Render',
                    iconUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2346E3B7"><path d="M18.263.007c-3.121-.147-5.744 2.109-6.192 5.082-.018.138-.045.272-.067.405-.696 3.703-3.936 6.507-7.827 6.507-1.388 0-2.691-.356-3.825-.979a.2024.2024 0 0 0-.302.178V24H12v-8.999c0-1.656 1.338-3 2.987-3h2.988c3.382 0 6.103-2.817 5.97-6.244-.12-3.084-2.61-5.603-5.682-5.75"/></svg>',
                },
                { name: 'Cloudflare', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg' },
            ],
        },
    ];

    return (
        <div id="skills" className="scroll-mt-24 space-y-4 h-full flex flex-col justify-between">
            {/* Section Tag */}
            <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium tracking-widest bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 uppercase">
                    02 · Tech Stack
                </span>
            </div>

            {/* Responsive Grid: 2-column on mobile, 3-column on large desktop */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 flex-grow">
                {stackData.map((item) => (
                    <ScrollReveal key={item.title} className="h-full">
                        <div className="rounded-xl bg-white/95 dark:bg-[#12182b]/90 border border-slate-200 dark:border-white/[0.10] p-3 sm:p-4 flex flex-col gap-2.5 shadow-sm dark:shadow-xl hover:border-indigo-500/40 transition-colors duration-200 h-full">
                            <h3 className="text-[10px] sm:text-[11px] font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase font-mono">
                                {item.title}
                            </h3>

                            <div className="flex flex-wrap gap-1.5">
                                {item.badges.map((badge) => (
                                    <span
                                        key={badge.name}
                                        className="inline-flex items-center gap-1.5 px-2 py-1 sm:px-2.5 rounded-md text-[10px] sm:text-[11px] font-mono font-medium border bg-slate-50 dark:bg-white/[0.05] border-slate-200/90 dark:border-white/[0.09] text-slate-700 dark:text-slate-200 whitespace-nowrap"
                                    >
                                        <img
                                            src={badge.iconUrl}
                                            alt={badge.name}
                                            className={`w-3 h-3 sm:w-3.5 sm:h-3.5 object-contain shrink-0 ${badge.invert ? 'dark:invert' : ''}`}
                                            onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                                        />
                                        <span>{badge.name}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>
    );
};
