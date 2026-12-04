import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Palette,
  Sparkles,
  Camera,
  ArrowUpRight,
  Linkedin,
  Instagram,
  Download,
  Briefcase,
  Mail,
  X
} from 'lucide-react';
import { getPersonalInfo } from './data/portfolioData.ts';
import { playSoftClick } from './utils/audio.ts';
import { useApp } from './context/AppContext.tsx';

import { Navbar } from './components/layout/Navbar';
import { ExperiencePage } from './pages/Experience';
import { PhotographyPage } from './pages/photography';
import { WebDev } from './pages/web-dev';
import { HawaGraduationDetailPage } from './pages/HawaGraduationDetailPage';
import { ProjectsPage } from './pages/Projects';
import { ContactModal } from './components/ui/ContactModal';
import { Toast } from './components/ui/Toast';
import { Project } from './types';


interface HeroSectionProps {
  onOpenContactModal: () => void;
}

interface TechItem {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  category: string;
  description: string;
  colors: [string, string, string];
}

const TECH_ITEMS: TechItem[] = [
  {
    id: 'ts',
    name: 'TypeScript',
    subtitle: 'Programming Language',
    icon: 'https://img.icons8.com/color/48/typescript.png',
    category: 'Programming Language',
    description: 'Superset JavaScript berketik ketat untuk membangun arsitektur aplikasi web modern yang handal, maintainable, dan bebas bug.',
    colors: ['#3178C6', '#235A97', '#007ACC']
  },
  {
    id: 'react',
    name: 'React',
    subtitle: 'Frontend Library',
    icon: 'https://img.icons8.com/color/48/react-native.png',
    category: 'Frontend Library',
    description: 'Library JavaScript berbasis komponen reaktif untuk membangun antarmuka pengguna (UI) yang dinamis, modular, dan berkinerja tinggi.',
    colors: ['#61DAFB', '#00D2FF', '#0072FF']
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    subtitle: 'Utility-First CSS',
    icon: 'https://img.icons8.com/color/48/tailwindcss.png',
    category: 'CSS Framework',
    description: 'Framework CSS Utility-First untuk merancang tampilan antarmuka kustom, responsif, dan presisi tinggi secara cepat.',
    colors: ['#38BDF8', '#06B6D4', '#3B82F6']
  },
  {
    id: 'figma',
    name: 'Figma',
    subtitle: 'UI/UX Design Tool',
    icon: 'https://img.icons8.com/color/48/figma.png',
    category: 'UI/UX Design',
    description: 'Platform desain antarmuka berbasis cloud untuk pembuatan wireframe, sistem desain (design system), dan prototype interaktif.',
    colors: ['#F24E1E', '#A259FF', '#1ABCFE']
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    subtitle: 'Raster & Graphic Editor',
    icon: 'https://img.icons8.com/color/48/adobe-photoshop.png',
    category: 'Visual Graphic',
    description: 'Software pengolah grafis raster utama untuk retouching foto, manipulasi visual asset, dan komposisi poster.',
    colors: ['#31A8FF', '#0074E4', '#001E36']
  },
  {
    id: 'canva',
    name: 'Canva',
    subtitle: 'Visual Content Tool',
    icon: 'https://img.icons8.com/color/48/canva.png',
    category: 'Graphic Asset Tool',
    description: 'Tools desain intuitif untuk pembuatan aset grafis instan, materi komunikasi visual, dan publikasi media sosial.',
    colors: ['#00C4CC', '#7D2AE8', '#5A32FA']
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenContactModal
}) => {
  const navigate = useNavigate();
  const { lang } = useApp();
  const personalInfo = getPersonalInfo(lang);
  // Real-time Clock & Date State
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [currentDay, setCurrentDay] = useState<string>('');
  const [clockAngles, setClockAngles] = useState({ hour: 0, minute: 0, second: 0 });

  // State Tech Stack
  const [isTechHovered, setIsTechHovered] = useState<boolean>(false);
  const [hoveredTech, setHoveredTech] = useState<TechItem | null>(null);
  const [hoveredPos, setHoveredPos] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setCurrentTime(timeStr);

      const dateStr = now.toLocaleDateString('id-ID', {
        timeZone: 'Asia/Jakarta',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).replace(/\//g, '.');
      setCurrentDate(dateStr);

      const dayStr = now.toLocaleDateString('id-ID', {
        timeZone: 'Asia/Jakarta',
        weekday: 'long'
      });
      setCurrentDay(dayStr);

      const wibString = now.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' });
      const wibDate = new Date(wibString);
      const hours = wibDate.getHours();
      const minutes = wibDate.getMinutes();
      const seconds = wibDate.getSeconds();

      const secondAngle = seconds * 6;
      const minuteAngle = minutes * 6 + (seconds / 60) * 6;
      const hourAngle = (hours % 12) * 30 + (minutes / 60) * 30;

      setClockAngles({ hour: hourAngle, minute: minuteAngle, second: secondAngle });
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-[calc(100vh-5.5rem)] flex flex-col justify-center px-3 sm:px-4 pt-1 pb-4 select-none overflow-hidden bg-black text-white relative">
      <style>{`
        @keyframes marqueeLtr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>

      {/* SVG Gradient Filters */}
      <svg className="w-0 h-0 absolute pointer-events-none">
        <defs>
          <linearGradient id="gradient-webdev" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF0055" />
            <stop offset="100%" stopColor="#FF5000" />
          </linearGradient>
          <linearGradient id="gradient-uiux" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D2FF" />
            <stop offset="100%" stopColor="#0072FF" />
          </linearGradient>
          <linearGradient id="gradient-graphic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8A2387" />
            <stop offset="100%" stopColor="#E94057" />
          </linearGradient>
          <linearGradient id="gradient-photo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2994A" />
            <stop offset="100%" stopColor="#F2C94C" />
          </linearGradient>
        </defs>
      </svg>

      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 h-full max-h-full items-stretch overflow-hidden">

        {/* ========================================================
            1. CARD BERDIRI KIRI: BIRU MENCOLOK
            ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-3 relative bg-white rounded-none p-4 flex flex-col justify-between overflow-hidden border-0 outline-none shadow-none h-full group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0052D4] via-[#4364F7] to-[#6FB1FC] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0 pointer-events-none" />

          <div className="relative z-20 flex items-start justify-between gap-2 pb-1">
            <div className="space-y-0.5">
              <h3 className="text-[#1E1B18] group-hover:text-white font-black text-base sm:text-lg tracking-tight leading-snug transition-colors">
                Web Developer
              </h3>
              <p className="text-[#6B6158] group-hover:text-blue-100 font-bold text-xs transition-colors">
                Graphic Designer
              </p>
              <p className="text-[#6B6158] group-hover:text-blue-100 font-bold text-xs transition-colors">
                Photographer
              </p>
            </div>

            {/* Icon Panah Tanpa Kotak & Animasi Offset Hover */}
            <ArrowUpRight className="w-5 h-5 stroke-[2.5] text-[#1E1B18] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0" />
          </div>

          <div className="absolute inset-x-0 bottom-0 top-[90px] z-10 overflow-hidden pointer-events-none">
            <img
              src="assets/image/Wildan.png"
              alt="Wildan Azizi"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="relative z-20 pt-2 flex items-center justify-center gap-2">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-none bg-white/90 hover:bg-gradient-to-tr hover:from-[#0077B5] hover:to-[#0A66C2] text-black hover:text-white shadow-md backdrop-blur-xs transition-all duration-300 flex items-center justify-center cursor-pointer shrink-0"
              title="LinkedIn"
            >
              <Linkedin className="w-3.5 h-3.5 fill-current stroke-none" />
            </a>

            <a
              href="https://instagram.com/wldnazizi"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-none bg-white/90 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-black hover:text-white shadow-md backdrop-blur-xs transition-all duration-300 flex items-center justify-center cursor-pointer shrink-0"
              title="Instagram"
            >
              <Instagram className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>
        </motion.div>


        {/* ========================================================
            2. BAGIAN TENGAH (6 Cols)
            ======================================================== */}
        <div className="lg:col-span-6 flex flex-col gap-3 h-full justify-between">

          {/* CENTER TOP: CONTINUOUS MARQUEE TECH STACK */}
          {(() => {
            const MARQUEE_ITEMS_QUAD = [...TECH_ITEMS, ...TECH_ITEMS, ...TECH_ITEMS, ...TECH_ITEMS];

            return (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.05 }}
                className="h-[62px] w-full shrink-0 relative flex items-center overflow-hidden"
              >
                <div
                  className="flex items-center gap-2.5 sm:gap-3.5 whitespace-nowrap min-w-max"
                  style={{
                    animation: 'marqueeLtr 24s linear infinite',
                    animationPlayState: isTechHovered ? 'paused' : 'running',
                  }}
                >
                  {MARQUEE_ITEMS_QUAD.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      onClick={() => {
                        playSoftClick();
                        setSelectedTech(item);
                      }}
                      onMouseEnter={(e) => {
                        setIsTechHovered(true);
                        setHoveredTech(item);
                        const rect = e.currentTarget.getBoundingClientRect();
                        setHoveredPos({
                          left: rect.left,
                          top: rect.top,
                          width: rect.width,
                          height: rect.height,
                        });
                      }}
                      onMouseLeave={() => {
                        setIsTechHovered(false);
                        setHoveredTech(null);
                        setHoveredPos(null);
                      }}
                      className="relative group/tech cursor-pointer py-1 flex items-center justify-center shrink-0"
                    >
                      <div className="relative w-11 h-11 rounded-none flex items-center justify-center">
                        <svg
                          className="absolute inset-0 w-full h-full pointer-events-none z-10"
                          viewBox="0 0 48 48"
                        >
                          <defs>
                            <linearGradient id={`tech-grad-${item.id}-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor={item.colors[0]} />
                              <stop offset="50%" stopColor={item.colors[1]} />
                              <stop offset="100%" stopColor={item.colors[2]} />
                            </linearGradient>
                          </defs>
                          <path
                            d="M 24 2 L 46 2 L 46 46 L 2 46 L 2 2 Z"
                            fill="none"
                            stroke={`url(#tech-grad-${item.id}-${idx})`}
                            strokeWidth="2.5"
                            strokeLinecap="square"
                            strokeDasharray="176"
                            strokeDashoffset="176"
                            className="transition-all duration-500 ease-in-out group-hover/tech:[stroke-dashoffset:0]"
                          />
                        </svg>

                        <div className="w-9.5 h-9.5 rounded-none bg-white shadow-md flex items-center justify-center group-hover/tech:scale-105 transition-transform z-0">
                          <img
                            src={item.icon}
                            alt={item.name}
                            className="w-5 h-5 object-contain"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })()}


          {/* CENTER BOTTOM CARD: ORANGE MENCOLOK */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex-1 bg-white rounded-none p-5 sm:p-6 flex flex-col justify-start transition-all min-h-0 border-0 outline-none shadow-none group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF512F] via-[#F09819] to-[#FF8000] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out pointer-events-none z-0" />

            <div className="relative z-10 w-full flex flex-col gap-1.5 sm:gap-2">
              <div className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#8E0A2B] group-hover:text-black uppercase transition-colors">
                AVAILABLE FOR WORK & OPEN FOR FREELANCE
              </div>

              <h2 className="w-full text-3xl sm:text-5xl lg:text-6xl font-black text-[#1E1B18] group-hover:text-white tracking-tighter leading-none uppercase pr-16 sm:pr-24 transition-colors">
                WHAT I BRING TO THE TABLE
              </h2>
            </div>

            <div className="absolute -bottom-8 -right-8 w-40 h-40 sm:w-48 sm:h-48 pointer-events-none z-10 flex items-center justify-center">
              <div className="relative w-full h-full flex items-center justify-center">

                <motion.svg
                  viewBox="0 0 200 200"
                  className="w-full h-full select-none"
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 22,
                    ease: "linear",
                  }}
                >
                  <path
                    id="avatarCirclePath"
                    d="M 100, 100 m -70, 0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
                    fill="none"
                  />
                  <text
                    className="text-[14px] font-black tracking-[0.19em] fill-[#1E1B18] group-hover:fill-white uppercase transition-colors"
                    xmlSpace="preserve"
                  >
                    <textPath href="#avatarCirclePath" startOffset="0%">
                      WLDN.WORKS   •   AVAILABLE FOR WORK   •
                    </textPath>
                  </text>
                </motion.svg>

                <div className="absolute w-[62%] h-[62%] overflow-hidden flex items-center justify-center translate-x-1.5 translate-y-1.5 rounded-none">
                  <img
                    src="assets/image/icon-mochamadwildaniazizi.png"
                    alt="Wildan Avatar Icon"
                    className="w-full h-full object-cover object-center rounded-none"
                  />
                </div>

              </div>
            </div>
          </motion.div>

          {/* CENTER FOOTER: KOTAK CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.15 }}
            onClick={() => {
              playSoftClick();
              onOpenContactModal();
            }}
            className="h-[68px] sm:h-[74px] bg-white rounded-none px-5 flex items-center justify-between gap-3 cursor-pointer shrink-0 border-0 outline-none shadow-none group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#B8133E] via-[#ED213A] to-[#FF5000] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out pointer-events-none z-0" />

            <div className="flex items-center gap-3 min-w-0 relative z-10">
              <div className="w-9 h-9 bg-[#FFF0F3] group-hover:bg-white/20 flex items-center justify-center text-[#B8133E] group-hover:text-white shrink-0 transition-colors">
                <Mail className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div className="min-w-0">
                <span className="block text-[9.5px] font-black uppercase tracking-[0.2em] text-[#8E0A2B] group-hover:text-yellow-200 leading-none mb-1 transition-colors">
                  {lang === 'en' ? 'Have a Project?' : 'Ada Rencana Proyek?'}
                </span>
                <h4 className="text-sm sm:text-base font-black text-[#1E1B18] group-hover:text-white tracking-tight truncate transition-colors">
                  {lang === 'en' ? 'Let’s Collaborate & Contact Me' : 'Mari Berkolaborasi & Hubungi Saya'}
                </h4>
              </div>
            </div>

            <div className="relative z-10 shrink-0 flex items-center gap-2">
              <a
                href="/assets/cv/CV_Mochamad_Wildani_Azizi.pdf"
                download="CV_Mochamad_Wildani_Azizi.pdf"
                onClick={(e) => {
                  e.stopPropagation();
                  playSoftClick();
                }}
                className="flex items-center gap-1.5 px-3 py-2 bg-[#F4F1EC] group-hover:bg-white/20 text-[#1E1B18] group-hover:text-white text-[11px] font-black uppercase tracking-wider transition-colors"
              >
                <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{lang === 'en' ? 'CV' : 'Unduh CV'}</span>
              </a>

              <div className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1E1B18] group-hover:bg-white text-white group-hover:text-[#B8133E] text-[11px] font-black uppercase tracking-wider transition-colors">
                <span>Contact</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.div>
        </div>


        {/* ========================================================
            3. BAGIAN KANAN (Simetris 3 Cols)
            ======================================================== */}
        <div className="lg:col-span-3 flex flex-col gap-3 h-full justify-between">

          {/* A. CARD EXPERIENCE */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            onClick={() => {
              playSoftClick();
              navigate('/experience');
            }}
            className="h-[62px] bg-white rounded-none px-3.5 transition-all cursor-pointer group shrink-0 flex items-center justify-center border-0 outline-none shadow-none relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#8E2DE2] to-[#4A00E0] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out pointer-events-none z-0" />

            {/* Icon & Teks di Tengah Card */}
            <div className="flex items-center gap-2.5 relative z-10">
              <Briefcase className="w-4.5 h-4.5 stroke-[2.5] text-[#1E1B18] group-hover:text-white transition-colors shrink-0" />
              <h4 className="text-sm font-black text-[#1E1B18] group-hover:text-white transition-colors">
                Experience
              </h4>
            </div>

            {/* Icon Panah Tetap di Pojok Kanan */}
            <ArrowUpRight className="absolute right-3.5 w-4.5 h-4.5 stroke-[2.5] text-[#1E1B18] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 z-10" />
          </motion.div>

          {/* B. Kotak Project*/}
          <div className="grid gap-2 shrink-0">
            {/* Box 1: Web Dev */}
            <div
              onClick={() => {
                playSoftClick();
                navigate('/projects');
              }}
              className="aspect-square bg-white rounded-none p-2 flex flex-col items-center justify-center cursor-pointer transition-all group border-0 outline-none shadow-none relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF0055] to-[#FF5000] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out pointer-events-none z-0" />

              <div className="absolute top-2 right-2 z-10 text-[#786E64] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>

              <Code2
                className="w-9 h-9 stroke-[2.5] text-[#1E1B18] group-hover:text-white group-hover:scale-115 transition-transform duration-300 relative z-10"
              />
              <h5 className="text-[10.5px] font-bold text-[#1E1B18] mt-1.5 group-hover:text-white group-hover:scale-110 transition-transform duration-300 text-center leading-none relative z-10">
                Projects
              </h5>
            </div>
          </div>

          {/* C. CARD JAM */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex-1 bg-white rounded-none p-4 transition-all flex items-center justify-between border-0 outline-none shadow-none min-h-0 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00B4DB] to-[#0083B0] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out pointer-events-none z-0" />

            <div className="flex flex-col justify-center space-y-1.5 min-w-0 relative z-10">
              <div className="font-mono-code text-2xl sm:text-3xl font-black text-[#1E1B18] group-hover:text-white tracking-tight leading-none transition-colors">
                {currentTime || '12:00:00'}
              </div>

              <div className="flex flex-col space-y-0.5">
                <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#0284C7] group-hover:text-cyan-100 leading-none transition-colors">
                  WIB (MALANG)
                </span>

                <span className="text-[9.5px] font-bold text-[#5A6F82] group-hover:text-white/80 leading-tight transition-colors">
                  {currentDay ? `${currentDay}, ` : ''}{currentDate || '04.11.2026'}
                </span>
              </div>
            </div>

            {/* SVG Jam Analog Siku-Siku (Diperbesar & Angka Lengkap 1-12) */}
            <div className="shrink-0 relative flex items-center justify-center pl-1 z-10">
              <svg viewBox="0 0 100 100" className="w-28 h-28 sm:w-32 sm:h-32 select-none drop-shadow-xs">
                {/* Bingkai Kotak Siku-Siku */}
                <rect x="3" y="3" width="94" height="94" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2.5" />
                <rect x="5.5" y="5.5" width="89" height="89" fill="#F8FCFF" />

                {/* Garis-garis Titik Jam (Ticks) */}
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
                  <line
                    key={i}
                    x1="50"
                    y1="8.5"
                    x2="50"
                    y2={i % 3 === 0 ? "13.5" : "11"}
                    stroke={i % 3 === 0 ? "#1E1B18" : "#94A3B8"}
                    strokeWidth={i % 3 === 0 ? "2" : "1"}
                    strokeLinecap="square"
                    transform={`rotate(${deg} 50 50)`}
                  />
                ))}

                {/* Angka Lengkap 1 sampai 12 */}
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => {
                  const angle = (num * 30 - 90) * (Math.PI / 180);
                  const radius = 32.5;
                  const x = 50 + radius * Math.cos(angle);
                  const y = 50 + radius * Math.sin(angle);
                  return (
                    <text
                      key={num}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="5.5"
                      fontWeight="900"
                      fill="#1E1B18"
                    >
                      {num}
                    </text>
                  );
                })}

                {/* Sub-label Brand */}
                <text x="50" y="38" textAnchor="middle" fontSize="3.5" fontWeight="900" fill="#8E0A2B" letterSpacing="0.4">
                  WLDN
                </text>

                {/* Jarum Jam (Hour Hand) */}
                <line
                  x1="50"
                  y1="50"
                  x2="50"
                  y2="28"
                  stroke="#1E1B18"
                  strokeWidth="2.8"
                  strokeLinecap="square"
                  transform={`rotate(${clockAngles.hour} 50 50)`}
                />

                {/* Jarum Menit (Minute Hand) */}
                <line
                  x1="50"
                  y1="50"
                  x2="50"
                  y2="19"
                  stroke="#4A443E"
                  strokeWidth="2"
                  strokeLinecap="square"
                  transform={`rotate(${clockAngles.minute} 50 50)`}
                />

                {/* Jarum Detik (Second Hand) */}
                <line
                  x1="50"
                  y1="57"
                  x2="50"
                  y2="14"
                  stroke="#B8133E"
                  strokeWidth="1.2"
                  strokeLinecap="square"
                  transform={`rotate(${clockAngles.second} 50 50)`}
                />

                {/* Pin Tengah Siku-Siku */}
                <rect x="47.8" y="47.8" width="4.4" height="4.4" fill="#B8133E" />
              </svg>
            </div>
          </motion.div>

        </div>

      </div>

      {/* ========================================================
          GLOBAL FLOATING TOOLTIP
          ======================================================== */}
      {hoveredTech && hoveredPos && (
        <div
          style={{
            position: 'fixed',
            left: hoveredPos.left + hoveredPos.width / 2,
            top: hoveredPos.top + hoveredPos.height + 6,
            transform: 'translateX(-50%)',
          }}
          className="z-[9999] pointer-events-none bg-white text-[#1E1B18] px-3.5 py-1 rounded-none text-center shadow-2xl whitespace-nowrap flex flex-col items-center border border-black"
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45 border-l border-t border-black" />

          <span className="text-[11px] font-black leading-tight text-[#1E1B18]">
            {hoveredTech.name}
          </span>
          <span className="text-[9px] font-bold text-[#8E0A2B] leading-none uppercase mt-0.5">
            {hoveredTech.subtitle}
          </span>
        </div>
      )}

      {/* ========================================================
          MODAL POP-UP DESKRIPSI TOOL TECH
          ======================================================== */}
      <AnimatePresence>
        {selectedTech && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTech(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full bg-white rounded-none p-6 text-[#1E1B18] shadow-2xl border border-black overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#FF0055] via-[#FF5500] to-[#00D2FF]" />

              <button
                onClick={() => setSelectedTech(null)}
                className="absolute top-4 right-4 p-1.5 rounded-none bg-gray-100 hover:bg-[#1E1B18] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>

              <div className="flex items-center gap-3.5 pt-1">
                <div className="w-14 h-14 rounded-none bg-gray-50 border border-gray-100 p-2.5 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src={selectedTech.icon}
                    alt={selectedTech.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#8E0A2B]">
                    {selectedTech.category}
                  </span>
                  <h3 className="text-xl font-black tracking-tight leading-tight">
                    {selectedTech.name}
                  </h3>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-semibold text-[#6B6158] leading-relaxed">
                  {selectedTech.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-end">
                <button
                  onClick={() => setSelectedTech(null)}
                  className="px-4 py-2 rounded-none bg-[#1E1B18] text-white text-xs font-bold hover:bg-[#8E0A2B] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'Tutup'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const location = useLocation();

  // Halaman yang tidak tampilkan Navbar utama
  const hideNavbar = ['/photography', '/photography/hawa-detail'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-[#F3EFEA] dark:bg-black text-[#1E1B18] dark:text-white font-sans transition-colors duration-300">
      {!hideNavbar && (
        <Navbar
          onOpenContactModal={() => setIsContactOpen(true)}
        />
      )}

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HeroSection
                onOpenContactModal={() => setIsContactOpen(true)}
              />
            }
          />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/photography" element={<PhotographyPage />} />
          <Route path="/photography/hawa-detail" element={<HawaGraduationDetailPage />} />
          <Route path="/projects" element={<ProjectsPage onSelectProject={() => { }} />} />
          {/* Fallback ke home */}
          <Route
            path="*"
            element={
              <HeroSection
                onOpenContactModal={() => setIsContactOpen(true)}
              />
            }
          />
        </Routes>
      </main>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onShowToast={(msg) => setToastMessage(msg)}
      />

      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
};

export default App;
