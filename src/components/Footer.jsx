import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030303] border-t border-white/5 py-12 overflow-hidden">
      
      {/* Top neon border glow */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-purple/50 to-transparent shadow-neon-purple" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Column: Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <a 
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-heading font-extrabold tracking-widest text-base text-white hover:text-cyber-cyan transition-colors"
          >
            &lt;NEXUS.DEV /&gt;
          </a>
          <span className="font-mono text-[9px] text-gray-600 tracking-wider">
            &copy; {new Date().getFullYear()} NEXUS CORE. ALL RIGHTS RESERVED.
          </span>
        </div>

        {/* Center: System Status */}
        <div className="hidden lg:flex items-center gap-4 text-[9px] font-mono text-gray-500 uppercase tracking-widest select-none">
          <span>HOST: LOCALHOST</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple shadow-neon-purple" />
          <span>PING: 14MS</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-neon-cyan" />
          <span>SYS_VER: 4.3.0</span>
        </div>

        {/* Right Column: Scroll back to top */}
        <div className="flex items-center gap-6">
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="p-3 bg-cyber-gray hover:bg-cyber-cyan/15 border border-white/10 hover:border-cyber-cyan/50 text-gray-400 hover:text-cyber-cyan rounded-full transition-all duration-300 hover:shadow-neon-cyan active:scale-95 select-none cursor-pointer flex items-center gap-1.5"
            title="Scroll Back to Top"
          >
            <span className="font-mono text-[9px] tracking-wider uppercase pl-1.5">Up</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
