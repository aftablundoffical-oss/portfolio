import { useState, useEffect, useRef } from 'react';
import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayTimer = useRef(null);

  const testimonials = [
    {
      name: 'Elena Rostova',
      role: 'Product Director',
      company: 'VORTEX TECH',
      quote: "Working with NexusDev was a transformative experience. They converted our complex database architecture into a highly-performant, beautifully immersive 3D dashboard that left our investors absolutely speechless. Highly recommended!",
      rating: 5,
      avatar: 'ER'
    },
    {
      name: 'Marcus Vance',
      role: 'Founder & CEO',
      company: 'APEX DIGITAL',
      quote: "The visual execution and micro-animations on our corporate web application are unmatched. They have an incredible eye for details, smooth transitions, and premium styling that elevates the entire brand footprint.",
      rating: 5,
      avatar: 'MV'
    },
    {
      name: 'Sarah Kincaid',
      role: 'Creative Lead',
      company: 'NEON CREATIVE',
      quote: "An absolute master of modern frontend technologies. The implementation of WebGL and Three.js elements has zero lag, degrades beautifully on mobile devices, and handles scaling perfectly. Exceptional engineering skill.",
      rating: 5,
      avatar: 'SK'
    }
  ];

  // 1. Auto Sliding interval setup
  useEffect(() => {
    if (!isHovered) {
      autoPlayTimer.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }

    return () => {
      if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
    };
  }, [isHovered, testimonials.length]);

  return (
    <section 
      id="testimonials" 
      className="py-24 relative overflow-hidden bg-[#05050a] border-b border-white/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background glow aurora */}
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-center text-center">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-neon-cyan animate-ping" />
            <span className="font-mono text-xs text-cyber-cyan uppercase tracking-widest">// 05. References</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            Client Directives
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-cyber-cyan to-transparent mt-3" />
        </div>

        {/* Carousel Frame */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`absolute w-full transition-all duration-700 ease-in-out ${
                idx === activeIndex
                  ? 'opacity-100 scale-100 translate-x-0 z-10 pointer-events-auto'
                  : 'opacity-0 scale-95 translate-x-12 z-0 pointer-events-none'
              }`}
            >
              <div className="glass-card p-8 md:p-12 rounded-md border border-white/5 shadow-lg relative flex flex-col items-center text-center">
                
                {/* Neon Edge Decal */}
                <div className="absolute top-[1px] left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-cyber-cyan to-transparent shadow-neon-cyan" />
                
                {/* Giant Glowing Quote Icon */}
                <Quote className="w-10 h-10 text-cyber-cyan/20 mb-6 cyber-glow-cyan" />
                
                {/* Quote Text */}
                <p className="text-gray-300 italic text-sm md:text-base leading-relaxed mb-8 max-w-2xl font-sans">
                  "{t.quote}"
                </p>

                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Client Avatar & Metadata */}
                <div className="flex items-center gap-3 border-t border-white/5 pt-6 w-full justify-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold text-cyber-cyan bg-cyber-cyan/5 border border-cyber-cyan/30 shadow-neon-cyan select-none">
                    {t.avatar}
                  </div>
                  <div className="text-left font-mono">
                    <div className="text-xs font-bold text-white uppercase tracking-wider">{t.name}</div>
                    <div className="text-[9px] text-gray-500 uppercase tracking-widest mt-0.5">
                      {t.role} <span className="text-cyber-purple-light">@ {t.company}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Carousel Slide Jump Indicators */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border border-white/10 cursor-pointer ${
                idx === activeIndex
                  ? 'bg-cyber-cyan w-6 shadow-neon-cyan'
                  : 'bg-cyber-gray hover:bg-white/10'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
