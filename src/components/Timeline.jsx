import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const timelineRef = useRef(null);
  const activeLineRef = useRef(null);

  useEffect(() => {
    // 1. Line draw animation: scales Y axis from 0 to 1 based on scroll scrub
    const lineAnim = gsap.fromTo(activeLineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 50%',
          end: 'bottom 70%',
          scrub: 1.2
        }
      }
    );

    // 2. Nodes scroll reveal animation: reveals nodes from bottom to top
    const nodes = timelineRef.current.querySelectorAll('.timeline-node');
    const nodesAnim = gsap.context(() => {
      nodes.forEach((node) => {
        gsap.fromTo(node,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    });

    return () => {
      lineAnim.scrollTrigger?.kill();
      nodesAnim.revert();
    };
  }, []);

  // Aftab Ali's real education history from CV
  const timelineEvents = [
    {
      type: 'education',
      date: '2024 - PRESENT',
      role: 'BS Software Engineering – Semester 4',
      company: 'SUKKUR IBA UNIVERSITY',
      desc: 'Currently in Semester 4, continuing strong academic progress. Focused on advanced topics including AI, Machine Learning, and Full Stack Development.',
      icon: GraduationCap,
      highlight: 'In Progress',
    },
    {
      type: 'education',
      date: '2023 - 2024',
      role: 'BS Software Engineering – Semester 3',
      company: 'SUKKUR IBA UNIVERSITY',
      desc: 'Achieved a 3.74 GPA — the highest so far. Deep-dived into Data Structures & Algorithms, Java OOP, and began building real-world projects like the Library Management System and ATM Simulation.',
      icon: GraduationCap,
      highlight: 'GPA: 3.74',
    },
    {
      type: 'education',
      date: '2023',
      role: 'BS Software Engineering – Semester 2',
      company: 'SUKKUR IBA UNIVERSITY',
      desc: 'Improved GPA to 3.45. Developed a Dictionary application using Java and JSON parsing, strengthening skills in file handling and object-oriented design.',
      icon: BookOpen,
      highlight: 'GPA: 3.45',
    },
    {
      type: 'education',
      date: '2022 - 2023',
      role: 'BS Software Engineering – Semester 1',
      company: 'SUKKUR IBA UNIVERSITY',
      desc: 'Started the Software Engineering journey at Sukkur IBA University with a 3.31 GPA. Built a strong foundation in programming fundamentals, computational thinking, and problem solving.',
      icon: BookOpen,
      highlight: 'GPA: 3.31',
    },
  ];

  return (
    <section id="timeline" ref={timelineRef} className="py-24 relative overflow-hidden bg-[#030303] border-b border-white/5">
      {/* Background glow auroras */}
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-20 items-center text-center">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple shadow-neon-purple animate-ping" />
            <span className="font-mono text-xs text-cyber-purple-light uppercase tracking-widest">// 04. Education</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            Academic Timeline
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-cyber-purple to-transparent mt-3" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto mt-12">
          
          {/* Static Gray Timeline Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-cyber-gray transform -translate-x-1/2" />
          
          {/* Active Glowing Drawing Gradient Line */}
          <div 
            ref={activeLineRef}
            className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-cyan via-cyber-purple to-pink-500 transform -translate-x-1/2 origin-top scale-y-0 shadow-neon-purple z-10"
          />

          {/* Timeline Nodes */}
          <div className="flex flex-col gap-12 md:gap-16">
            {timelineEvents.map((evt, idx) => {
              const IconComp = evt.icon;
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx}
                  className={`timeline-node flex flex-col md:flex-row items-start relative w-full ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Outer Glowing Central Node Icon */}
                  <div className="absolute left-[20px] md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-cyber-gray border border-white/10 text-white z-20 group hover:border-cyber-cyan/50 hover:shadow-neon-cyan transition-all duration-300">
                    <div className="absolute inset-0.5 rounded-full bg-[#030303]" />
                    <IconComp className="w-4 h-4 text-cyber-cyan z-10 relative group-hover:scale-110 transition-transform" />
                  </div>

                  {/* Spacer Column (Desktop Left/Right Balance) */}
                  <div className="hidden md:block w-1/2" />

                  {/* Main Event Box */}
                  <div className="w-full md:w-[45%] pl-12 md:pl-0">
                    <div className="glass-card p-6 rounded-md border border-white/5 hover:border-white/15 transition-all duration-300 hover:shadow-md relative">
                      
                      {/* Sub border glowing dot */}
                      <span className="absolute -top-[1px] -left-[1px] w-2 h-2 bg-gradient-to-br from-cyber-cyan to-cyber-purple rounded-br-sm" />

                      {/* Header metadata */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-4">
                        <span className="font-mono text-[10px] text-cyber-cyan bg-cyber-cyan/5 border border-cyber-cyan/15 px-2.5 py-0.5 rounded-full uppercase tracking-widest w-fit">
                          {evt.date}
                        </span>
                        <span className="font-mono text-[10px] text-cyber-purple-light bg-cyber-purple/5 border border-cyber-purple/15 px-2.5 py-0.5 rounded-full uppercase tracking-widest w-fit">
                          {evt.highlight}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h3 className="font-heading font-extrabold text-lg text-white uppercase tracking-tight">
                        {evt.role}
                      </h3>
                      <h4 className="font-mono text-xs text-cyber-purple-light font-bold mb-4">
                        {evt.company}
                      </h4>

                      {/* Summary details */}
                      <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                        {evt.desc}
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
