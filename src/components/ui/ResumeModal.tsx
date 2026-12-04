import React from 'react';
import { X, Download, Printer, Mail, MapPin, Briefcase, GraduationCap, Code2, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, EXPERIENCES, SKILL_CATEGORIES } from '../../data/portfolioData.ts';
import { playSoftClick } from '../../utils/audio.ts';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, onShowToast }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    playSoftClick();
    window.print();
  };

  const handleDownload = () => {
    playSoftClick();
    onShowToast("Resume document preview opened!");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1816]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-white border-2 border-b-6 border-[#E5E5E5] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#3C3C3C]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="p-5 border-b-2 border-[#E5E5E5] flex items-center justify-between bg-[#FAF8F5]">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-[#1CB0F6] text-white text-xs font-black uppercase tracking-wider">
                CURRICULUM VITAE
              </span>
              <span className="text-xs font-black font-mono-code text-[#777777]">
                MOCH WILDAN AZIZI
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="btn-sticker btn-sticker-white p-2.5 px-3.5 rounded-2xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
                title="Print CV"
              >
                <Printer className="w-4 h-4 stroke-[2.5]" />
                <span className="hidden sm:inline">PRINT</span>
              </button>
              <button
                onClick={handleDownload}
                className="btn-sticker btn-sticker-blue p-2.5 px-4 rounded-2xl text-xs font-black flex items-center gap-1.5 cursor-pointer text-white"
                title="Download Resume"
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span className="hidden sm:inline">DOWNLOAD</span>
              </button>
              <button
                onClick={() => {
                  playSoftClick();
                  onClose();
                }}
                className="btn-sticker btn-sticker-white p-2.5 rounded-2xl text-[#777777] hover:text-[#3C3C3C] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Scrollable Sheet */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-white m-3 sm:m-6 rounded-3xl border-2 border-[#E5E5E5]">
            {/* Header */}
            <div className="border-b-2 border-[#E5E5E5] pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-3xl font-black text-[#3C3C3C]">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm font-black text-[#800020] mt-1">
                  {PERSONAL_INFO.title}
                </p>
              </div>
              <div className="flex flex-col gap-1 text-xs font-bold text-[#777777] font-mono-code">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#800020]" />
                  {PERSONAL_INFO.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#800020]" />
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            {/* Profile */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-[#800020] font-mono-code mb-2">
                EXECUTIVE PROFILE
              </h3>
              <p className="text-sm font-bold text-[#555555] leading-relaxed">
                Senior Frontend Engineer with 5+ years of production experience architecting scalable,
                design-system backed web platforms and gamified interfaces. Proven track record accelerating load speeds, maintaining
                flawless 60 FPS frame pacing on constrained devices, and collaborating directly with cross-functional product leaders.
              </p>
            </div>

            {/* Work Experience */}
            <div className="space-y-6">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#1CB0F6] font-mono-code mb-4 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#1CB0F6]" />
                PROFESSIONAL EXPERIENCE
              </h3>
              <div className="space-y-6">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-2 border-l-4 border-[#E5E5E5] pl-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-black text-[#3C3C3C]">
                        {exp.role} <span className="font-bold text-[#777777]">at</span> <span className="text-[#800020]">{exp.company}</span>
                      </h4>
                      <span className="text-xs font-black font-mono-code text-[#777777]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#666666] leading-relaxed">
                      {exp.description}
                    </p>
                    <ul className="space-y-1.5 text-xs font-bold text-[#555555]">
                      {exp.achievements.map((ach, idx) => (
                        <li key={idx}>
                          — {ach}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-[#FFC800] font-mono-code mb-4 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#E5A500]" />
                TECHNICAL COMPETENCIES
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SKILL_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-b-4 border-[#E5E5E5]">
                    <h5 className="text-xs font-black text-[#3C3C3C] mb-2">{cat.title}</h5>
                    <div className="flex flex-wrap gap-1">
                      {cat.skills.map((s) => (
                        <span
                          key={s.name}
                          className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-white text-[#555555] border border-[#E5E5E5]"
                        >
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-[#58CC02] font-mono-code mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#58CC02]" />
                ACADEMIC ACCREDITATION
              </h3>
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-b-4 border-[#E5E5E5] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h4 className="text-xs font-black text-[#3C3C3C]">
                    Bachelor of Computer Science / Informatics
                  </h4>
                  <p className="text-xs font-bold text-[#777777]">
                    State University of Surabaya • Focus on Human-Computer Interaction & Systems
                  </p>
                </div>
                <span className="text-xs font-black font-mono-code text-[#58CC02]">HONORS</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
