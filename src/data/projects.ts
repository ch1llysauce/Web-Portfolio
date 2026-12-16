import type { Project } from "../types/projects";

export const projects: Project[] = [
    {
        id: 'mathlab',
        slug: 'mathlab',
        title: 'MathLab',
        tagline: 'AI · COMPUTATION',
        category: ['ai', 'fullstack', 'web'],
        description: 'Computational math notebook and solver built with React, FastAPI, SymPy, and Groq AI, featuring symbolic verification, KaTeX rendering, and Plotly graphs.',
        highlights: [
            'Computational notebook workspace built with CodeMirror 6, KaTeX math rendering, and Plotly 2D/3D graphs.',
            'Python FastAPI backend running SymPy, NumPy, and SciPy for symbolic equivalence checks and numerical verification.',
            'Persistent notebooks and auth via Supabase PostgreSQL with Cloudflare Pages and Workers.'
        ],
        tech_stack: ['React', 'FastAPI', 'SymPy'],
        image_light: '/projects/light/mathlab.png',
        image_dark: '/projects/dark/mathlab.png',
        image_position: 'object-left-top',
        featured: false,
        links: {
            web: 'https://mathlab-5we.pages.dev',
            github: 'https://github.com/ch1llysauce/MathLab.git'
        }
    },
    {
        id: 'portfolio-iq',
        slug: 'portfolio-iq',
        title: 'PortfolioIQ.AI',
        tagline: 'AI · FULL-STACK',
        category: ['ai', 'fullstack', 'web'],
        description: 'Developer portfolio analyzer and skill-gap platform built with Angular, FastAPI, Scikit-Learn, NetworkX knowledge graphs, and Groq AI.',
        highlights: [
            '100-point portfolio health scoring paired with a Scikit-Learn TF-IDF and Logistic Regression domain classifier.',
            'NetworkX knowledge graph covering 125+ technologies and a knapsack-based portfolio project optimizer.',
            'Groq Llama 3 AI Career Coach, PDF resume parser, and async GitHub scanner powered by FastAPI and Supabase.'
        ],
        tech_stack: ['Angular', 'FastAPI', 'Groq AI'],
        image_light: '/projects/light/portfolioiq.png',
        image_dark: '/projects/dark/portfolioiq.png',
        image_position: 'object-left-top',
        featured: true,
        links: {
            web: 'https://portfolio-iq-ai.vercel.app',
            github: 'https://github.com/ch1llysauce/PortfolioIQ-AI.git'
        }
    },
    {
        id: 'mediahub',
        slug: 'mediahub',
        title: 'MediaHub',
        tagline: 'MOBILE · FLUTTER',
        category: ['mobile'],
        description: 'Centralized media automation and video processing Android app with background rendering and offline SQLite caching.',
        highlights: [
            'Local-first Android multimedia app built with Flutter, Riverpod state management, and Drift SQLite storage.',
            'Unifies a download manager, local file scanner, music player, and video player in one offline-capable library.'
        ],
        tech_stack: ['Flutter', 'Dart', 'SQLite'],
        image_light: '/projects/light/mediahub.png',
        image_dark: '/projects/dark/mediahub.png',
        image_position: 'object-top',
        featured: true,
        links: {
            apk: 'https://drive.google.com/file/d/1k7cTHZLA6vkplZBmgBYV5SX3F7rF7xIU/view?usp=sharing',
            github: 'https://github.com/ch1llysauce/MediaHub.git'
        }
    },
    {
        id: 'mathmentor-ai',
        slug: 'mathmentor-ai',
        title: 'MathMentor AI',
        tagline: 'AI · FULL-STACK',
        category: ['ai', 'fullstack', 'mobile', 'web'],
        description: 'AI-powered math learning platform with step-by-step problem solving, hints via Groq AI, and progress tracking.',
        highlights: [
            'Unified Node.js and Express 5 REST API serving both a React 19 web client and an Expo React Native mobile app.',
            '9-question diagnostic placement test across Algebra, Geometry, and Trigonometry with KaTeX math rendering.',
            'Groq-powered AI math tutor alongside JWT, Google OAuth 2.0, TOTP 2FA, and session management.'
        ],
        tech_stack: ['MERN Stack', 'React Native', 'Groq AI'],
        image_light: '/projects/light/mathmentor.png',
        image_dark: '/projects/dark/mathmentor.png',
        image_position: 'object-left-top',
        featured: true,
        links: {
            web: 'https://math-mentor--ai.vercel.app',
            apk: 'https://drive.google.com/file/d/1m-BFq6Wm6XaJdYPxZoQUEToC9daYzTN0/view?usp=sharing',
            github: 'https://github.com/ch1llysauce/MathMentor-AI.git'
        }
    },
    {
        id: 'algoinsight',
        slug: 'algoinsight',
        title: 'AlgoInsight',
        tagline: 'WEB · MERN',
        category: ['web', 'fullstack'],
        description: 'Algorithm visualizer platform with step-by-step state animations and execution complexity breakdowns.',
        tech_stack: ['MERN Stack', 'Charts'],
        image_light: '/projects/light/algoinsight.png',
        image_dark: '/projects/dark/algoinsight.png',
        image_position: 'object-left-top',
        featured: false,
        links: {
            web: 'https://algo-insight-client.vercel.app',
            github: 'https://github.com/ch1llysauce/AlgoInsight.git'
        }
    },
    {
        id: 'habitsense',
        slug: 'habitsense',
        title: 'HabitSense',
        tagline: 'MOBILE · REACT NATIVE',
        category: ['mobile'],
        description: 'Cross-platform mobile habit tracker with Firebase cloud sync and scheduled local notifications.',
        tech_stack: ['React Native', 'Firebase'],
        image_light: '/projects/light/Habitsense.png',
        image_dark: '/projects/dark/Habitsense.png',
        image_position: 'object-top',
        featured: false,
        links: {
            apk: 'https://drive.google.com/file/d/1IIm8ba8LgaZFBSnNqLbyvyD5K2zq9PCr/view?usp=sharing',
            github: 'https://github.com/ch1llysauce/HabitSense.git'
        }
    },
    {
        id: 'hotel-management',
        slug: 'hotel-management-system',
        title: 'Hotel Management System',
        tagline: 'WEB · FULL-STACK',
        category: ['web', 'fullstack'],
        description: 'Property booking and room management dashboard for tracking reservations and room availability.',
        tech_stack: ['React.js', 'Firebase'],
        image_light: '/projects/light/hotelmanagementsystem.png',
        image_dark: '/projects/dark/hotelmanagementsystem.png',
        image_position: 'object-left-top',
        featured: false,
        links: {
            web: 'https://hotelmanagement-e654a.web.app/',
            github: 'https://github.com/ch1llysauce/HotelManagementSystem.git'
        }
    },
    {
        id: 'physics-sim',
        slug: '2d-physics',
        title: '2D Physics Simulator',
        tagline: 'WEB · CANVAS',
        category: ['web'],
        description: 'Interactive 2D physics engine simulating rigid body dynamics, gravity, and collisions.',
        tech_stack: ['HTML', 'CSS', 'JavaScript'],
        image_light: '/projects/light/2d-physics-simulator.png',
        featured: false,
        links: {
            web: 'https://2d-physics-engine.vercel.app',
            github: 'https://github.com/ch1llysauce/2d-Physics.git'
        }
    },
    {
        id: 'art-gallery',
        slug: 'art-gallery',
        title: 'Art Gallery',
        tagline: 'WEB · FRONTEND',
        category: ['web'],
        description: 'Interactive web gallery showcasing digital artwork and 3D scene navigation.',
        tech_stack: ['React.js'],
        image_light: '/projects/light/art-gallery.png',
        featured: false,
        links: {
            web: 'https://chilly-art-gallery.vercel.app',
            github: 'https://github.com/ch1llysauce/Art-Gallery.git'
        }
    },
];
