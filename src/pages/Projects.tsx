import React, { useState, useMemo } from 'react';
import { ArrowUpRight, Camera, Code2, Palette, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/portfolioData.ts';
import { Project, ProjectDiscipline } from '../types/index.ts';
import { ProjectModal } from '../components/ui/ProjectModal.tsx';
import { playSoftClick, playGemCollect } from '../utils/audio.ts';
import { useApp } from '../context/AppContext.tsx';

interface ProjectsProps {
  onSelectProject?: (project: Project) => void;
}

interface MapConfig {
  id: ProjectDiscipline;
  tabNumber: string;
  tabLabel: string;
  folderTitle: string;
  folderSubtitle: { id: string; en: string };
  icon: React.ReactNode;
  accentHex: string;
  stickyHoverGradient: string;
  accentText: string;
}

const MAPS: MapConfig[] = [
  {
    id: 'web',
    tabNumber: '01',
    tabLabel: 'WEB DEV',
    folderTitle: 'WEB & FULL-STACK',
    folderSubtitle: {
      id: 'Aplikasi web full-stack, Progressive Web App (PWA), mobile ML, dan sistem informasi responsif.',
      en: 'Full-stack web applications, Progressive Web Apps (PWA), mobile ML, and responsive information systems.',
    },
    icon: <Code2 className="w-4 h-4 stroke-[2.5]" />,
    accentHex: '#B8133E',
    stickyHoverGradient: 'from-[#FF0055] to-[#FF5000]',
    accentText: 'text-[#B8133E] dark:text-[#FF4D79]',
  },
  {
    id: 'design',
    tabNumber: '02',
    tabLabel: 'DESIGN',
    folderTitle: 'UI/UX & GRAPHIC DESIGN',
    folderSubtitle: {
      id: 'Perancangan identitas visual, aset promosi pementasan, wireframe, dan prototipe interaktif Figma.',
      en: 'Visual identity design, stage promotional assets, wireframes, and interactive Figma prototypes.',
    },
    icon: <Palette className="w-4 h-4 stroke-[2.5]" />,
    accentHex: '#0052D4',
    stickyHoverGradient: 'from-[#0052D4] via-[#4364F7] to-[#6FB1FC]',
    accentText: 'text-[#0052D4] dark:text-[#6FB1FC]',
  },
  {
    id: 'photography',
    tabNumber: '03',
    tabLabel: 'PHOTOGRAPHY',
    folderTitle: 'STAGE & VISUAL PHOTOGRAPHY',
    folderSubtitle: {
      id: 'Dokumentasi fotografi panggung teater low-light, arsitektur bersejarah, dan lanskap budaya.',
      en: 'Low-light theater stage photography, historic architecture, and cultural landscape documentation.',
    },
    icon: <Camera className="w-4 h-4 stroke-[2.5]" />,
    accentHex: '#0083B0',
    stickyHoverGradient: 'from-[#00B4DB] to-[#0083B0]',
    accentText: 'text-[#0083B0] dark:text-[#38BDF8]',
  },
];

export const ProjectsPage: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const { lang } = useApp();
  const [activeDiscipline, setActiveDiscipline] = useState<ProjectDiscipline>('web');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const activeMap = useMemo(
    () => MAPS.find((m) => m.id === activeDiscipline) ?? MAPS[0],
    [activeDiscipline]
  );

  const inactiveMaps = useMemo(
    () => MAPS.filter((m) => m.id !== activeDiscipline),
    [activeDiscipline]
  );

  const mapProjects = useMemo(
    () => PROJECTS.filter((proj) => proj.discipline === activeDiscipline),
    [activeDiscipline]
  );

  const handleOpenProject = (project: Project) => {
    playGemCollect();
    setSelectedProject(project);
    if (onSelectProject) {
      onSelectProject(project);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5.5rem)] w-full bg-[#F3EFEA] dark:bg-black text-[#1E1B18] dark:text-white px-3 sm:px-4 pt-1 pb-8 select-none flex flex-col transition-colors duration-300">
      {/* ── BENTO MAP CONTAINER (Selaras Tema & Bentuk Halaman Utama) ── */}
      <div className="w-full flex-1 flex flex-col gap-3 relative">

        {/* ── TABS ROW (Kotak-kotak Sharp Bento ala Hero) ── */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full">
          {MAPS.map((map) => {
            const isActive = map.id === activeDiscipline;
            return (
              <button
                key={map.id}
                onClick={() => {
                  playSoftClick();
                  setActiveDiscipline(map.id);
                }}
                className={`relative h-12 sm:h-14 flex items-center justify-center gap-2 px-2 sm:px-4 rounded-none transition-all duration-200 cursor-pointer focus:outline-none ${
                  isActive
                    ? 'bg-white dark:bg-[#141414] text-[#1E1B18] dark:text-white'
                    : 'bg-[#E5DFD7] dark:bg-[#101010] text-[#6B6158] dark:text-gray-400 hover:bg-white/70 dark:hover:bg-[#1A1A1A]'
                }`}
                style={{
                  borderTop: isActive ? `4px solid ${map.accentHex}` : '4px solid transparent',
                }}
              >
                <span className="text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase flex items-center gap-2">
                  {map.icon}
                  <span>{map.tabNumber} · {map.tabLabel}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* ── ACTIVE MAP BODY (Rounded-none selaras Hero, tanpa animasi perpindahan tab) ── */}
        <div className="relative flex-1 flex flex-col">
          <div
            key={activeMap.id}
            className="relative z-10 flex-1 w-full rounded-none bg-white dark:bg-[#141414] overflow-hidden flex flex-col justify-between p-5 sm:p-7 transition-colors duration-300"
            style={{
              borderTop: `4px solid ${activeMap.accentHex}`,
            }}
          >
              {/* ── MAP HEADER INFO ── */}
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#E5DFD7] dark:border-white/10">
                <div>
                  <div className={`flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] mb-1 ${activeMap.accentText}`}>
                    {activeMap.icon}
                    <span>{lang === 'en' ? `Category ${activeMap.tabNumber}` : `Kategori ${activeMap.tabNumber}`}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1E1B18] dark:text-white">
                    {activeMap.folderTitle}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#6B6158] dark:text-gray-300 font-semibold max-w-md leading-relaxed">
                  {activeMap.folderSubtitle[lang]}
                </p>
              </div>

              {/* ── PROJECT CARDS GRID (Bento Sharp + Hero Hover Gradient) ── */}
              <div className="relative z-10 py-6 flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                {mapProjects.map((project, idx) => {
                  const isPhoto = project.discipline === 'photography';

                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.04 }}
                      onClick={() => handleOpenProject(project)}
                      className="group relative bg-[#FAF8F5] dark:bg-[#1D1D1D] rounded-none p-5 cursor-pointer overflow-hidden flex flex-col justify-between min-h-[210px] transition-colors duration-200"
                    >
                      {/* Hover Gradient Overlay (Matching Hero Cards) */}
                      <div className={`absolute inset-0 bg-gradient-to-tr ${activeMap.stickyHoverGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out pointer-events-none z-0`} />

                      <div className="relative z-10 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-black uppercase tracking-widest ${activeMap.accentText} group-hover:text-white transition-colors`}>
                            {project.categoryLabel}
                          </span>
                          <span className="text-[10px] font-mono-code font-bold text-[#6B6158] dark:text-gray-400 group-hover:text-white/80 transition-colors">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-black tracking-tight text-[#1E1B18] dark:text-white group-hover:text-white leading-snug transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-xs font-semibold text-[#6B6158] dark:text-gray-300 group-hover:text-white/90 line-clamp-3 leading-relaxed transition-colors">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="relative z-10 pt-4 mt-4 border-t border-[#E5DFD7] dark:border-white/10 group-hover:border-white/20 flex items-center justify-between transition-colors">
                        <span className="text-[11px] font-bold text-[#6B6158] dark:text-gray-400 group-hover:text-white/90 flex items-center gap-1 transition-colors">
                          {isPhoto ? <MapPin className="w-3 h-3" /> : null}
                          {project.role}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#1E1B18] dark:text-white group-hover:text-white transition-colors">
                          {lang === 'en' ? 'Details' : 'Detail'}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
