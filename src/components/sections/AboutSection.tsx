import React, { useState } from 'react';
import { Briefcase, GraduationCap, Award, BookOpen, Check, FileDown, Code2, Palette, Globe, Layers, MapPin, Phone, Mail, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION_LIST, CERTIFICATIONS_LIST, SKILL_CATEGORIES } from '../../data/portfolioData.ts';
import { playSoftClick } from '../../utils/audio.ts';

interface AboutSectionProps {
  onContactClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const [selectedSkillTab, setSelectedSkillTab] = useState<number>(0);

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
      {/* Profile Summary Card with Sticker Aesthetics */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-sticker p-6 sm:p-10 space-y-6"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b-2 border-[#F0EBE6]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0F3] border border-[#800020]/20 text-xs font-black text-[#800020] uppercase tracking-wide mb-2">
              <span>👤</span>
              <span>PROFIL & RINGKASAN PROFESIONAL</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#2B050B]">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-black text-[#800020] mt-1">
              {PERSONAL_INFO.title}
            </p>
            <p className="text-xs font-bold text-[#777777] mt-1 flex items-center gap-1 font-mono-code">
              <MapPin className="w-3.5 h-3.5 text-[#800020]" />
              <span>{PERSONAL_INFO.location}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PERSONAL_INFO.cvPdfUrl}
              download="CV_ATS-MOCHAMAD_WILDANI_AZIZI.pdf"
              onClick={() => playSoftClick()}
              className="btn-sticker btn-sticker-blue px-5 py-3 text-xs font-black tracking-wider uppercase flex items-center gap-2 cursor-pointer shadow-xs"
              title="Unduh CV ATS Asli (PDF)"
            >
              <FileDown className="w-4 h-4 stroke-[2.5]" />
              <span>📄 UNDUH CV ATS (PDF)</span>
            </a>

            <button
              onClick={() => {
                playSoftClick();
                onContactClick();
              }}
              className="btn-sticker btn-sticker-maroon px-5 py-3 text-xs font-black tracking-wider uppercase flex items-center gap-2 cursor-pointer"
            >
              <span>💬 HUBUNGI</span>
            </button>
          </div>
        </div>

        <p className="text-sm sm:text-base font-bold text-[#555555] leading-relaxed">
          {PERSONAL_INFO.summary}
        </p>
      </motion.div>

      {/* Pendidikan (Education) */}
      <div className="card-sticker p-6 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl btn-sticker-maroon btn-sticker flex items-center justify-center font-black text-xl shrink-0">
            🎓
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#2B050B]">
              Riwayat Pendidikan
            </h2>
            <span className="text-xs font-bold text-[#888888]">
              Jalur akademik & mata kuliah kompetensi inti
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION_LIST.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#FAF8F5] border-2 border-white shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-xl btn-sticker-maroon text-white text-[11px] font-black uppercase">
                  {edu.period}
                </span>
                <span className="text-xs font-bold text-[#888888] font-mono-code">
                  {edu.status}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black text-[#3C3C3C]">
                  {edu.institution}
                </h3>
                <p className="text-xs font-black text-[#800020] mt-0.5">
                  {edu.degree}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#E5E5E5] text-xs font-black text-[#2C6601] font-mono-code flex items-center gap-1.5">
                <span>⭐</span>
                <span>{edu.gpa}</span>
              </div>

              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-black text-[#777777] uppercase block">
                  Mata Kuliah / Pembelajaran Relevan:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {edu.courses.map((c) => (
                    <span
                      key={c}
                      className="text-[11px] font-bold px-3 py-1 rounded-xl bg-white border border-[#EAE5DE] text-[#555555] shadow-2xs"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pengalaman Magang Industri & Organisasi */}
      <div className="card-sticker p-6 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl btn-sticker-yellow btn-sticker flex items-center justify-center font-black text-xl shrink-0">
            🏢
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#2B050B]">
              Pengalaman Magang & Organisasi
            </h2>
            <span className="text-xs font-bold text-[#888888]">
              Aktivitas industri nyata dan kepemimpinan institusional
            </span>
          </div>
        </div>

        <div className="space-y-5">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="p-6 rounded-3xl bg-[#FAF8F5] border-2 border-white shadow-xs space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-xl btn-sticker-maroon text-white text-xs font-black uppercase">
                    {exp.period}
                  </span>
                  <span className="text-xs font-bold text-[#888888] font-mono-code">
                    {exp.type}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#777777] font-mono-code">
                  📍 {exp.location}
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black text-[#3C3C3C]">
                  {exp.role} <span className="text-[#800020]">@ {exp.company}</span>
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#666666] mt-1 leading-relaxed">
                  {exp.description}
                </p>
              </div>

              <div className="space-y-1.5 pt-2">
                {exp.achievements.map((ach, aIdx) => (
                  <div key={aIdx} className="text-xs font-bold text-[#4B4B4B] flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#58CC02] stroke-[3] shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-1.5 border-t border-[#EAEAEA]">
                {exp.skills.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-bold px-3 py-1 rounded-xl bg-white border border-[#EAE5DE] text-[#555555] shadow-2xs"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Keahlian Teknis (Skills) */}
      <div className="card-sticker p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl btn-sticker-blue btn-sticker flex items-center justify-center font-black text-xl shrink-0">
              ⚡
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#2B050B]">
                Keahlian Teknis & Tools
              </h2>
              <span className="text-xs font-bold text-[#888888]">
                Teknologi web, manajemen proyek, UI/UX, dan data
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const isSelected = selectedSkillTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    playSoftClick();
                    setSelectedSkillTab(idx);
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    isSelected ? 'btn-sticker btn-sticker-maroon' : 'btn-sticker btn-sticker-white text-[#555]'
                  }`}
                >
                  {cat.title.split('(')[0].trim()}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs sm:text-sm font-bold text-[#777777]">
          {SKILL_CATEGORIES[selectedSkillTab].description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SKILL_CATEGORIES[selectedSkillTab].skills.map((skill, idx) => (
            <div
              key={skill.name}
              className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-white shadow-2xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-[#3C3C3C]">
                  {skill.name}
                </span>
                <span className="text-xs font-black font-mono-code text-[#800020]">
                  {skill.level}%
                </span>
              </div>
              <div className="w-full h-3.5 bg-[#E8E2D9] rounded-full overflow-hidden p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  className="h-full bg-gradient-to-r from-[#FF9600] to-[#800020] rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sertifikasi & Kemampuan Bahasa */}
      <div className="card-sticker p-6 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl btn-sticker-yellow btn-sticker flex items-center justify-center font-black text-xl shrink-0">
            🏆
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#2B050B]">
              Sertifikasi & Bahasa
            </h2>
            <span className="text-xs font-bold text-[#888888]">
              Skor terstandarisasi dan kompetensi komunikasi
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CERTIFICATIONS_LIST.map((cert, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-[#FAF8F5] border-2 border-white shadow-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-[#3C3C3C]">
                  {cert.title}
                </h3>
                <span className="px-3 py-1 rounded-xl bg-white border border-[#E5E5E5] text-[11px] font-black text-[#800020] uppercase font-mono-code shadow-2xs">
                  {cert.level}
                </span>
              </div>
              <p className="text-xs font-bold text-[#666666]">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
