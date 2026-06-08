import { useRef } from 'react';
import { 
  FaJava, FaPython, FaGitAlt, FaHtml5, FaCss3Alt, FaDatabase
} from 'react-icons/fa';
import { 
  SiJavascript, SiReact, SiMysql, SiScikitlearn
} from 'react-icons/si';
import { TbBrain } from 'react-icons/tb';
import use3DTilt from '../hooks/use3DTilt';

function SkillCard({ title, category, skills, glowColor }) {
  const cardRef = useRef(null);
  
  // Bind 3D tilt interaction to the skill card category
  use3DTilt(cardRef, { max: 6, scale: 1.01 });

  return (
    <div 
      ref={cardRef}
      className={`glass-card p-8 rounded-md border border-white/5 transition-all duration-300 relative group overflow-hidden ${
        glowColor === 'cyan' 
          ? 'hover:border-cyber-cyan/30 hover:shadow-neon-cyan' 
          : 'hover:border-cyber-purple/30 hover:shadow-neon-purple'
      }`}
    >
      {/* Decorative neon edge glow */}
      <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r ${
        glowColor === 'cyan' 
          ? 'from-cyber-cyan to-transparent' 
          : 'from-cyber-purple to-transparent'
      }`} />

      {/* Category Header */}
      <div className="mb-6">
        <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500">// {category}</span>
        <h3 className="font-heading font-extrabold text-xl text-white mt-1 uppercase tracking-tight">{title}</h3>
      </div>

      {/* Skill list */}
      <div className="flex flex-col gap-5">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div key={index} className="flex flex-col gap-1.5 group/item">
              <div className="flex items-center justify-between font-mono text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4.5 h-4.5 transition-colors duration-300 ${
                    glowColor === 'cyan' 
                      ? 'text-cyber-cyan group-hover/item:text-white' 
                      : 'text-cyber-purple-light group-hover/item:text-white'
                  }`} />
                  <span className="group-hover/item:text-white transition-colors duration-300">{skill.name}</span>
                </div>
                <span className="text-[10px] text-gray-500">{skill.level}%</span>
              </div>
              
              {/* Sleek Skill Progress Meter */}
              <div className="w-full h-1 bg-cyber-gray rounded-full overflow-hidden">
                <div 
                  style={{ width: `${skill.level}%` }}
                  className={`h-full rounded-full transition-all duration-1000 ease-out group-hover:scale-x-105 ${
                    glowColor === 'cyan' 
                      ? 'bg-gradient-to-r from-cyber-cyan to-cyan-400 shadow-neon-cyan' 
                      : 'bg-gradient-to-r from-cyber-purple to-purple-400 shadow-neon-purple'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  // Core programming skills from CV
  const programmingSkills = [
    { name: 'Python', level: 90, icon: FaPython },
    { name: 'Java', level: 85, icon: FaJava },
    { name: 'DSA (Data Structures)', level: 80, icon: FaDatabase },
    { name: 'JavaScript', level: 70, icon: SiJavascript },
    { name: 'HTML & CSS', level: 75, icon: FaHtml5 },
  ];

  // AI / ML & Full Stack from CV
  const aiSkills = [
    { name: 'AI / Machine Learning', level: 75, icon: TbBrain },
    { name: 'Scikit-Learn / ML Libs', level: 72, icon: SiScikitlearn },
    { name: 'Full Stack Development', level: 70, icon: SiReact },
    { name: 'MySQL / Databases', level: 75, icon: SiMysql },
  ];

  // Tools & other skills
  const toolsSkills = [
    { name: 'Git & GitHub', level: 80, icon: FaGitAlt },
    { name: 'CSS & Styling', level: 75, icon: FaCss3Alt },
    { name: 'Java OOP & Design', level: 85, icon: FaJava },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#030303]">
      {/* Background Neon Glows */}
      <div className="absolute left-1/4 top-1/4 w-[300px] h-[300px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-1/4 bottom-1/4 w-[300px] h-[300px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-center text-center">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-neon-cyan animate-ping" />
            <span className="font-mono text-xs text-cyber-cyan uppercase tracking-widest">// 02. Technologies</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            Capabilities Matrix
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-cyber-cyan to-transparent mt-3" />
        </div>

        {/* Skill Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <SkillCard 
            title="Core Languages" 
            category="01 / Programming" 
            skills={programmingSkills} 
            glowColor="cyan" 
          />
          
          <SkillCard 
            title="AI & Full Stack" 
            category="02 / Intelligence" 
            skills={aiSkills} 
            glowColor="purple" 
          />
          
          <SkillCard 
            title="Tools & Design" 
            category="03 / Engineering" 
            skills={toolsSkills} 
            glowColor="cyan" 
          />

        </div>

      </div>
    </section>
  );
}
