import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // 1. Simulating Loading Progress
    let start = 0;
    const interval = setInterval(() => {
      // Vary the step slightly for an organic, analyzing-style load
      const increment = Math.floor(Math.random() * 8) + 4;
      start = Math.min(start + increment, 100);
      setProgress(start);

      if (start === 100) {
        clearInterval(interval);
        
        // 2. Trigger GSAP Fade-Out and Exit
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({
            onComplete: () => {
              if (onComplete) onComplete();
            }
          });

          // Animate out elements
          tl.to([textRef.current, ringRef.current], {
            opacity: 0,
            scale: 0.8,
            duration: 0.5,
            ease: 'power3.in'
          })
          // Slide overlay up out of screen via clip-path for high-end Behance reveal
          .to(containerRef.current, {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
            duration: 1.1,
            ease: 'power4.inOut'
          }, '-=0.2');
        });

        return () => ctx.revert();
      }
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
      className="fixed inset-0 w-full h-full bg-[#030303] z-[99999] flex flex-col items-center justify-center cyber-grid-glow select-none"
    >
      {/* Aurora Radial Ambient Glow */}
      <div className="absolute w-[400px] h-[400px] bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none animate-aurora top-1/4 left-1/4" />
      <div className="absolute w-[400px] h-[400px] bg-cyber-cyan/10 rounded-full blur-[120px] pointer-events-none animate-aurora bottom-1/4 right-1/4" />

      {/* Cyber Loader Centerpiece */}
      <div className="relative flex flex-col items-center gap-6">
        
        {/* Futuristic Glowing Rotating Rings */}
        <div ref={ringRef} className="relative w-28 h-28 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-cyber-purple/30 animate-[spin_10s_linear_infinite]" />
          <div className="absolute inset-2 rounded-full border border-double border-cyber-cyan/40 animate-[spin_6s_linear_infinite_reverse] shadow-[0_0_15px_rgba(0,240,255,0.15)]" />
          <div className="absolute inset-4 rounded-full border border-cyber-purple/60 animate-[spin_3s_ease-in-out_infinite] shadow-neon-purple" />
          
          {/* Cyber Sigil Icon */}
          <div className="w-10 h-10 flex items-center justify-center">
            <svg 
              viewBox="0 0 100 100" 
              className="w-full h-full fill-none stroke-cyber-cyan stroke-[5] cyber-glow-cyan"
            >
              <polygon points="50,15 85,35 85,75 50,95 15,75 15,35" />
              <polyline points="50,30 65,45 65,65 50,75 35,65 35,45 50,30" className="stroke-cyber-purple stroke-[3]" />
              <circle cx="50" cy="53" r="6" className="fill-cyber-cyan" />
            </svg>
          </div>
        </div>

        {/* Dynamic Percentage Counter */}
        <div ref={textRef} className="flex flex-col items-center text-center font-heading">
          <div className="text-4xl md:text-5xl font-extrabold tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-cyber-cyan via-white to-cyber-purple select-none select-none">
            {progress < 10 ? `0${progress}` : progress}%
          </div>
          
          {/* Loading status details */}
          <div className="text-[10px] md:text-xs font-mono tracking-[0.25em] text-cyan-400/60 uppercase mt-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
            Initializing Neural Interface...
          </div>
        </div>
      </div>

      {/* Cyber Grid Sub-borders */}
      <div className="absolute bottom-6 left-6 font-mono text-[9px] text-gray-600 tracking-wider">
        SYS_INIT: PORTFOLIO_V4.0
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[9px] text-gray-600 tracking-wider">
        STATUS: ONLINE
      </div>
    </div>
  );
}
