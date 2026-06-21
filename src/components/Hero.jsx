import React from 'react';

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-24 pb-16 overflow-hidden bg-dark-bg tech-grid">
      
      {/* Background glowing orbs */}
      <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none animate-signal"></div>
      <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left column: Text Content */}
        <div className="md:col-span-7 text-center md:text-left space-y-6 flex flex-col justify-center items-center md:items-start">
          <div>
            <span className="font-mono text-cyan-400 text-xs md:text-sm tracking-widest uppercase mb-3 block">
              // Welcome to my engineering portfolio
            </span>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent glow-text-cyan">
                Kunal Ranjan
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold text-gray-300 font-sans">
              Electronics & Communication Engineering Student
            </h2>
          </div>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto md:mx-0">
            I bridge the gap between hardware and software. Specializing in{" "}
            <span className="text-cyan-300 font-mono">Embedded Systems</span>,{" "}
            <span className="text-cyan-300 font-mono">IoT</span>,{" "}
            <span className="text-cyan-300 font-mono">C++</span>, and modern{" "}
            <span className="text-cyan-300 font-mono">Web Development</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full justify-center md:justify-start">
            <a
              href="#projects"
              className="w-full sm:w-auto text-center bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 shadow-glow hover:shadow-cyan-400/20 hover:scale-105"
            >
              Explore Projects
            </a>
            
            <a
              href="/resume.pdf"
              download="Kunal_Ranjan_Resume.pdf"
              className="w-full sm:w-auto text-center border border-gray-700 hover:border-cyan-400 bg-gray-900/40 hover:bg-cyan-900/10 text-gray-300 hover:text-cyan-400 px-8 py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right column: Profile Image Container */}
        <div className="md:col-span-5 flex justify-center items-center">
          <div className="relative group">
            {/* Outer glowing frame */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            
            {/* Image wrapper */}
            <div className="relative bg-dark-bg rounded-3xl overflow-hidden border border-cyan-500/20 p-2 shadow-2xl">
              <img 
                src="/profile.jpg" 
                alt="Kunal Ranjan" 
                className="w-[260px] md:w-[310px] h-[310px] md:h-[370px] object-cover rounded-2xl transition-all duration-500 group-hover:scale-[1.02]" 
              />
              
              {/* Tech absolute label overlay */}
              <div className="absolute bottom-4 right-4 bg-dark-bg/85 backdrop-blur-md border border-cyan-500/30 rounded-xl px-3 py-1.5 text-[10px] font-mono text-cyan-400">
                SYS_READY // OK
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Decorative technical line */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase">Scroll Down</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-cyan-400 to-transparent animate-bounce"></div>
      </div>
    </section>
  );
}

export default Hero;