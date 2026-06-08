import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'timeline', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    // 1. Tracks Page Scrolling percentage and sets navbar transparency border triggers
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      
      setScrollProgress(progress);
      setScrolled(scrollTop > 20);
    };

    // 2. Set Active Nav Links on scroll via Intersection Observer
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px', // Trigger near center-top of viewport
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    navLinks.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled 
          ? 'glass-nav py-3 border-b border-cyber-purple/20 shadow-[0_4px_30px_rgba(3,3,3,0.8)]' 
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      {/* Scroll Progress Line */}
      <div 
        style={{ width: `${scrollProgress}%` }}
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyber-cyan to-cyber-purple transition-all duration-75 shadow-[0_0_10px_rgba(0,240,255,0.7)]"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-heading font-extrabold text-xl tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-cyber-cyan to-cyber-purple group"
        >
          <span className="text-white group-hover:text-cyber-cyan transition-colors duration-300">&lt;</span>
          NEXUS
          <span className="text-white group-hover:text-cyber-purple transition-colors duration-300">.DEV /&gt;</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`font-mono text-sm tracking-wider uppercase transition-all duration-300 relative py-1 ${
                activeSection === link.id
                  ? 'text-cyber-cyan shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
              {/* Underline for active items */}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-cyber-cyan shadow-neon-cyan" />
              )}
            </a>
          ))}

          {/* Glowing CTA Button */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="flex items-center gap-1 font-mono text-xs tracking-widest uppercase border border-cyber-cyan/50 px-4 py-2 rounded-sm text-cyber-cyan hover:bg-cyber-cyan/10 hover:shadow-neon-cyan transition-all duration-300 select-none"
          >
            Connect <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 hover:text-white focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Glass Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[52px] bg-[#030303]/95 backdrop-blur-xl z-30 flex flex-col justify-center px-8 border-t border-white/5 animate-[fadeIn_0.2s_ease-out]">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`font-heading font-bold text-3xl tracking-wide uppercase transition-all duration-300 ${
                  activeSection === link.id
                    ? 'text-cyber-cyan pl-2 border-l-2 border-cyber-cyan'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="mt-4 flex items-center justify-center gap-2 font-heading font-semibold text-lg tracking-wider border border-cyber-purple/50 py-3 rounded-md text-cyber-purple hover:bg-cyber-purple/10 hover:shadow-neon-purple transition-all duration-300"
            >
              Get In Touch <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
