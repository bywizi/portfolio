import React, { useState } from 'react';
import { X, ExternalLink, Github, Check, Trophy, Sparkles, Cpu, Lightbulb, Camera, Palette, MapPin, Sliders, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../../types/index.ts';
import { playSoftClick } from '../../utils/audio.ts';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'technical' | 'deliverables'>('overview');

  if (!project) return null;

  const isPhoto = project.discipline === 'photography';
  const isDesign = project.discipline === 'design';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1816]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-white border-2 border-b-6 border-[#E5E5E5] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#3C3C3C]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Bar */}
          <div className="p-5 sm:p-6 border-b-2 border-[#E5E5E5] flex items-center justify-between bg-[#FAF8F5]">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-xl bg-[#800020] text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                {isPhoto && <Camera className="w-3.5 h-3.5" />}
                {isDesign && <Palette className="w-3.5 h-3.5" />}
                <span>{project.categoryLabel}</span>
              </span>
              <span className="text-xs font-black font-mono-code text-[#777777]">
                • {project.year}
              </span>
            </div>
            <button
              onClick={() => {
                playSoftClick();
                onClose();
              }}
              className="p-2 rounded-2xl bg-white border-2 border-b-4 border-[#E5E5E5] text-[#777777] hover:text-[#3C3C3C] active:translate-y-1 active:border-b-2 transition-all cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#3C3C3C] tracking-tight">
                {project.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base font-bold text-[#666666] leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Special Photography Viewfinder Section (Bright Duolingo Card) */}
            {isPhoto && project.photoMeta && (
              <div className="rounded-3xl bg-[#FFF9F2] text-[#3C3C3C] p-6 border-2 border-b-6 border-[#F0E6D8] relative overflow-hidden space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-[#7A6E65] border-b border-[#F0E6D8] pb-3">
                  <div className="flex items-center gap-2 text-[#E65100] font-black">
                    <Camera className="w-4 h-4" />
                    <span>EXIF DATA & OPTIK KAMERA</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#3C3C3C]">
                    <MapPin className="w-3.5 h-3.5 text-[#E62E52]" />
                    <span>{project.photoMeta.location}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-2xl bg-white border border-[#EAE3D9] shadow-2xs">
                    <span className="text-[#888888] block text-[10px] font-black">KAMERA / BODY</span>
                    <span className="font-black text-[#2D1A1E] mt-0.5 block">{project.photoMeta.camera}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white border border-[#EAE3D9] shadow-2xs">
                    <span className="text-[#888888] block text-[10px] font-black">LENSA / OPTIK</span>
                    <span className="font-black text-[#2D1A1E] mt-0.5 block">{project.photoMeta.lens}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white border border-[#EAE3D9] shadow-2xs col-span-2 sm:col-span-1">
                    <span className="text-[#888888] block text-[10px] font-black">EXPOSURE FORMULA</span>
                    <span className="font-black text-[#E65100] mt-0.5 block">{project.photoMeta.settings}</span>
                  </div>
                </div>

                {/* Color Swatch Palette */}
                {project.photoMeta.palette && (
                  <div>
                    <span className="text-[10px] uppercase font-black text-[#8A7E72] block mb-2">
                      PALET WARNA FOTO
                    </span>
                    <div className="flex items-center gap-2">
                      {project.photoMeta.palette.map((hex) => (
                        <div
                          key={hex}
                          className="w-8 h-8 rounded-xl border-2 border-white shadow-xs flex items-center justify-center text-[9px] font-bold"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Design Deliverables Highlights */}
            {isDesign && project.designDeliverables && (
              <div className="p-5 rounded-3xl bg-[#FEF6D8] border-2 border-b-4 border-[#FFC800]/50 space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#A16207] font-mono-code flex items-center gap-1.5">
                  <Palette className="w-4 h-4" /> DESIGN DELIVERABLES & SPECS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {project.designDeliverables.map((deliv, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-white border border-[#E5E5E5] text-xs font-bold text-[#4B4B4B] flex items-center gap-2"
                    >
                      <Check className="w-4 h-4 text-[#58CC02] stroke-[3] shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tabs */}
            <div className="flex items-center gap-2 border-b-2 border-[#E5E5E5] pb-2">
              <button
                onClick={() => {
                  playSoftClick();
                  setActiveTab('overview');
                }}
                className={`pb-2 px-3 text-xs font-black uppercase tracking-wider transition-all border-b-4 -mb-2.5 cursor-pointer ${
                  activeTab === 'overview'
                    ? 'border-[#800020] text-[#800020]'
                    : 'border-transparent text-[#777777] hover:text-[#3C3C3C]'
                }`}
              >
                STORY & SUMMARY
              </button>
              <button
                onClick={() => {
                  playSoftClick();
                  setActiveTab('technical');
                }}
                className={`pb-2 px-3 text-xs font-black uppercase tracking-wider transition-all border-b-4 -mb-2.5 cursor-pointer ${
                  activeTab === 'technical'
                    ? 'border-[#800020] text-[#800020]'
                    : 'border-transparent text-[#777777] hover:text-[#3C3C3C]'
                }`}
              >
                CRAFT & TECHNIQUE
              </button>
              <button
                onClick={() => {
                  playSoftClick();
                  setActiveTab('deliverables');
                }}
                className={`pb-2 px-3 text-xs font-black uppercase tracking-wider transition-all border-b-4 -mb-2.5 cursor-pointer ${
                  activeTab === 'deliverables'
                    ? 'border-[#800020] text-[#800020]'
                    : 'border-transparent text-[#777777] hover:text-[#3C3C3C]'
                }`}
              >
                KEY HIGHLIGHTS
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'overview' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="p-5 rounded-2xl bg-[#FAF8F5] border-2 border-b-4 border-[#E5E5E5]">
                  <p className="text-sm font-bold text-[#4B4B4B] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-bold">
                  <div className="p-3.5 rounded-2xl bg-[#F7F7F7] border-2 border-b-4 border-[#E5E5E5]">
                    <span className="text-[#888888] block text-[11px]">CLIENT / PUBLISHER</span>
                    <span className="font-black text-[#3C3C3C] mt-1 block">{project.client}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#F7F7F7] border-2 border-b-4 border-[#E5E5E5]">
                    <span className="text-[#888888] block text-[11px]">ROLE</span>
                    <span className="font-black text-[#3C3C3C] mt-1 block">{project.role}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#F7F7F7] border-2 border-b-4 border-[#E5E5E5] col-span-2 sm:col-span-1">
                    <span className="text-[#888888] block text-[11px]">YEAR</span>
                    <span className="font-black text-[#3C3C3C] mt-1 block">{project.year}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'technical' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="p-5 rounded-2xl bg-[#FAF8F5] border-2 border-b-4 border-[#E5E5E5]">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#800020] mb-2 font-mono-code">
                    <Lightbulb className="w-4 h-4" /> THE CHALLENGE
                  </div>
                  <p className="text-sm font-bold text-[#4B4B4B] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#E8FAD6] border-2 border-b-4 border-[#58CC02]/50">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2C6601] mb-2 font-mono-code">
                    <Cpu className="w-4 h-4" /> SOLUTION & EXECUTION
                  </div>
                  <p className="text-sm font-bold text-[#4B4B4B] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'deliverables' && (
              <div className="space-y-3 animate-in fade-in duration-150">
                {project.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-b-4 border-[#E5E5E5] flex items-start gap-3"
                  >
                    <Check className="w-5 h-5 text-[#58CC02] stroke-[3] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-bold text-[#4B4B4B] leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Tools & Arsenal */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-[#888888] font-mono-code mb-2.5">
                ARSENAL, GEAR & TOOLS
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl text-xs font-black bg-[#F7F7F7] border-2 border-[#E5E5E5] text-[#4B4B4B]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-5 sm:p-6 border-t-2 border-[#E5E5E5] bg-[#FAF8F5] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial btn-tactile-blue px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial btn-tactile-white px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  <span>REPOSITORY</span>
                </a>
              )}
            </div>

            <button
              onClick={() => {
                playSoftClick();
                onClose();
              }}
              className="btn-tactile-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-wider text-[#666666] cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
