import React from 'react';

function Projects() {
  const projectsList = [
    {
      title: "Hospital Management System",
      description: "A comprehensive MERN stack platform featuring real-time appointments, doctor dashboard scheduling, medical histories, and prescription management.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
      icon: "🏥",
      github: "https://github.com/kunal-ai-dev/HMS.git",
    },
    {
      title: "Smart IoT Weather Station",
      description: "A low-power ESP32 weather node transmitting atmospheric telemetry (temp, humidity, barometric pressure) via MQTT to a central React dashboard.",
      tags: ["ESP32", "C++", "MQTT", "Node.js", "React"],
      icon: "🌤️",
      github: "https://github.com/kunal-ai-dev/kunal-ai-dev.git",
    },
    {
      title: "RTOS Heartbeat Monitor",
      description: "Real-time microcontroller firmware running FreeRTOS on STM32 to sample PPG sensor data, compute heart rates, and print outputs to a local OLED panel.",
      tags: ["STM32", "FreeRTOS", "Embedded C", "I2C"],
      icon: "🫀",
      github: "https://github.com/kunal-ai-dev/kunal-ai-dev.git",
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="font-mono text-cyan-400 text-xs md:text-sm tracking-widest uppercase block mb-2">
            // 03. Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projectsList.map((project, idx) => (
            <div 
              key={idx} 
              className="glass p-6 rounded-2xl border border-dark-border shadow-glow-hover flex flex-col justify-between h-full group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl bg-gray-900/60 p-3 rounded-xl border border-gray-800/40 group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </span>
                  <span className="text-xs font-mono text-cyan-400 tracking-wider font-semibold uppercase">
                    ECE & Dev
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-200">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="text-[11px] font-mono bg-gray-900/60 text-gray-400 border border-gray-800/50 rounded px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button 
                  onClick={() => window.open(project.github, '_blank')}
                  className="w-full bg-cyan-950/40 hover:bg-cyan-400 text-cyan-400 hover:text-black border border-cyan-800/60 hover:border-transparent py-2.5 rounded-xl text-sm font-semibold tracking-wide uppercase transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>View Project</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;