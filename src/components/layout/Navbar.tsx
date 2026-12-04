import React from 'react';
import { ArrowLeft, Sun, Moon } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { playSoftClick, playSwitch } from '../../utils/audio.ts';
import { useApp } from '../../context/AppContext.tsx';

// PageId masih diexport agar file lain tidak error
export type PageId = 'home' | 'about' | 'projects' | 'contact' | 'photography' | 'web-dev' | 'hawa-detail';

interface NavbarProps {
  onOpenContactModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, setLang, isDark, toggleTheme: toggleAppTheme } = useApp();

  const isHome = location.pathname === '/';

  const handleBack = () => {
    playSoftClick();
    navigate(-1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHome = () => {
    playSoftClick();
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    playSwitch();
    toggleAppTheme();
  };

  const toggleLang = (nextLang: 'id' | 'en') => {
    if (lang === nextLang) return;
    playSoftClick();
    setLang(nextLang);
  };

  const rightControls = (
    <div className="flex items-center gap-2 relative z-10 shrink-0">
      {/* Toggle Light / Dark Mode (Kotak-kotak ala Hero) */}
      <button
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        title={isDark ? 'Light Mode' : 'Dark Mode'}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-none bg-[#F4F1EC] group-hover:bg-white/20 text-[#1E1B18] group-hover:text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        {isDark ? (
          <Sun className="w-4 h-4 stroke-[2.5]" />
        ) : (
          <Moon className="w-4 h-4 stroke-[2.5]" />
        )}
      </button>

      {/* Toggle Bahasa ID / EN (Kotak-kotak ala Hero) */}
      <div className="flex items-center bg-[#F4F1EC] group-hover:bg-white/20 rounded-none p-0.5 transition-colors">
        <button
          onClick={() => toggleLang('id')}
          className={`px-2.5 py-1.5 sm:py-2 rounded-none text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
            lang === 'id'
              ? 'bg-[#1E1B18] text-white group-hover:bg-white group-hover:text-[#B8133E]'
              : 'text-[#6B6158] group-hover:text-white/80 hover:text-[#1E1B18]'
          }`}
        >
          ID
        </button>
        <button
          onClick={() => toggleLang('en')}
          className={`px-2.5 py-1.5 sm:py-2 rounded-none text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
            lang === 'en'
              ? 'bg-[#1E1B18] text-white group-hover:bg-white group-hover:text-[#B8133E]'
              : 'text-[#6B6158] group-hover:text-white/80 hover:text-[#1E1B18]'
          }`}
        >
          EN
        </button>
      </div>
    </div>
  );

  return (
    <header className="w-full px-3 sm:px-4 pt-3 sm:pt-4 pb-2 select-none bg-[#F3EFEA] dark:bg-black transition-colors duration-300">
      <div className="bg-white dark:bg-[#141414] rounded-none px-5 sm:px-6 h-[56px] sm:h-[64px] flex items-center justify-between border-0 outline-none shadow-none group relative overflow-hidden transition-colors duration-300">
        {/* LAPISAN ANIMASI HOVER GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#ED213A] via-[#D31027] to-[#EA384D] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out pointer-events-none z-0" />

        {isHome ? (
          <>
            {/* Kiri: Logo */}
            <button
              onClick={handleHome}
              className="flex items-center gap-2 text-left cursor-pointer focus:outline-none relative z-10"
            >
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#1E1B18] group-hover:text-white transition-colors">
                wldn<span className="text-[#B8133E] group-hover:text-yellow-300 transition-colors">.works</span>
              </span>
            </button>

            {/* Kanan: Toggle Theme & Bahasa */}
            {rightControls}
          </>
        ) : (
          <>
            {/* Kiri: Tombol Kembali */}
            <button
              onClick={handleBack}
              className="flex items-center gap-2 cursor-pointer focus:outline-none relative z-10 group/back"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.5] text-[#1E1B18] group-hover:text-white group-hover/back:-translate-x-1 transition-all duration-200" />
              <span className="text-sm font-black tracking-wide text-[#1E1B18] group-hover:text-white transition-colors">
                {lang === 'id' ? 'Kembali' : 'Back'}
              </span>
            </button>

            {/* Tengah: Logo */}
            <button
              onClick={handleHome}
              className="absolute left-1/2 -translate-x-1/2 cursor-pointer focus:outline-none z-10"
            >
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#1E1B18] group-hover:text-white transition-colors">
                wldn<span className="text-[#B8133E] group-hover:text-yellow-300 transition-colors">.works</span>
              </span>
            </button>

            {/* Kanan: Toggle Theme & Bahasa */}
            {rightControls}
          </>
        )}
      </div>
    </header>
  );
};
