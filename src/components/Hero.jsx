import { useEffect, useState } from 'react';
import { ArrowDown, FileDown, Eye } from 'lucide-react';

export default function Hero() {
  const roles = ["Software Engineering Student", "Java Developer", "Full Stack Developer", "AI / ML Enthusiast", "Problem Solver"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    // 1. Typewriter animation loop for cycling roles
    const handleType = () => {
      const fullRole = roles[currentRoleIndex];
      if (!isDeleting) {
        // Typing characters
        setCurrentText(fullRole.substring(0, currentText.length + 1));
        setTypingSpeed(80); // Speed when writing

        if (currentText === fullRole) {
          // Pause at the end of the word
          setTypingSpeed(2000); 
          setIsDeleting(true);
        }
      } else {
        // Deleting characters
        setCurrentText(fullRole.substring(0, currentText.length - 1));
        setTypingSpeed(40); // Fast delete

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(200); // Pause before starting next word
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden cyber-grid-glow"
    >
      {/* Background Aurora Ambient Gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none animate-aurora" />
      <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none animate-aurora" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center z-10">
        
        {/* Left Column: Bold Typographic Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Cyber Header Tag */}
          <div className="inline-flex items-center gap-2 border border-cyber-cyan/30 bg-cyber-cyan/5 px-3 py-1.5 rounded-sm mb-6 select-none animate-pulse">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan shadow-neon-cyan" />
            <span className="font-mono text-xs text-cyber-cyan uppercase tracking-widest">System Connection: Established</span>
          </div>

          {/* Main Huge Typography Headline */}
          <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white mb-4">
            Hi, I'm <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-cyan via-white to-cyber-purple">
              Aftab Ali
            </span>
          </h1>

          {/* Interactive Dynamic Subtitle Typewriter */}
          <div className="font-mono text-lg md:text-xl text-gray-300 min-h-[40px] flex items-center mb-8">
            <span className="text-cyber-cyan mr-2">&gt;</span>
            <span>I am a </span>
            <span className="text-white font-semibold ml-2 border-r-2 border-cyber-cyan pr-1 animate-[blink_0.8s_step-end_infinite]">
              {currentText}
            </span>
          </div>

          {/* Bio Snippet */}
          <p className="text-gray-400 max-w-lg text-sm md:text-base leading-relaxed mb-10 font-sans">
            Motivated Software Engineering student at <span className="text-cyber-cyan font-semibold">Sukkur IBA University</span> with interests in Java development, Full Stack Development, Artificial Intelligence, Machine Learning, and problem solving. Passionate about building practical software solutions.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            
            {/* CTA 1: View Work (Glowing Button) */}
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="group flex items-center justify-center gap-2 bg-gradient-to-r from-cyber-cyan to-cyber-purple p-[1px] rounded-sm hover:shadow-neon-cyan transition-all duration-300 select-none"
            >
              <span className="w-full h-full bg-[#030303] text-white px-8 py-3.5 font-mono text-xs tracking-widest uppercase rounded-sm group-hover:bg-transparent transition-all duration-300 flex items-center gap-2">
                <Eye className="w-4 h-4 text-cyber-cyan group-hover:text-white transition-colors" /> View My Work
              </span>
            </a>

            {/* CTA 2: Download Resume */}
            <a
              href="/Aftab_Ali_Professional_CV.pdf"
              download
              className="flex items-center justify-center gap-2 border border-white/10 hover:border-cyber-purple/50 bg-white/5 hover:bg-cyber-purple/10 px-8 py-4 font-mono text-xs tracking-widest uppercase text-gray-300 hover:text-white transition-all duration-300 hover:shadow-neon-purple rounded-sm select-none"
            >
              <FileDown className="w-4 h-4 text-cyber-purple" /> Download CV
            </a>
          </div>

          {/* Stats Bar (Sleek Horizontal Panel) */}
          <div className="mt-16 grid grid-cols-3 gap-6 md:gap-12 border-t border-white/5 pt-8 w-full">
            <div>
              <div className="text-2xl md:text-3xl font-heading font-extrabold text-white">3.74</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Best GPA</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-heading font-extrabold text-white">4+</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Projects Built</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-heading font-extrabold text-white">2+</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Years Coding</div>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Photo with Cyber Frame */}
        <div className="lg:col-span-5 flex items-center justify-center relative w-full mt-8 lg:mt-0">
          
          {/* Ambient Glow Behind Photo */}
          <div className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-cyber-cyan/10 blur-[60px] pointer-events-none" />
          <div className="absolute inset-0 m-auto w-80 h-80 rounded-full bg-cyber-purple/10 blur-[90px] pointer-events-none" />

          {/* Profile Photo Container */}
          <div className="relative group">
            
            {/* Outer Animated Ring */}
            <div className="absolute -inset-4 rounded-full border border-cyber-cyan/20 animate-[spin_12s_linear_infinite] pointer-events-none" />
            <div className="absolute -inset-8 rounded-full border border-cyber-purple/10 animate-[spin_20s_linear_infinite_reverse] pointer-events-none" />
            
            {/* Gradient Border Frame */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-[3px] bg-gradient-to-br from-cyber-cyan via-cyber-purple to-cyber-cyan shadow-[0_0_40px_rgba(0,240,255,0.15),0_0_80px_rgba(123,47,247,0.1)] group-hover:shadow-[0_0_60px_rgba(0,240,255,0.25),0_0_100px_rgba(123,47,247,0.15)] transition-shadow duration-500">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a0f]">
                <img 
                  src="/profile-photo.jpg" 
                  alt="Aftab Ali - Software Engineer"
                  className="w-full h-full object-cover object-top rounded-full grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Floating Corner Accents */}
            <div className="absolute top-0 right-4 w-3 h-3 border-t-2 border-r-2 border-cyber-cyan/40 pointer-events-none" />
            <div className="absolute bottom-0 left-4 w-3 h-3 border-b-2 border-l-2 border-cyber-purple/40 pointer-events-none" />

            {/* Status Badge */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[9px] font-mono text-cyan-400/60 uppercase tracking-widest pointer-events-none select-none border border-cyan-400/10 px-3 py-1.5 backdrop-blur-sm rounded-full bg-black/40">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
              Available for Hire
            </div>
          </div>
        </div>
      </div>

      {/* Floating Animated Scroll Down Badge */}
      <a 
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-cyber-cyan transition-colors select-none font-mono text-[9px] tracking-[0.25em] uppercase pointer-events-auto"
      >
        Scroll Down
        <ArrowDown className="w-4 h-4 animate-bounce text-cyber-cyan" />
      </a>
      
      {/* Glitched blinking cursors styles */}
      <style>{`
        @keyframes blink {
          from, to { border-color: transparent }
          50% { border-color: #00f0ff }
        }
      `}</style>
    </section>
  );
}
