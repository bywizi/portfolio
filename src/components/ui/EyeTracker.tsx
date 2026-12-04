import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export interface EyeTrackerProps {
  eyeSize?: number;
  pupilSize?: number;
  maxDistance?: number;
  className?: string;
  showCatFace?: boolean;
}

/**
 * EyeTracker Component
 * Provides precise stereoscopic cursor-tracking eyes with spring easing and natural blinking.
 */
export const EyeTracker: React.FC<EyeTrackerProps> = ({
  eyeSize = 42,
  pupilSize = 24,
  maxDistance = 6,
  className = '',
}) => {
  const [leftPupil, setLeftPupil] = useState({ x: 0, y: 0 });
  const [rightPupil, setRightPupil] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);

  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate gaze for Left Eye
      if (leftEyeRef.current) {
        const rect = leftEyeRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(maxDistance, Math.hypot(dx, dy) / 25);
        setLeftPupil({
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
        });
      }

      // Calculate gaze for Right Eye
      if (rightEyeRef.current) {
        const rect = rightEyeRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(maxDistance, Math.hypot(dx, dy) / 25);
        setRightPupil({
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [maxDistance]);

  // Periodic cute blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 180);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className={`flex items-center justify-center gap-3 select-none ${className}`}>
      {/* Left Eye */}
      <div
        ref={leftEyeRef}
        style={{ width: eyeSize, height: eyeSize * 1.05 }}
        className="rounded-full bg-white border-[3.5px] border-[#3D131C] relative flex items-center justify-center overflow-hidden shadow-inner"
      >
        {blinking ? (
          <div className="w-full h-1 bg-[#3D131C] rounded-full" />
        ) : (
          <div
            style={{
              width: pupilSize,
              height: pupilSize * 1.05,
              transform: `translate(${leftPupil.x}px, ${leftPupil.y}px)`,
              transition: 'transform 0.06s cubic-bezier(0.2, 0.8, 0.4, 1)',
            }}
            className="rounded-full bg-[#1E1B18] relative flex items-center justify-center"
          >
            {/* Vivid Iris Glow */}
            <div className="absolute inset-0 rounded-full bg-[#FF3366]/30" />
            {/* Highlights */}
            <div className="absolute top-1 left-1.5 w-2 h-2 bg-white rounded-full" />
            <div className="absolute bottom-1 right-1.5 w-1 h-1 bg-white rounded-full opacity-80" />
          </div>
        )}
      </div>

      {/* Right Eye */}
      <div
        ref={rightEyeRef}
        style={{ width: eyeSize, height: eyeSize * 1.05 }}
        className="rounded-full bg-white border-[3.5px] border-[#3D131C] relative flex items-center justify-center overflow-hidden shadow-inner"
      >
        {blinking ? (
          <div className="w-full h-1 bg-[#3D131C] rounded-full" />
        ) : (
          <div
            style={{
              width: pupilSize,
              height: pupilSize * 1.05,
              transform: `translate(${rightPupil.x}px, ${rightPupil.y}px)`,
              transition: 'transform 0.06s cubic-bezier(0.2, 0.8, 0.4, 1)',
            }}
            className="rounded-full bg-[#1E1B18] relative flex items-center justify-center"
          >
            {/* Vivid Iris Glow */}
            <div className="absolute inset-0 rounded-full bg-[#FF3366]/30" />
            {/* Highlights */}
            <div className="absolute top-1 left-1.5 w-2 h-2 bg-white rounded-full" />
            <div className="absolute bottom-1 right-1.5 w-1 h-1 bg-white rounded-full opacity-80" />
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Watcher Component
 * An alias/wrapper for EyeTracker matching the user's attachment
 */
export const Watcher = EyeTracker;

export default EyeTracker;
