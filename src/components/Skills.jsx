import React from 'react';

function Skills() {
  const skillCategories = [
    {
      title: "Core Programming",
      skills: [
        { name: "C++", level: "Advanced", icon: "💻" },
        { name: "Python", level: "Intermediate", icon: "🐍" },
        { name: "Embedded C", level: "Advanced", icon: "🔌" },
      ]
    },
    {
      title: "Web Development",
      skills: [
        { name: "React.js", level: "Intermediate", icon: "⚛️" },
        { name: "Node.js", level: "Intermediate", icon: "🟢" },
        { name: "MongoDB", level: "Intermediate", icon: "🍃" },
      ]
    },
    {
      title: "Hardware & Systems",
      skills: [
        { name: "Microcontrollers (ESP32/AVR)", level: "Advanced", icon: "🎛️" },
        { name: "IoT Protocols (MQTT/I2C/SPI)", level: "Advanced", icon: "📡" },
        { name: "Git & Version Control", level: "Advanced", icon: "🐙" },
      ]
    }
  ];

  return (
    <section id="skills" className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-[#0b0f19] to-[#0f1423]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="font-mono text-cyan-400 text-xs md:text-sm tracking-widest uppercase block mb-2">
            // 02. Expertise
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Skills & Technologies
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="glass p-6 rounded-2xl border border-dark-border shadow-md">
              <h3 className="text-xl font-bold text-white mb-6 font-sans border-b border-gray-800 pb-3 flex items-center justify-between">
                <span>{category.title}</span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx} 
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-900/40 border border-gray-800/40 hover:border-cyan-400/40 hover:bg-cyan-900/5 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl group-hover:scale-110 transition-transform duration-200">{skill.icon}</span>
                      <span className="font-semibold text-gray-200 group-hover:text-cyan-400 transition-colors duration-200">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-xs font-mono bg-cyan-950 text-cyan-400 border border-cyan-800/60 rounded px-2 py-0.5">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;