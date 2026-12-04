import React from 'react';
import { motion } from 'motion/react';

export type MascotMood = 'cheer' | 'happy' | 'thinking' | 'celebrating';

interface MascotProps {
  mood?: MascotMood;
  speechText?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

export const Mascot: React.FC<MascotProps> = ({
  mood = 'cheer',
  speechText,
  size = 'md',
  className = '',
  onClick,
}) => {
  const sizeMap = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-32 h-32 sm:w-36 sm:h-36',
  };

  return (
    <div className={`relative flex items-center gap-3 ${className}`}>
      {/* Speech Bubble (Duolingo style: white, thick border, cute tail) */}
      {speechText && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 5 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative bg-white border-2 border-b-4 border-[#E5E5E5] px-4 py-2.5 rounded-2xl shadow-xs text-xs sm:text-sm font-bold text-[#4B4B4B] max-w-xs"
        >
          {speechText}
          {/* Bubble tail pointing right */}
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-l-[8px] border-l-[#E5E5E5]" />
          <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[7px] border-l-white" />
        </motion.div>
      )}

      {/* Vector Mascot: Wildy (The Maroon Craft Owl) */}
      <motion.div
        whileHover={{ scale: 1.08, rotate: [-2, 2, -2] }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className={`${sizeMap[size]} shrink-0 cursor-pointer select-none relative`}
        title="Hi! I'm Wildy, Wildan's portfolio mascot!"
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
        >
          {/* Feet */}
          <ellipse cx="44" cy="110" rx="12" ry="6" fill="#FF9600" />
          <ellipse cx="44" cy="112" rx="12" ry="4" fill="#E58000" />
          <ellipse cx="76" cy="110" rx="12" ry="6" fill="#FF9600" />
          <ellipse cx="76" cy="112" rx="12" ry="4" fill="#E58000" />

          {/* Main Body (Maroon #800020 with darker bottom 3D shadow) */}
          <rect x="20" y="24" width="80" height="84" rx="40" fill="#800020" />
          {/* Bottom shadow lip for 3D depth */}
          <path
            d="M20 74C20 96 38 108 60 108C82 108 100 96 100 74C100 90 82 104 60 104C38 104 20 90 20 74Z"
            fill="#550015"
          />

          {/* Belly Patch (Soft Cream/Rose tone #FFF0F3) */}
          <ellipse cx="60" cy="74" rx="26" ry="24" fill="#FFF0F3" />
          <ellipse cx="60" cy="76" rx="26" ry="22" fill="#FFE2E7" />

          {/* Wings */}
          {/* Left Wing */}
          <path
            d="M14 50C10 60 12 76 22 84C23 80 23 70 24 64C24 58 20 52 14 50Z"
            fill="#6B001B"
          />
          {/* Right Wing (Waving high if cheer/celebrating) */}
          {mood === 'cheer' || mood === 'celebrating' ? (
            <motion.path
              animate={{ rotate: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              style={{ originX: '96px', originY: '60px' }}
              d="M98 42C108 34 116 44 112 58C108 64 102 68 96 66C96 58 96 48 98 42Z"
              fill="#6B001B"
            />
          ) : (
            <path
              d="M106 50C110 60 108 76 98 84C97 80 97 70 96 64C96 58 100 52 106 50Z"
              fill="#6B001B"
            />
          )}

          {/* Face: Giant Friendly Eyes */}
          {/* Left Eye White */}
          <ellipse cx="44" cy="48" rx="15" ry="16" fill="#FFFFFF" />
          {/* Left Pupil */}
          <ellipse cx="46" cy="48" rx="8" ry="9" fill="#201E1F" />
          {/* Left Eye Catchlight */}
          <circle cx="49" cy="44" r="3.5" fill="#FFFFFF" />
          <circle cx="43" cy="51" r="1.5" fill="#FFFFFF" />

          {/* Right Eye White */}
          <ellipse cx="76" cy="48" rx="15" ry="16" fill="#FFFFFF" />
          {/* Right Pupil */}
          <ellipse cx="74" cy="48" rx="8" ry="9" fill="#201E1F" />
          {/* Right Eye Catchlight */}
          <circle cx="77" cy="44" r="3.5" fill="#FFFFFF" />
          <circle cx="71" cy="51" r="1.5" fill="#FFFFFF" />

          {/* Cute Rosy Cheeks */}
          <ellipse cx="28" cy="62" rx="6" ry="4" fill="#FF7A90" opacity="0.8" />
          <ellipse cx="92" cy="62" rx="6" ry="4" fill="#FF7A90" opacity="0.8" />

          {/* Beak (Vibrant Orange with 3D bottom bevel) */}
          <path d="M52 56L68 56L60 68Z" fill="#FF9600" />
          <path d="M54 62L66 62L60 68Z" fill="#E58000" />

          {/* Tiny party cap if celebrating */}
          {mood === 'celebrating' && (
            <g transform="translate(48, 6)">
              <polygon points="12,0 0,24 24,24" fill="#FFC800" />
              <polygon points="12,0 16,24 24,24" fill="#E5A500" />
              <circle cx="12" cy="0" r="3.5" fill="#FF4B4B" />
              <circle cx="6" cy="18" r="2" fill="#1CB0F6" />
              <circle cx="16" cy="14" r="2" fill="#58CC02" />
            </g>
          )}
        </svg>
      </motion.div>
    </div>
  );
};
