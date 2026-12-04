import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData.ts';
import { playSoftClick } from '../../utils/audio.ts';
import { PageId } from './Navbar.tsx';

interface FooterProps {
  onNavigatePage: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePage }) => {
  const scrollToTop = () => {
    playSoftClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'BERANDA' },
    { id: 'about', label: 'TENTANG SAYA' },
    { id: 'projects', label: 'PROYEK & KARYA' },
    { id: 'contact', label: 'KONTAK' },
  ];

  return (
    <footer className="w-full max-w-6xl mx-auto px-3 sm:px-4 pb-10 mt-16 text-[#4A443E]">
      <div className="card-bright-nav rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-[#EAE5DE]">
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#B8133E] to-[#8E0A2B] text-white flex items-center justify-center font-black text-lg shrink-0 shadow-md">
              w
            </div>
            <div>
              <span className="font-black text-base text-[#1E1B18] block leading-tight">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-xs font-semibold text-[#786E64]">
                Teknik Informatika Polinema • Web Full-Stack, UI/UX & Fotografi
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-black uppercase tracking-wider text-[#6B6158]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  playSoftClick();
                  onNavigatePage(link.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#8E0A2B] transition-colors cursor-pointer px-2 py-1"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Back to top tactile button */}
          <button
            onClick={scrollToTop}
            className="px-4 py-2.5 rounded-2xl bg-white border-2 border-white/90 shadow-2xs hover:border-[#8E0A2B] text-[#1E1B18] text-xs font-black flex items-center gap-2 cursor-pointer shrink-0 transition-colors"
            title="Kembali ke atas"
          >
            <span>ATAS</span>
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-[#786E64]">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Lawang, Malang, Jawa Timur.
          </div>
          <div className="flex items-center gap-1.5 font-bold text-[#8E0A2B]">
            <Sparkles className="w-4 h-4 text-[#B8133E]" />
            <span>wldn.works • Portofolio Kreatif & Engineering</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
