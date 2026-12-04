import React, { useState, useMemo } from 'react';
import { Search, ExternalLink, Github, ArrowRight, Camera, Palette, Code2, Sparkles, MapPin, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS } from '../../data/portfolioData.ts';
import { Project } from '../../types/index.ts';
import { playSoftClick, playGemCollect } from '../../utils/audio.ts';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const disciplineTabs = [
    { id: 'all', label: 'Semua Karya', emoji: '🌟' },
    { id: 'web', label: 'Web & PWA', emoji: '💻' },
    { id: 'design', label: 'UI/UX & Desain', emoji: '🎨' },
    { id: 'photography', label: 'Fotografi', emoji: '📷' },
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((proj) => {
      const matchesDiscipline =
        selectedDiscipline === 'all' || proj.discipline === selectedDiscipline;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.tagline.toLowerCase().includes(q) ||
        proj.technologies.some((t) => t.toLowerCase().includes(q)) ||
        proj.client.toLowerCase().includes(q) ||
        (proj.photoMeta && proj.photoMeta.location.toLowerCase().includes(q));
      return matchesDiscipline && matchesSearch;
    });
  }, [selectedDiscipline, searchQuery]);

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="card-sticker p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0F3] border border-[#800020]/20 text-xs font-black text-[#800020] uppercase tracking-wide mb-2">
            <span>💼</span>
            <span>PORTOFOLIO & ARSIP KARYA NYATA</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#2B050B] tracking-tight">
            Koleksi Web, Desain & Fotografi
          </h1>
          <p className="text-sm font-bold text-[#6B5A52] mt-1.5">
            Mulai dari aplikasi web berskala produksi, prototipe sistem desain Figma, hingga dokumentasi seni panggung.
          </p>
        </div>

        {/* Search Input with Sticker Look */}
        <div className="w-full md:w-72 relative shrink-0">
          <Search className="w-4 h-4 text-[#AFAFAF] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari React, PWA, kamera, teater..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FAF8F5] border-2 border-white shadow-inner text-xs font-bold text-[#3C3C3C] placeholder-[#AFAFAF] focus:outline-hidden focus:ring-2 focus:ring-[#800020]/30 transition-all"
          />
        </div>
      </div>

      {/* Filter Tabs (Sticker Emojis) */}
      <div className="flex flex-wrap items-center justify-start gap-2.5">
        {disciplineTabs.map((tab) => {
          const isSelected = selectedDiscipline === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                playSoftClick();
                setSelectedDiscipline(tab.id);
              }}
              className={`px-5 py-3 rounded-2xl text-xs font-black tracking-wide uppercase transition-all cursor-pointer flex items-center gap-2 ${
                isSelected ? 'btn-sticker btn-sticker-maroon' : 'btn-sticker btn-sticker-white text-[#524C46]'
              }`}
            >
              <span className="text-sm">{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Grid of Projects */}
      {filteredProjects.length === 0 ? (
        <div className="card-sticker p-12 text-center space-y-3">
          <p className="text-base font-black text-[#3C3C3C]">
            Tidak ada proyek yang cocok dengan kata kunci "{searchQuery}"
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedDiscipline('all');
            }}
            className="btn-sticker btn-sticker-maroon px-5 py-2.5 rounded-2xl text-xs font-black uppercase"
          >
            RESET PENCARIAN
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => {
            const isPhoto = project.discipline === 'photography';
            const isDesign = project.discipline === 'design';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="card-sticker overflow-hidden flex flex-col justify-between group transition-all"
              >
                <div>
                  {/* Banner Header with Warm Gradients */}
                  <div
                    onClick={() => {
                      playGemCollect();
                      onSelectProject(project);
                    }}
                    className={`h-48 w-full bg-gradient-to-br ${project.thumbnailGradient} p-6 flex flex-col justify-between text-white cursor-pointer relative overflow-hidden`}
                  >
                    <div className="flex items-center justify-between relative z-10">
                      <span className="px-3 py-1 rounded-xl bg-white/25 backdrop-blur-xs text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-2xs">
                        <span>{isPhoto ? '📷' : isDesign ? '🎨' : '💻'}</span>
                        <span>{project.categoryLabel}</span>
                      </span>

                      <span className="px-3 py-1 rounded-xl bg-white/30 backdrop-blur-xs text-white text-xs font-black uppercase">
                        {project.year}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <span className="text-[11px] font-black uppercase tracking-wider text-white/80 block mb-0.5">
                        {project.client} • {project.role}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white group-hover:translate-x-1 transition-transform">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-xs sm:text-sm font-bold text-[#666666] leading-relaxed line-clamp-2">
                      {project.tagline}
                    </p>

                    {/* Photography EXIF Box */}
                    {isPhoto && project.photoMeta && (
                      <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border-2 border-white shadow-2xs space-y-1.5 text-xs font-mono-code">
                        <div className="flex items-center justify-between font-black text-[#800020]">
                          <span className="flex items-center gap-1">
                            📷 {project.photoMeta.camera}
                          </span>
                          <span className="text-[#666666]">
                            {project.photoMeta.settings}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#777777] font-bold flex items-center gap-1 pt-1 border-t border-[#EAE5DE]">
                          <MapPin className="w-3 h-3 text-[#FF4B4B]" />
                          <span>{project.photoMeta.location}</span>
                        </div>
                      </div>
                    )}

                    {/* Design Deliverables Box */}
                    {isDesign && project.designDeliverables && (
                      <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-2 border-white shadow-2xs text-[#A16207]">
                        <div className="text-[11px] font-black uppercase tracking-wider mb-1 flex items-center gap-1">
                          🎨 ASET & DELIVERABLES FIGMA
                        </div>
                        <div className="text-xs font-bold line-clamp-1">
                          {project.designDeliverables[0]}
                        </div>
                      </div>
                    )}

                    {/* Web Benchmark Box */}
                    {!isPhoto && !isDesign && (
                      <div className="p-3.5 rounded-2xl bg-[#EBFBE9] border-2 border-white shadow-2xs flex items-center justify-between">
                        <span className="text-xs font-black text-[#2C6601] uppercase flex items-center gap-1">
                          ⚡ FITUR UTAMA
                        </span>
                        <span className="text-xs font-black text-[#2C6601] font-mono-code">
                          {project.metrics[0]}
                        </span>
                      </div>
                    )}

                    {/* Technologies tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-xl text-[11px] font-black bg-[#F7F5F0] border border-[#EAE5DE] text-[#555555]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0 border-t-2 border-[#F7F5F0] mt-4 flex items-center justify-between">
                  <button
                    onClick={() => {
                      playGemCollect();
                      onSelectProject(project);
                    }}
                    className="btn-sticker btn-sticker-maroon px-5 py-2.5 text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                  >
                    <span>{isPhoto ? '📷 LIHAT FOTO' : isDesign ? '🎨 DETAIL DESAIN' : '🚀 DETAIL PROYEK'}</span>
                    <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
