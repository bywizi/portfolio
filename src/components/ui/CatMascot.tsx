import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue } from 'motion/react';
import { playSoftClick, playDuoSuccess } from '../../utils/audio.ts';

interface CatMascotProps {
  isCenter?: boolean;
  onNavigate?: (page: any) => void;
  speechText?: string;
  className?: string;
}

export const CatMascot: React.FC<CatMascotProps> = ({
  isCenter = false,
  speechText,
  className = '',
}) => {
  const [blinking, setBlinking] = useState(false);
  const [leftPupil, setLeftPupil] = useState({ x: 0, y: 0 });
  const [rightPupil, setRightPupil] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);

  // Stereoscopic Dual Eye Tracking (Individual eye gaze angles)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!catRef.current) return;
      const rect = catRef.current.getBoundingClientRect();

      // Precise 3D coordinate centers for left and right eyes
      const leftEyeX = rect.left + rect.width * 0.35;
      const leftEyeY = rect.top + rect.height * 0.56;
      const rightEyeX = rect.left + rect.width * 0.65;
      const rightEyeY = rect.top + rect.height * 0.56;

      const dxL = e.clientX - leftEyeX;
      const dyL = e.clientY - leftEyeY;
      const angleL = Math.atan2(dyL, dxL);
      const distL = Math.min(6, Math.hypot(dxL, dyL) / 20);

      const dxR = e.clientX - rightEyeX;
      const dyR = e.clientY - rightEyeY;
      const angleR = Math.atan2(dyR, dxR);
      const distR = Math.min(6, Math.hypot(dxR, dyR) / 20);

      setLeftPupil({
        x: Math.cos(angleL) * distL,
        y: Math.sin(angleL) * distL,
      });

      setRightPupil({
        x: Math.cos(angleR) * distR,
        y: Math.sin(angleR) * distR,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Periodic cute blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 160);
    }, 4200);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleClick = () => {
    playDuoSuccess();
    setBlinking(true);
    setTimeout(() => setBlinking(false), 300);
  };

  return (
    <div
      ref={catRef}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative select-none cursor-grab active:cursor-grabbing flex flex-col items-center ${className}`}
    >
      {/* Speech Bubble */}
      {speechText && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 5 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="mb-2 bg-white/95 backdrop-blur-md border-[2.5px] border-white px-4 py-2 rounded-2xl shadow-[0_8px_20px_rgba(128,0,32,0.15)] text-xs sm:text-sm font-black text-[#3C3C3C] text-center max-w-[280px] pointer-events-none relative"
        >
          {speechText}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[8px] border-t-white" />
        </motion.div>
      )}

      {/* Cat Head Mascot with Rich Gradients & Sticker Glow */}
      <motion.div
        animate={{
          y: isCenter ? [0, -6, 0] : [0, -3, 0],
          rotate: isHovered ? [-1, 1, -1] : 0,
        }}
        transition={{
          y: { repeat: Infinity, duration: 2.8, ease: 'easeInOut' },
          rotate: { repeat: Infinity, duration: 1.2, ease: 'easeInOut' },
        }}
        className={`relative ${
          isCenter
            ? 'w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48'
            : 'w-24 h-24 sm:w-28 sm:h-28'
        }`}
      >
        {/* Glow / Ambient Radiant Aura behind the sticker */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#FF5722]/30 via-[#FFA03A]/25 to-[#FFC107]/25 blur-2xl -z-10 transform scale-110" />

        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full filter drop-shadow-[0_8px_16px_rgba(230,46,82,0.18)]"
        >
          <defs>
            {/* Main Face Gradient: Bright Sunny Cream -> Vivid Orange -> Bright Coral-Maroon (Tutorial 1 & 2) */}
            <linearGradient id="catFaceGrad" x1="100" y1="20" x2="100" y2="190" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFEE1" />
              <stop offset="25%" stopColor="#FFB834" />
              <stop offset="65%" stopColor="#FF7026" />
              <stop offset="90%" stopColor="#FF3855" />
              <stop offset="100%" stopColor="#D81B4B" />
            </linearGradient>

            {/* Ear Outer Gradient - Bright & Sunny */}
            <linearGradient id="earOuterGrad" x1="40" y1="20" x2="40" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFCA28" />
              <stop offset="60%" stopColor="#FF7026" />
              <stop offset="100%" stopColor="#FF3855" />
            </linearGradient>

            {/* Ear Inner Gradient (Fresh Coral-Pink Glow) */}
            <linearGradient id="earInnerGrad" x1="40" y1="40" x2="40" y2="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF2F5" />
              <stop offset="60%" stopColor="#FF8DA1" />
              <stop offset="100%" stopColor="#FF4071" />
            </linearGradient>

            {/* Muzzle Gradient (Clean Bright Cream) */}
            <linearGradient id="muzzleGrad" x1="100" y1="100" x2="100" y2="155" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#FFFEE6" />
              <stop offset="100%" stopColor="#FFE0BA" />
            </linearGradient>

            {/* Stripe Gradient (Bright Rich Coral & Vivid Maroon) */}
            <linearGradient id="stripeGrad" x1="100" y1="30" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF5733" />
              <stop offset="55%" stopColor="#E62E52" />
              <stop offset="100%" stopColor="#B80E38" />
            </linearGradient>

            {/* Cheek Blush Gradient (Clean Rosy Glow) */}
            <radialGradient id="blushGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF4A70" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FF4A70" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* White Sticker Border Outline (Image 2 style) */}
          <g stroke="#FFFFFF" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round">
            {/* Left Ear Background */}
            <path d="M42 92 C32 64 36 28 44 24 C56 20 84 52 90 74 Z" fill="url(#catFaceGrad)" />
            {/* Right Ear Background */}
            <path d="M158 92 C168 64 164 28 156 24 C144 20 116 52 110 74 Z" fill="url(#catFaceGrad)" />
            {/* Main Head Base */}
            <ellipse cx="100" cy="118" rx="72" ry="64" fill="url(#catFaceGrad)" />
          </g>

          {/* Clean Contour Outline for crisp cartoon finish */}
          <g stroke="#3D131C" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
            {/* Left Ear Outline */}
            <path d="M42 92 C32 64 36 28 44 24 C56 20 84 52 90 74 Z" fill="url(#catFaceGrad)" />
            {/* Right Ear Outline */}
            <path d="M158 92 C168 64 164 28 156 24 C144 20 116 52 110 74 Z" fill="url(#catFaceGrad)" />
            {/* Main Head Circle */}
            <ellipse cx="100" cy="118" rx="72" ry="64" fill="url(#catFaceGrad)" />
          </g>

          {/* Inner Ears */}
          <path d="M48 80 C40 60 44 38 48 35 C54 32 72 56 76 72 Z" fill="url(#earInnerGrad)" stroke="#3D131C" strokeWidth="2.5" />
          <path d="M152 80 C160 60 156 38 152 35 C146 32 128 56 124 72 Z" fill="url(#earInnerGrad)" stroke="#3D131C" strokeWidth="2.5" />

          {/* Forehead Stripes (3 Vertical Stripes like Image 3) */}
          <path d="M96 52 C96 66 97 82 100 88 C103 82 104 66 104 52 Z" fill="url(#stripeGrad)" />
          <path d="M82 56 C84 66 87 78 90 84 C89 74 86 64 82 56 Z" fill="url(#stripeGrad)" />
          <path d="M118 56 C116 66 113 78 110 84 C111 74 114 64 118 56 Z" fill="url(#stripeGrad)" />

          {/* Cheek Stripes (2 Stripes on each side) */}
          {/* Left Cheek Stripes */}
          <path d="M30 110 C42 112 52 114 56 114 C50 118 40 120 30 122 Z" fill="url(#stripeGrad)" />
          <path d="M34 130 C46 130 52 130 58 132 C50 136 42 138 34 140 Z" fill="url(#stripeGrad)" />
          {/* Right Cheek Stripes */}
          <path d="M170 110 C158 112 148 114 144 114 C150 118 160 120 170 122 Z" fill="url(#stripeGrad)" />
          <path d="M166 130 C154 130 148 130 142 132 C150 136 158 138 166 140 Z" fill="url(#stripeGrad)" />

          {/* Muzzle (Snout Cream Patch) */}
          <ellipse cx="100" cy="138" rx="28" ry="22" fill="url(#muzzleGrad)" stroke="#3D131C" strokeWidth="2.5" />

          {/* Rosy Cheeks Blush */}
          <circle cx="56" cy="132" r="12" fill="url(#blushGrad)" />
          <circle cx="144" cy="132" r="12" fill="url(#blushGrad)" />

          {/* Cute Eyebrows */}
          <path d="M64 92 C68 89 74 89 78 92" stroke="#3D131C" strokeWidth="3" strokeLinecap="round" />
          <path d="M122 92 C126 89 132 89 136 92" stroke="#3D131C" strokeWidth="3" strokeLinecap="round" />

          {/* EYES (With Pupil tracking cursor!) */}
          {blinking ? (
            /* Blinking Squint Expression */
            <g stroke="#3D131C" strokeWidth="4.5" strokeLinecap="round">
              <path d="M60 114 Q70 122 80 114" />
              <path d="M120 114 Q130 122 140 114" />
            </g>
          ) : (
            /* Big Expressive Round Eyes */
            <g>
              {/* Left Eye White */}
              <ellipse cx="70" cy="112" rx="17" ry="18" fill="#FFFFFF" stroke="#3D131C" strokeWidth="4" />
              {/* Left Pupil (Tracks cursor with leftPupil!) */}
              <ellipse
                cx={70 + leftPupil.x}
                cy={112 + leftPupil.y}
                rx="12"
                ry="13"
                fill="#1E1B18"
              />
              {/* Left Iris Vivid Glow */}
              <circle
                cx={70 + leftPupil.x}
                cy={114 + leftPupil.y}
                r="10"
                fill="#FF3366"
                opacity="0.3"
              />
              {/* Left Highlights */}
              <circle cx={67 + leftPupil.x * 0.4} cy={107 + leftPupil.y * 0.4} r="4.5" fill="#FFFFFF" />
              <circle cx={74 + leftPupil.x * 0.4} cy={116 + leftPupil.y * 0.4} r="2" fill="#FFFFFF" />

              {/* Right Eye White */}
              <ellipse cx="130" cy="112" rx="17" ry="18" fill="#FFFFFF" stroke="#3D131C" strokeWidth="4" />
              {/* Right Pupil (Tracks cursor with rightPupil!) */}
              <ellipse
                cx={130 + rightPupil.x}
                cy={112 + rightPupil.y}
                rx="12"
                ry="13"
                fill="#1E1B18"
              />
              {/* Right Iris Vivid Glow */}
              <circle
                cx={130 + rightPupil.x}
                cy={114 + rightPupil.y}
                r="10"
                fill="#FF3366"
                opacity="0.3"
              />
              {/* Right Highlights */}
              <circle cx={127 + rightPupil.x * 0.4} cy={107 + rightPupil.y * 0.4} r="4.5" fill="#FFFFFF" />
              <circle cx={134 + rightPupil.x * 0.4} cy={116 + rightPupil.y * 0.4} r="2" fill="#FFFFFF" />
            </g>
          )}

          {/* Nose (Heart/Triangle shaped) */}
          <path
            d="M94 128 C94 125 106 125 106 128 C106 133 101 136 100 136 C99 136 94 133 94 128 Z"
            fill="#B8123A"
          />

          {/* Mouth (Happy W-shape) */}
          <path
            d="M88 136 Q94 145 100 138 Q106 145 112 136"
            stroke="#3D131C"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </motion.div>
    </div>
  );
};
