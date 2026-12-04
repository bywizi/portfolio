import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, ArrowRight, Sparkles } from 'lucide-react';
import { playSoftClick } from '../../utils/audio.ts';

export interface FeedbackData {
  type: 'success' | 'error';
  title: string;
  message: string;
  xpEarned?: number;
}

interface DuoFeedbackSheetProps {
  feedback: FeedbackData | null;
  onContinue: () => void;
}

export const DuoFeedbackSheet: React.FC<DuoFeedbackSheetProps> = ({ feedback, onContinue }) => {
  if (!feedback) return null;

  const isSuccess = feedback.type === 'success';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 120, opacity: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className={`fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 border-t-4 shadow-2xl ${
          isSuccess
            ? 'bg-[#D7FFB8] border-[#58CC02] text-[#2C6601]'
            : 'bg-[#FFDFE0] border-[#FF4B4B] text-[#850D0D]'
        }`}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-left w-full sm:w-auto">
            {/* Big 3D Badge Icon */}
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-b-4 ${
                isSuccess
                  ? 'bg-[#58CC02] border-[#46A302] text-white'
                  : 'bg-[#FF4B4B] border-[#EA2B2B] text-white'
              }`}
            >
              {isSuccess ? <Check className="w-8 h-8 stroke-[3]" /> : <X className="w-8 h-8 stroke-[3]" />}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xl sm:text-2xl font-black tracking-tight">
                  {feedback.title}
                </h4>
                {feedback.xpEarned && (
                  <span className="px-2.5 py-0.5 rounded-xl bg-[#FFC800] border-b-2 border-[#E5A500] text-xs font-black text-[#4B4B4B] flex items-center gap-1 shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5" /> +{feedback.xpEarned} XP
                  </span>
                )}
              </div>
              <p className="text-sm font-bold opacity-90 mt-0.5">
                {feedback.message}
              </p>
            </div>
          </div>

          {/* Duolingo Depressible Tactile Continue Button */}
          <button
            onClick={() => {
              playSoftClick();
              onContinue();
            }}
            className={`w-full sm:w-auto px-8 py-3.5 rounded-2xl text-base font-black tracking-wide uppercase transition-all cursor-pointer flex items-center justify-center gap-2 ${
              isSuccess ? 'btn-tactile-green' : 'btn-tactile-white'
            }`}
          >
            <span>CONTINUE</span>
            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
