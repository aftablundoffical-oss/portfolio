import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const cursorCoords = useRef({ x: 0, y: 0 });
  const ringCoords = useRef({ x: 0, y: 0 });
  const activeHover = useRef(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Check if device is mobile/touch-based
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      dot.style.display = 'none';
      ring.style.display = 'none';
      return;
    }

    // Hide original cursor
    document.body.style.cursor = 'none';

    const handleMouseMove = (e) => {
      cursorCoords.current.x = e.clientX;
      cursorCoords.current.y = e.clientY;
      
      // Instantly position the dot
      dot.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
    };

    // Smoothly animate the outer ring
    let animationFrameId;
    const render = () => {
      // Linear interpolation (lerp)
      const lerpFactor = activeHover.current ? 0.25 : 0.12;
      ringCoords.current.x += (cursorCoords.current.x - ringCoords.current.x) * lerpFactor;
      ringCoords.current.y += (cursorCoords.current.y - ringCoords.current.y) * lerpFactor;

      const offset = activeHover.current ? 24 : 16;
      ring.style.transform = `translate3d(${ringCoords.current.x - offset}px, ${ringCoords.current.y - offset}px, 0)`;

      animationFrameId = requestAnimationFrame(render);
    };

    // Global Hover Listeners for Snap & Expansion Effects
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.interactive-card') ||
        target.classList.contains('interactive-hover') ||
        target.getAttribute('role') === 'button';

      if (isInteractive) {
        activeHover.current = true;
        ring.classList.add('w-12', 'h-12', 'border-cyan-400', 'bg-cyan-500/10', 'shadow-[0_0_15px_rgba(6,182,212,0.4)]');
        ring.classList.remove('w-8', 'h-8', 'border-cyber-purple');
        
        dot.classList.add('scale-150', 'bg-cyan-300');
        dot.classList.remove('bg-cyber-cyan');
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.interactive-card') ||
        target.classList.contains('interactive-hover') ||
        target.getAttribute('role') === 'button';

      if (isInteractive) {
        activeHover.current = false;
        ring.classList.remove('w-12', 'h-12', 'border-cyan-400', 'bg-cyan-500/10', 'shadow-[0_0_15px_rgba(6,182,212,0.4)]');
        ring.classList.add('w-8', 'h-8', 'border-cyber-purple');
        
        dot.classList.remove('scale-150', 'bg-cyan-300');
        dot.classList.add('bg-cyber-cyan');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    
    // Start interpolation loop
    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <>
      {/* Inner Dot */}
      <div 
        ref={dotRef} 
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-cyber-cyan pointer-events-none z-[9999] transition-transform duration-200 ease-out" 
      />
      {/* Outer Ring */}
      <div 
        ref={ringRef} 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyber-purple pointer-events-none z-[9998] transition-all duration-300 ease-out shadow-neon-purple"
      />
    </>
  );
}
