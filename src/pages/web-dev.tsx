import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Code2, ExternalLink, Github, Sparkles, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { playSoftClick } from '../utils/audio.ts';

interface WebDevPageProps {}

type DevCategory = 'Full-Stack' | 'PWA / Offline-First' | 'Web App' | 'Frontend';

interface WebDevProject {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    category: DevCategory[];
    techStack: string[];
    image: string;
    demoUrl?: string;
    githubUrl?: string;
}

const SAMPLE_DEV_PROJECTS: WebDevProject[] = [
    {
        id: '1',
        title: 'Twins Delight Web App',
        subtitle: 'Mobile-First Web Ordering & Inventory Tracking System',
        description: 'Aplikasi pemesanan web dan manajemen inventaris usaha kuliner UMKM berbasis React, Tailwind CSS, dan Supabase real-time database.',
        category: ['Full-Stack', 'Web App'],
        techStack: ['React', 'Tailwind CSS', 'Supabase', 'TypeScript'],
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop',
        demoUrl: 'https://twinsdelight.vercel.app',
        githubUrl: 'https://github.com/wldnazizi/twins-delight'
    },
    {
        id: '2',
        title: 'KenangaCare PWA',
        subtitle: 'Offline-First Community Health Management Web App',
        description: 'Aplikasi manajemen kesehatan terintegrasi berbasis Progresssive Web App (PWA) dengan arsitektur offline-first menggunakan Dexie.js (IndexedDB).',
        category: ['PWA / Offline-First', 'Full-Stack'],
        techStack: ['Next.js', 'Dexie.js', 'Supabase', 'Tailwind CSS'],
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
        demoUrl: 'https://kenangacare.vercel.app',
        githubUrl: 'https://github.com/wldnazizi/kenangacare'
    },
    {
        id: '3',
        title: 'wldn.works Portfolio',
        subtitle: 'Interactive Neo-Brutalist & Y2K Bento Portfolio',
        description: 'Website portofolio interaktif pribadi berbasis bento grid dengan tema dark mode, animasi custom, serta dynamic sound effects.',
        category: ['Frontend'],
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
        demoUrl: 'https://wldn.works',
        githubUrl: 'https://github.com/wldnazizi/wldn.works'
    }
];

export const WebDev: React.FC<WebDevPageProps> = () => {
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const categories = ['All', 'Full-Stack', 'PWA / Offline-First', 'Web App', 'Frontend'];

    const filteredProjects = selectedCategory === 'All'
        ? SAMPLE_DEV_PROJECTS
        : SAMPLE_DEV_PROJECTS.filter(project =>
            project.category.includes(selectedCategory as DevCategory)
        );

    return (
        <div className="min-h-screen w-full bg-black text-white px-3 sm:px-6 py-4 select-none">
            {/* HEADER NAVIGASI MINIMALIS: HANYA PANAH KIRI & BERANDA */}
            <header className="w-full mb-6">
                <button
                    onClick={() => {
                        playSoftClick();
                        navigate('/');
                    }}
                    className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white hover:bg-[#FF0055] text-[#1E1B18] hover:text-white font-black text-sm tracking-wide transition-all shadow-md group cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4 stroke-[3] group-hover:-translate-x-1 transition-transform" />
                    <span>Beranda</span>
                </button>
            </header>

            {/* HERO BANNER SECTION */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-[#1E1B18] mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#FF0055]/25 via-[#FF5000]/15 to-white pointer-events-none" />

                <div className="relative z-10 space-y-2 max-w-3xl">
                    <h1 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase leading-none">
                        SCALABLE & HIGH-PERFORMANCE WEB APPS
                    </h1>

                    <p className="text-xs sm:text-sm font-semibold text-[#6B6158] leading-relaxed pt-1">
                        Pengembangan sistem web modern, aplikasi Progressive Web Apps (PWA) offline-first, antarmuka responsif full-stack, serta arsitektur database terstruktur.
                    </p>
                </div>
            </div>

            {/* FILTER CATEGORIES */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-4">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => {
                            playSoftClick();
                            setSelectedCategory(cat);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer shrink-0 ${selectedCategory === cat
                            ? 'bg-[#FF0055] text-white shadow-md'
                            : 'bg-white/10 hover:bg-white/20 text-white'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* PROJECTS GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredProjects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden text-[#1E1B18] flex flex-col justify-between border-0 outline-none"
                    >
                        {/* Hover Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#FF0055]/20 via-[#FF5000]/10 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

                        <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-between h-full space-y-4">
                            {/* Header Card & Badges */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex flex-wrap gap-1">
                                        {project.category.map((cat, i) => (
                                            <span
                                                key={i}
                                                className="px-2.5 py-1 rounded-lg bg-[#1E1B18] text-white text-[9.5px] font-black uppercase"
                                            >
                                                {cat}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="p-2 rounded-xl bg-gray-100 hover:bg-[#1E1B18] hover:text-white transition-colors"
                                                title="Repository"
                                            >
                                                <Github className="w-4 h-4 stroke-[2.5]" />
                                            </a>
                                        )}
                                        {project.demoUrl && (
                                            <a
                                                href={project.demoUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="p-2 rounded-xl bg-gray-100 hover:bg-[#FF0055] hover:text-white transition-colors"
                                                title="Live Demo"
                                            >
                                                <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Title & Subtitle */}
                                <div>
                                    <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-snug group-hover:text-[#FF0055] transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-xs font-bold text-[#8E0A2B] mt-0.5">
                                        {project.subtitle}
                                    </p>
                                </div>

                                <p className="text-xs sm:text-sm font-medium text-[#6B6158] leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            {/* Tech Stack Pills & Bottom Section */}
                            <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap gap-1.5">
                                    {project.techStack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-2 py-0.5 rounded-md bg-gray-100 text-[10px] font-bold text-[#4A443E]"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <Sparkles className="w-4 h-4 text-[#FF0055] shrink-0" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};