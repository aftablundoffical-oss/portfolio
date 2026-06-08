import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import use3DTilt from '../hooks/use3DTilt';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const terminalRef = useRef(null);
  
  // Custom 3D Tilt hook for the mock terminal
  use3DTilt(terminalRef, { max: 8, scale: 1.01 });

  // References for count-up numbers
  const gpaRef = useRef(null);
  const projectsRef = useRef(null);
  const semesterRef = useRef(null);

  useEffect(() => {
    // 1. GSAP Numeric Count Up animations on scroll
    const stats = [
      { ref: gpaRef, endVal: 374, decimals: true },
      { ref: projectsRef, endVal: 4 },
      { ref: semesterRef, endVal: 4 },
    ];

    const ctx = gsap.context(() => {
      stats.forEach((stat) => {
        if (!stat.ref.current) return;

        gsap.fromTo(stat.ref.current, 
          { textContent: "0" },
          {
            textContent: stat.endVal.toString(),
            duration: 1.8,
            ease: 'power3.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: stat.ref.current,
              start: 'top 90%',
              toggleActions: 'play none none none'
            },
            onUpdate: function() {
              if (stat.ref.current) {
                const val = Math.ceil(this.targets()[0].textContent);
                if (stat.decimals) {
                  stat.ref.current.innerHTML = (val / 100).toFixed(2);
                } else {
                  stat.ref.current.innerHTML = val;
                }
              }
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#05050a] border-t border-b border-white/5">
      {/* Background glowing aurora */}
      <div className="absolute right-0 top-1/2 w-80 h-80 rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple shadow-neon-purple animate-ping" />
            <span className="font-mono text-xs text-cyber-purple-light uppercase tracking-widest">// 01. Profile</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            About Aftab
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-cyber-purple to-transparent mt-3" />
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Cyber Interactive Code Terminal */}
          <div className="lg:col-span-6 flex justify-center w-full">
            <div 
              ref={terminalRef}
              className="w-full max-w-lg glass-card rounded-md shadow-neon-purple overflow-hidden border border-cyber-purple/20 select-none"
            >
              {/* Terminal Window Header Bar */}
              <div className="bg-cyber-gray px-4 py-3 flex items-center justify-between border-b border-white/5 font-mono text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/30 border border-red-500/20" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/30 border border-yellow-500/20" />
                  <span className="w-3 h-3 rounded-full bg-green-500/30 border border-green-500/20" />
                </div>
                <span>aftab_ali.json</span>
                <span className="text-[9px] text-cyber-purple-light/50 font-bold uppercase">v1.0</span>
              </div>

              {/* Terminal File Contents */}
              <div className="p-6 font-mono text-[11px] md:text-xs leading-relaxed text-gray-300 overflow-x-auto no-scrollbar bg-black/40">
                <div>
                  <span className="text-pink-500">const</span> <span className="text-blue-400">developer</span> = &#123;
                </div>
                <div className="pl-6 mt-1">
                  <span className="text-gray-400">"name":</span> <span className="text-yellow-300">"Aftab Ali"</span>,
                </div>
                <div className="pl-6">
                  <span className="text-gray-400">"role":</span> <span className="text-yellow-300">"Software Engineering Student"</span>,
                </div>
                <div className="pl-6">
                  <span className="text-gray-400">"university":</span> <span className="text-yellow-300">"Sukkur IBA University"</span>,
                </div>
                <div className="pl-6">
                  <span className="text-gray-400">"currentGPA":</span> <span className="text-orange-400">3.74</span>,
                </div>
                <div className="pl-6">
                  <span className="text-gray-400">"interests":</span> <span className="text-cyber-cyan">&#91;</span>
                </div>
                <div className="pl-12">
                  <span className="text-yellow-300">"Java Development"</span>,
                </div>
                <div className="pl-12">
                  <span className="text-yellow-300">"Full Stack Development"</span>,
                </div>
                <div className="pl-12">
                  <span className="text-yellow-300">"Artificial Intelligence"</span>,
                </div>
                <div className="pl-12">
                  <span className="text-yellow-300">"Machine Learning"</span>
                </div>
                <div className="pl-6">
                  <span className="text-cyber-cyan">&#93;</span>,
                </div>
                <div className="pl-6">
                  <span className="text-gray-400">"languages":</span> &#123;
                </div>
                <div className="pl-12">
                  <span className="text-gray-400">"English":</span> <span className="text-orange-400">"Proficient"</span>,
                </div>
                <div className="pl-12">
                  <span className="text-gray-400">"Urdu":</span> <span className="text-orange-400">"Native"</span>
                </div>
                <div className="pl-6">
                  &#125;
                </div>
                <div>&#125;;</div>

                {/* Cyber Command Line Prompt */}
                <div className="mt-6 border-t border-white/5 pt-4 text-cyan-400/50 flex items-center gap-2">
                  <span>$</span>
                  <span className="text-white select-all">node aftab --build-future</span>
                  <span className="w-1.5 h-3.5 bg-cyber-cyan animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Biography & Stats Cards */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            <h3 className="font-heading font-bold text-2xl text-white mb-6">
              Building practical software solutions at the intersection of code and real-world impact.
            </h3>
            
            <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-6">
              I'm <span className="text-white font-semibold">Aftab Ali</span>, a motivated Software Engineering student at Sukkur IBA University. My academic journey has been defined by consistently strong results — growing from a 3.31 GPA in Semester 1 to a 3.74 GPA in Semester 3.
            </p>

            <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-8">
              I'm passionate about Java development, Full Stack Development, Artificial Intelligence, and Machine Learning. I love turning ideas into functional software — from library management systems to AI-powered tools.
            </p>

            {/* Glowing Count-Up Metrics Cards */}
            <div className="grid grid-cols-3 gap-4 w-full">
              
              {/* Metric 1 */}
              <div className="glass-card p-4 rounded border-white/5 hover:border-cyber-purple/30 shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl font-heading font-extrabold text-cyber-purple flex items-center">
                  <span ref={gpaRef}>0</span>
                </div>
                <div className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-2">
                  Best Semester GPA
                </div>
              </div>

              {/* Metric 2 */}
              <div className="glass-card p-4 rounded border-white/5 hover:border-cyber-cyan/30 shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl font-heading font-extrabold text-cyber-cyan flex items-center">
                  <span ref={projectsRef}>0</span><span>+</span>
                </div>
                <div className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-2">
                  Projects Completed
                </div>
              </div>

              {/* Metric 3 */}
              <div className="glass-card p-4 rounded border-white/5 hover:border-cyber-purple/30 shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl font-heading font-extrabold text-cyber-purple flex items-center">
                  <span ref={semesterRef}>0</span>
                </div>
                <div className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-2">
                  Semesters Completed
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
