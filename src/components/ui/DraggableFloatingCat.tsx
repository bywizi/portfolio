import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CatMascot } from './CatMascot.tsx';
import { playSoftClick, playGemCollect } from '../../utils/audio.ts';

interface DraggableFloatingCatProps {
  onGreet?: () => void;
}

export const DraggableFloatingCat: React.FC<DraggableFloatingCatProps> = ({ onGreet }) => {
  const [speech, setSpeech] = useState<string>("Bisa di-drag kemana aja lho! 🐾");
  const [clickCount, setClickCount] = useState(0);

  const tips = [
    "Bisa di-drag kemana aja lho! 🐾",
    "Mataku ngikutin kursor kamu! 👀",
    "Wildan mahir React & Laravel! 💻",
    "Cek halaman Proyek yuk! 🚀",
    "Mau kolaborasi? Buka tab Kontak! ✉️",
    "Purrr... Senang kamu di sini! ✨",
  ];

  const handleTap = () => {
    playGemCollect();
    const nextIdx = (clickCount + 1) % tips.length;
    setClickCount(nextIdx);
    setSpeech(tips[nextIdx]);
    if (onGreet) onGreet();
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-center cursor-grab active:cursor-grabbing select-none touch-none"
      title="Tarik kucing ini kemana saja (Draggable)"
    >
      <div onClick={handleTap}>
        <CatMascot
          isCenter={false}
          speechText={speech}
          className="drop-shadow-2xl"
        />
      </div>
      <span className="text-[10px] font-black uppercase text-[#800020] bg-white/95 px-2.5 py-0.5 rounded-full border border-white shadow-xs font-mono-code -mt-1 pointer-events-none">
        DRAG ME
      </span>
    </motion.div>
  );
};
