import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Camera, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { playSoftClick } from '../utils/audio.ts';
import { PageId } from '../components/layout/Navbar.tsx';

// Helper: mapping PageId ke URL path
const pageToPath = (page: PageId): string => {
  const map: Partial<Record<PageId, string>> = {
    home: '/',
    projects: '/projects',
    photography: '/photography',
    'web-dev': '/projects',
    'hawa-detail': '/photography/hawa-detail',
    about: '/about',
    contact: '/contact',
  };
  return map[page] ?? '/';
};

interface PhotographyProps {}

type PhotoCategory =
  | 'Graduation'
  | 'Outdoor & Low Angle'
  | 'Portraits';

interface PhotoItem {
  id: string;
  title: string;
  category: PhotoCategory[];
  image: string;
  gear: string;
  location: string;
  targetPage?: PageId;
}

const SAMPLE_PHOTOS: PhotoItem[] = [
  {
    id: '1',
    title: 'Hawa Esanda Graduation',
    category: ['Graduation', 'Portraits'],
    image: 'public/assets/image/hawa-graduate/1.jpg',
    gear: 'Canon EOS 600D',
    location: 'POLINEMA & Rumah Hawa',
    targetPage: 'hawa-detail' as PageId
  },
  {
    id: '2',
    title: 'Gunung Bokong Nature & Wildlife',
    category: ['Outdoor & Low Angle'],
    image: 'public/assets/image/gunung-bokong/1.jpg',
    gear: 'Canon 750D',
    location: 'Gunung Bokong'
  },
  {
    id: '3',
    title: 'Kayutangan Low-Angle Perspective',
    category: ['Outdoor & Low Angle'],
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
    gear: 'Canon 750D',
    location: 'Kayutangan Heritage'
  },
  {
    id: '4',
    title: 'Stage Lighting & Energy',
    category: ['Portraits'],
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
    gear: 'Canon EOS 600D',
    location: 'Malang Creative Center'
  }
];

// Perulangan 4x agar trek foto terisi penuh dari awal tanpa jeda kosong
const REPEATED_PHOTOS = [...SAMPLE_PHOTOS, ...SAMPLE_PHOTOS, ...SAMPLE_PHOTOS, ...SAMPLE_PHOTOS];

export const PhotographyPage: React.FC<PhotographyProps> = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = [
    'All',
    'Graduation',
    'Outdoor & Low Angle',
    'Portraits'
  ];

  const filteredPhotos = selectedCategory === 'All'
    ? REPEATED_PHOTOS
    : REPEATED_PHOTOS.filter(photo =>
      photo.category.includes(selectedCategory as PhotoCategory)
    );

  return (
    <div className="min-h-screen w-full bg-[#0B0B0B] text-white px-3 sm:px-6 py-4 select-none flex flex-col justify-between overflow-x-hidden relative">
      <style>{`
        @keyframes photoMarqueeLtr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>

      {/* 1. TOP HEADER: TOMBOL BERANDA (KIRI) & TULISAN PHOTOGRAPHY (KANAN) */}
      <header className="w-full flex items-center justify-between pb-4 border-b border-white/10 z-20">
        <button
          onClick={() => {
            playSoftClick();
            navigate('/');
            }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-none bg-white hover:bg-[#F2994A] text-[#1E1B18] hover:text-white font-black text-xs sm:text-sm tracking-wide transition-all shadow-md group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[3] group-hover:-translate-x-1 transition-transform" />
          <span>Beranda</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-black tracking-[0.25em] text-white uppercase">
            PHOTOGRAPHY
          </span>
          <div className="w-2 h-2 rounded-none bg-[#F2994A] animate-pulse" />
        </div>
      </header>

      {/* 2. CATEGORY FILTER PILLS (SIKU-SIKU) */}
      <div className="flex items-center gap-2 overflow-x-auto my-4 scrollbar-none z-20">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              playSoftClick();
              setSelectedCategory(cat);
            }}
            className={`px-3.5 py-1.5 rounded-none text-xs font-bold transition-all cursor-pointer shrink-0 ${selectedCategory === cat
              ? 'bg-[#F2994A] text-white shadow-md'
              : 'bg-white/10 hover:bg-white/20 text-white/80'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 3. MAIN CAROUSEL: FOTO BERSAMA CAPTION BEBAS BACKGROUND */}
      <div
        ref={scrollContainerRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="w-full my-auto py-6 overflow-x-auto scrollbar-none cursor-grab active:cursor-grabbing select-none"
      >
        <div
          className="flex items-start gap-5 sm:gap-8 whitespace-nowrap min-w-max"
          style={{
            animation: 'photoMarqueeLtr 30s linear infinite',
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        >
          {filteredPhotos.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="group w-[280px] sm:w-[360px] flex flex-col shrink-0 gap-3"
            >
              {/* Gambar Tanpa Card Putih / Overlay Badge */}
              <div
                onClick={() => {
                  playSoftClick();
                  if (item.targetPage) {
                    navigate(pageToPath(item.targetPage));
                  }
                }}
                className={`relative aspect-4/3 w-full overflow-hidden rounded-none border border-white/10 bg-neutral-900 ${item.targetPage ? 'cursor-pointer' : ''
                  }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                />
              </div>

              {/* Caption Section (Tanpa Background) */}
              <div className="flex flex-col gap-1.5 bg-transparent px-0.5">
                {/* Title */}
                <h3
                  onClick={() => {
                    if (item.targetPage) {
                      playSoftClick();
                      navigate(pageToPath(item.targetPage));
                    }
                  }}
                  className={`text-base font-black tracking-tight text-white group-hover:text-[#F2994A] transition-colors truncate ${item.targetPage ? 'cursor-pointer' : ''
                    }`}
                >
                  {item.title}
                </h3>

                {/* Categories Dipisahkan oleh "|" + Animasi Line Hover */}
                <div className="flex items-center gap-2 text-xs font-medium text-white/60">
                  {item.category.map((cat, i) => (
                    <React.Fragment key={cat}>
                      {i > 0 && <span className="text-white/20 select-none">|</span>}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playSoftClick();
                          setSelectedCategory(cat);
                        }}
                        className="relative group/cat cursor-pointer text-white/70 hover:text-white transition-colors py-0.5"
                      >
                        <span>{cat}</span>
                        {/* Garis Animasi Gradasi dari Kiri ke Kanan */}
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#F2994A] via-[#FF5500] to-[#FF0055] origin-left scale-x-0 group-hover/cat:scale-x-100 transition-transform duration-300 ease-out" />
                      </button>
                    </React.Fragment>
                  ))}
                </div>

                {/* Sub Detail: Location & Gear (Tanpa Emoji) */}
                <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10.5px] font-medium text-white/40">
                  <span className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3 h-3 text-[#F2994A] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0 pl-2">
                    <Camera className="w-3 h-3 text-white/50 shrink-0" />
                    <span>{item.gear}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. FOOTER INFO */}
      <footer className="w-full flex items-center justify-between text-[10px] font-mono text-white/40 pt-4 border-t border-white/10 z-20">
        <span>SWIPE OR DRAG TO EXPLORE</span>
        <span>COLLECTION 2026</span>
      </footer>
    </div>
  );
};