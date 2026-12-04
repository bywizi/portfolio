import React from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  GraduationCap,
  Award,
  Users,
  MapPin,
  Calendar,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  EXPERIENCES,
  EDUCATION_LIST,
  CERTIFICATIONS_LIST,
  SKILL_CATEGORIES,
} from '../data/portfolioData.ts';
import { playSoftClick } from '../utils/audio.ts';
import { useApp } from '../context/AppContext.tsx';

const ORG_GRADIENTS = [
  'from-[#FF0055] to-[#FF5000]',
  'from-[#00B4DB] to-[#0083B0]',
  'from-[#F2994A] to-[#D97706]',
];

const CERT_GRADIENTS = [
  'from-[#8A2387] via-[#E94057] to-[#F27121]',
  'from-[#059669] via-[#10B981] to-[#047857]',
];

export const ExperiencePage: React.FC = () => {
  const navigate = useNavigate();
  const { lang } = useApp();

  const internship = EXPERIENCES.find((exp) => exp.id === 'exp-intern') ?? EXPERIENCES[0];
  const organizations = EXPERIENCES.filter((exp) => exp.id !== 'exp-intern');

  return (
    <div className="min-h-[calc(100vh-5.5rem)] w-full bg-[#F3EFEA] dark:bg-black text-[#1E1B18] dark:text-white px-3 sm:px-4 pt-1 pb-8 select-none transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">

        {/* ========================================================
            1. PENGALAMAN MAGANG (Featured - Kiri Atas)
            ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-7 bg-white dark:bg-[#141414] rounded-none p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group transition-colors duration-300"
        >
          {/* Hover Gradient Overlay (Matching Hero Experience Card) */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#8E2DE2] to-[#4A00E0] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out pointer-events-none z-0" />

          <div className="relative z-10 space-y-4">
            {/* Top Tag Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#F3E8FF] group-hover:bg-white/20 flex items-center justify-center text-[#4A00E0] group-hover:text-white transition-colors">
                  <Briefcase className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#4A00E0] group-hover:text-purple-100 transition-colors">
                  {internship.type}
                </span>
              </div>

              <span className="px-2.5 py-1 bg-[#FAF8F5] group-hover:bg-white/15 text-[#1E1B18] group-hover:text-white text-[11px] font-mono-code font-black flex items-center gap-1.5 transition-colors">
                <Calendar className="w-3 h-3" />
                {internship.period}
              </span>
            </div>

            {/* Role & Company */}
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#1E1B18] dark:text-white group-hover:text-white transition-colors leading-snug">
                {internship.role}
              </h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs font-bold text-[#6B6158] dark:text-gray-300 group-hover:text-purple-100 transition-colors">
                <span>{internship.company}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {internship.location}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm font-semibold text-[#4A443E] dark:text-gray-300 group-hover:text-white/90 leading-relaxed transition-colors">
              {internship.description}
            </p>

            {/* Achievements */}
            <div className="space-y-2 pt-1">
              {internship.achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-xs font-semibold text-[#4A443E] dark:text-gray-300 group-hover:text-white/90 transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#8E2DE2] group-hover:text-white transition-colors" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Footer */}
          <div className="relative z-10 flex flex-wrap gap-1.5 pt-5 mt-5 border-t border-black/10 group-hover:border-white/20 transition-colors">
            {internship.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 bg-[#F4F1EC] group-hover:bg-white/15 text-[#1E1B18] group-hover:text-white text-[10px] font-black uppercase tracking-wider transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ========================================================
            2. PENDIDIKAN (Kanan Atas - Tambahan Pelengkap)
            ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="lg:col-span-5 bg-white rounded-none p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group"
        >
          {/* Hover Gradient Overlay (Matching Hero Profile Card) */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0052D4] via-[#4364F7] to-[#6FB1FC] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out pointer-events-none z-0" />

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#EFF6FF] group-hover:bg-white/20 flex items-center justify-center text-[#0052D4] group-hover:text-white transition-colors">
                  <GraduationCap className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#0052D4] group-hover:text-blue-100 transition-colors">
                  Pendidikan
                </span>
              </div>
              <ArrowUpRight className="w-4.5 h-4.5 stroke-[2.5] text-[#1E1B18] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>

            <div className="space-y-3">
              {EDUCATION_LIST.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#F8FAFC] group-hover:bg-white/15 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono-code font-black text-[#0052D4] group-hover:text-blue-100 uppercase transition-colors">
                      {edu.period}
                    </span>
                    <span className="px-2 py-0.5 bg-white group-hover:bg-white/20 text-[#1E1B18] group-hover:text-white text-[9px] font-black uppercase tracking-wider transition-colors">
                      {edu.status}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-[#1E1B18] group-hover:text-white transition-colors">
                    {edu.institution}
                  </h3>
                  <p className="text-xs font-bold text-[#6B6158] group-hover:text-blue-100 transition-colors">
                    {edu.degree} • <span className="font-black">{edu.gpa}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 pt-4 mt-4 border-t border-black/10 group-hover:border-white/20 flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-[#6B6158] group-hover:text-blue-100 transition-colors">
            <span>Fokus Akademik</span>
            <span>Full-Stack &amp; Software Engineering</span>
          </div>
        </motion.div>

        {/* ========================================================
            3. PENGALAMAN ORGANISASI (1 Kotak Gabungan)
            ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.08 }}
          className="lg:col-span-7 bg-white dark:bg-[#141414] rounded-none p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group transition-colors duration-300"
        >
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#FFF0F3] dark:bg-[#2A1219] flex items-center justify-center text-[#B8133E]">
                  <Users className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#B8133E]">
                  {lang === 'en' ? 'Organizations' : 'Pengalaman Organisasi'}
                </span>
              </div>
            </div>

            <div className="divide-y divide-[#E5DFD7] dark:divide-white/10">
              {organizations.map((org) => (
                <div key={org.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-black text-[#1E1B18] dark:text-white leading-snug">
                      {org.role}
                    </h3>
                    <span className="text-[10px] font-mono-code font-black text-[#6B6158] dark:text-gray-400">
                      {org.period}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#8E0A2B] dark:text-[#FF4D79]">
                    {org.company}
                  </p>
                  <p className="text-xs font-semibold text-[#5A534C] dark:text-gray-300 leading-relaxed">
                    {org.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ========================================================
            4. SERTIFIKASI (1 Kotak Gabungan)
            ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.15 }}
          className="lg:col-span-5 bg-white dark:bg-[#141414] rounded-none p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group transition-colors duration-300"
        >
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#FFF0F3] dark:bg-[#2A1219] flex items-center justify-center text-[#8E0A2B]">
                  <Award className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#8E0A2B]">
                  {lang === 'en' ? 'Certifications' : 'Sertifikasi'}
                </span>
              </div>
              <span className="px-2 py-0.5 bg-[#F4F1EC] dark:bg-[#1F1F1F] text-[#1E1B18] dark:text-white text-[9.5px] font-black uppercase tracking-wider">
                Verified
              </span>
            </div>

            <div className="divide-y divide-[#E5DFD7] dark:divide-white/10">
              {CERTIFICATIONS_LIST.map((cert) => (
                <div key={cert.title} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <h3 className="text-sm sm:text-base font-black text-[#1E1B18] dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-black text-[#8E0A2B] dark:text-[#FF4D79]">
                    {cert.level}
                  </p>
                  <p className="text-xs font-semibold text-[#5A534C] dark:text-gray-300 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
