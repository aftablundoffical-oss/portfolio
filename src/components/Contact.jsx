import { useState } from 'react';
import { Send, Mail, MapPin, Phone, Github, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('SENDING');
    
    // Simulate API connection
    setTimeout(() => {
      setStatus('SUCCESS');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#030303]">
      {/* Background radial glow */}
      <div className="absolute left-0 top-1/2 w-80 h-80 rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-neon-cyan animate-ping" />
            <span className="font-mono text-xs text-cyber-cyan uppercase tracking-widest">// 05. Contact</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            Get In Touch
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-cyber-cyan to-transparent mt-3" />
        </div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 md:p-8 rounded-md border border-white/5 shadow-lg relative">
              <div className="absolute top-[1px] left-[1px] w-2 h-2 bg-cyber-cyan" />
              
              <h3 className="font-heading font-bold text-xl text-white mb-6 uppercase tracking-tight">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* Name Input */}
                <div className="flex flex-col gap-2 relative group">
                  <label className="font-mono text-[10px] text-gray-500 uppercase tracking-widest group-focus-within:text-cyber-cyan transition-colors">
                    Name // Identifier
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name..."
                    className="w-full bg-[#07070c] border border-white/10 focus:border-cyber-cyan focus:shadow-neon-cyan rounded-sm px-4 py-3.5 font-sans text-sm text-white focus:outline-none transition-all duration-300 placeholder:text-gray-600"
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-2 relative group">
                  <label className="font-mono text-[10px] text-gray-500 uppercase tracking-widest group-focus-within:text-cyber-cyan transition-colors">
                    Email // Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email..."
                    className="w-full bg-[#07070c] border border-white/10 focus:border-cyber-cyan focus:shadow-neon-cyan rounded-sm px-4 py-3.5 font-sans text-sm text-white focus:outline-none transition-all duration-300 placeholder:text-gray-600"
                  />
                </div>

                {/* Message Input */}
                <div className="flex flex-col gap-2 relative group">
                  <label className="font-mono text-[10px] text-gray-500 uppercase tracking-widest group-focus-within:text-cyber-cyan transition-colors">
                    Message // Payload
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    placeholder="Write your message..."
                    className="w-full bg-[#07070c] border border-white/10 focus:border-cyber-cyan focus:shadow-neon-cyan rounded-sm px-4 py-3.5 font-sans text-sm text-white focus:outline-none transition-all duration-300 resize-none placeholder:text-gray-600"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'SENDING'}
                  className="w-full bg-gradient-to-r from-cyber-cyan to-cyber-purple p-[1px] rounded-sm hover:shadow-neon-cyan transition-all duration-300 active:scale-[0.99] select-none cursor-pointer"
                >
                  <span className="w-full h-full bg-[#030303] hover:bg-transparent font-mono text-xs font-bold tracking-widest uppercase text-white py-4 rounded-sm transition-all duration-300 flex items-center justify-center gap-2">
                    {status === 'SENDING' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : status === 'SUCCESS' ? (
                      '✓ Message Sent Successfully!'
                    ) : (
                      <>
                        Send Message <Send className="w-3.5 h-3.5 text-cyber-cyan group-hover:text-white" />
                      </>
                    )}
                  </span>
                </button>

              </form>
            </div>
          </div>

          {/* Right Column: Contact info details & Social cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Quick Contact Details Panel */}
            <div className="glass-card p-6 rounded-md border border-white/5 flex flex-col gap-6 bg-cyber-card/60">
              <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight border-b border-white/5 pb-3">
                Contact Details
              </h4>

              <div className="flex flex-col gap-4 font-sans text-sm">
                
                {/* Mail address */}
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded bg-cyber-cyan/5 border border-cyber-cyan/15 flex items-center justify-center text-cyber-cyan shadow-neon-cyan group-hover:scale-105 transition-all">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Email</span>
                    <a href="mailto:aftablundoffical@gmail.com" className="text-white hover:text-cyber-cyan transition-colors mt-0.5 text-xs">
                      aftablundoffical@gmail.com
                    </a>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded bg-cyber-purple/5 border border-cyber-purple/15 flex items-center justify-center text-cyber-purple-light shadow-neon-purple group-hover:scale-105 transition-all">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Phone</span>
                    <a href="tel:+923103354755" className="text-white hover:text-cyber-purple-light transition-colors mt-0.5">
                      +92 310 3354755
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded bg-cyber-cyan/5 border border-cyber-cyan/15 flex items-center justify-center text-cyber-cyan shadow-neon-cyan group-hover:scale-105 transition-all">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Location</span>
                    <span className="text-white mt-0.5">Sukkur, Sindh, Pakistan</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Grid Connections Panel */}
            <div className="glass-card p-6 rounded-md border border-white/5 bg-cyber-card/60 flex-grow flex flex-col justify-between">
              <div>
                <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight border-b border-white/5 pb-3 mb-6">
                  Social Links
                </h4>
                
                <div className="grid grid-cols-2 gap-3">
                  
                  {/* GitHub link */}
                  <a
                    href="https://github.com/aftablundoffical-oss"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-4 bg-cyber-gray hover:bg-cyber-cyan/10 border border-white/5 hover:border-cyber-cyan/30 rounded-sm text-gray-400 hover:text-cyber-cyan transition-all duration-300 hover:-translate-y-1 hover:shadow-neon-cyan group"
                  >
                    <Github className="w-5 h-5 mb-2" />
                    <span className="font-mono text-[9px] uppercase tracking-wider">GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity mt-1.5" />
                  </a>

                  {/* LinkedIn link */}
                  <a
                    href="https://linkedin.com/in/aftab-ahmed-0690543a2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-4 bg-cyber-gray hover:bg-cyber-purple/10 border border-white/5 hover:border-cyber-purple/30 rounded-sm text-gray-400 hover:text-cyber-purple-light transition-all duration-300 hover:-translate-y-1 hover:shadow-neon-purple group"
                  >
                    <Linkedin className="w-5 h-5 mb-2" />
                    <span className="font-mono text-[9px] uppercase tracking-wider">LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-cyber-purple-light opacity-0 group-hover:opacity-100 transition-opacity mt-1.5" />
                  </a>

                </div>
              </div>

              {/* Download CV button */}
              <a
                href="/Aftab_Ali_Professional_CV.pdf"
                download
                className="mt-6 flex items-center justify-center gap-2 font-mono text-xs tracking-widest uppercase border border-cyber-cyan/30 py-3 rounded-sm text-cyber-cyan hover:bg-cyber-cyan/10 hover:shadow-neon-cyan transition-all duration-300"
              >
                ↓ Download My CV
              </a>

              {/* Status footer decal */}
              <div className="font-mono text-[9px] text-gray-600 tracking-wider flex items-center gap-2 mt-4">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                OPEN_TO_OPPORTUNITIES_&_INTERNSHIPS
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
