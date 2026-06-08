import { useState, useRef } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import use3DTilt from '../hooks/use3DTilt';

function ProjectCard({ project }) {
  const cardRef = useRef(null);
  
  // Bind 3D tilt to individual project cards
  use3DTilt(cardRef, { max: 8, scale: 1.01, speed: 300 });

  return (
    <div 
      ref={cardRef}
      className="glass-card rounded-md overflow-hidden border border-white/5 hover:border-cyber-cyan/30 transition-all duration-300 hover:shadow-neon-cyan flex flex-col group h-full"
    >
      {/* 1. High-fidelity CSS Mockup Top Graphic */}
      <div className={`h-48 relative overflow-hidden flex items-center justify-center border-b border-white/5 select-none bg-gradient-to-br ${project.mockupGrad}`}>
        
        {/* Cyber digital grid lines */}
        <div className="absolute inset-0 cyber-grid opacity-30" />
        
        {/* Aurora colored radial backdrop */}
        <div className="absolute w-24 h-24 rounded-full bg-white/10 blur-xl animate-aurora" />

        {/* Abstract Cyber Graphic Element */}
        <div className="relative z-10 w-full px-6 flex flex-col items-center">
          <div className="border border-white/20 bg-black/60 backdrop-blur-md px-4 py-3 rounded-md shadow-lg flex flex-col gap-2 w-full max-w-[200px] border-t-white/10">
            <div className="flex items-center gap-1.5 border-b border-white/10 pb-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-neon-cyan" />
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              <span className="w-2 h-2 rounded-full bg-yellow-400" />
            </div>
            {/* Visual tech lines */}
            <div className="w-full h-2.5 bg-white/5 rounded-sm overflow-hidden relative">
              <div className="absolute top-0 left-0 w-2/3 h-full bg-cyber-cyan shadow-neon-cyan" />
            </div>
            <div className="w-4/5 h-1.5 bg-white/5 rounded-sm" />
            <div className="w-3/5 h-1.5 bg-white/5 rounded-sm" />
          </div>
        </div>

        {/* Custom interactive overlay on hover */}
        <div className="absolute inset-0 bg-[#030303]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
          <a 
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-cyber-gray hover:bg-cyber-purple border border-white/10 hover:border-cyber-purple/50 rounded-full text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-neon-purple"
            title="View Code on GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          {project.live && (
            <a 
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-cyber-gray hover:bg-cyber-cyan border border-white/10 hover:border-cyber-cyan/50 rounded-full text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-neon-cyan"
              title="View Live Demo"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>

      {/* 2. Text Details */}
      <div className="p-6 flex flex-col flex-grow bg-cyber-card/60">
        
        {/* Category Label */}
        <span className="font-mono text-[9px] text-cyber-cyan uppercase tracking-widest mb-1.5">
          {project.category}
        </span>

        {/* Project Title */}
        <h3 className="font-heading font-extrabold text-lg text-white mb-2 uppercase tracking-tight group-hover:text-cyber-cyan transition-colors">
          {project.title}
        </h3>

        {/* Brief Description */}
        <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 border-t border-white/5 pt-4 mt-auto">
          {project.tags.map((tag, i) => (
            <span 
              key={i} 
              className="font-mono text-[9px] bg-cyber-gray text-gray-400 px-2.5 py-1 rounded-sm uppercase border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('ALL');

  const categories = ['ALL', 'JAVA', 'SYSTEM', 'WEB'];

  // Aftab Ali's real projects from CV
  const projectsData = [
    {
      title: 'Library Management System',
      category: 'JAVA',
      description: 'A fully-featured Java-based library management software for managing books, borrowers, and transactions. Implements OOP principles with a clean user interface for library staff operations.',
      tags: ['Java', 'OOP', 'File I/O', 'Data Structures'],
      github: 'https://github.com/aftablundoffical-oss',
      live: null,
      mockupGrad: 'from-cyber-cyan/20 to-cyber-purple/20',
    },
    {
      title: 'Dictionary Using Java JSON',
      category: 'JAVA',
      description: 'An offline English dictionary application built in Java, leveraging JSON file parsing for fast word lookup. Supports word definitions, search history, and a clean command-line interface.',
      tags: ['Java', 'JSON', 'File Parsing', 'CLI'],
      github: 'https://github.com/aftablundoffical-oss',
      live: null,
      mockupGrad: 'from-cyber-purple/25 to-pink-500/20',
    },
    {
      title: 'ATM System',
      category: 'SYSTEM',
      description: 'A banking transaction simulation system mimicking real-world ATM operations. Includes secure PIN verification, balance inquiry, deposits, withdrawals, and transaction history tracking.',
      tags: ['Java', 'OOP', 'Simulation', 'Security'],
      github: 'https://github.com/aftablundoffical-oss',
      live: null,
      mockupGrad: 'from-blue-600/20 to-cyber-cyan/20',
    },
    {
      title: 'School Management System',
      category: 'SYSTEM',
      description: 'A comprehensive student and staff management software handling enrollment, grade tracking, attendance management, and reporting. Designed with a modular architecture for easy extensibility.',
      tags: ['Java', 'Database', 'OOP', 'Management'],
      github: 'https://github.com/aftablundoffical-oss',
      live: null,
      mockupGrad: 'from-cyber-purple/20 to-indigo-700/20',
    },
  ];

  const filteredProjects = filter === 'ALL' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#05050a] border-b border-white/5">
      {/* Background glow */}
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-neon-cyan animate-ping" />
              <span className="font-mono text-xs text-cyber-cyan uppercase tracking-widest">// 03. Portfolio</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
              My Projects
            </h2>
            <div className="w-20 h-[2px] bg-gradient-to-r from-cyber-cyan to-transparent mt-3" />
          </div>

          {/* Filtering Tabs */}
          <div className="flex items-center flex-wrap gap-2 border border-white/5 bg-black/40 p-1.5 rounded-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-mono text-[10px] tracking-wider uppercase px-4 py-2 rounded-sm transition-all duration-300 cursor-pointer ${
                  filter === cat
                    ? 'bg-cyber-cyan text-black shadow-neon-cyan font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
