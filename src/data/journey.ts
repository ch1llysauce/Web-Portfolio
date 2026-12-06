import type { Milestone } from "../types/journey";

export const journeyMilestones: Milestone[] = [
    {
        id: 'cpp-foundations',
        year: '01',
        title: 'C++ & Java',
        subtitle: 'CS Foundations',
        description: 'Programming fundamentals and OOP coursework',
        tech_stack: ['C++', 'Java', 'OOP']
    },
    {
        id: 'web-dev-basics',
        year: '02',
        title: 'HTML, CSS & JS',
        subtitle: 'Web Fundamentals',
        description: 'DOM scripting, Canvas simulations, and responsive layouts',
        tech_stack: ['HTML', 'CSS', 'JavaScript']
    },
    {
        id: 'react-firebase-era',
        year: '03',
        title: 'React & Firebase',
        subtitle: 'Frontend Apps',
        description: 'Component-driven UIs with Auth and Firestore',
        tech_stack: ['React', 'Firebase']
    },
    {
        id: 'mern-stack-era',
        year: '04',
        title: 'MERN Stack',
        subtitle: 'Full-Stack Web',
        description: 'REST APIs and persistent apps with MongoDB & Node.js',
        tech_stack: ['MongoDB', 'Express', 'React', 'Node']
    },
    {
        id: 'react-native-era',
        year: '05',
        title: 'React Native',
        subtitle: 'Cross-Platform',
        description: 'Android apps built with Expo and native device APIs',
        tech_stack: ['React Native', 'Expo']
    },
    {
        id: 'flutter-systems-era',
        year: '06',
        title: 'Flutter & Dart',
        subtitle: 'Mobile Systems',
        description: 'Offline-first SQLite storage and media utilities',
        tech_stack: ['Flutter', 'Dart', 'SQLite']
    },
    {
        id: 'fastapi-ai-era',
        year: '07',
        title: 'FastAPI & Angular',
        subtitle: 'AI & Full-Stack',
        description: 'Scikit-Learn, SymPy, Supabase, and Groq LLM systems',
        tech_stack: ['FastAPI', 'Angular', 'Supabase', 'Groq AI']
    }
];
