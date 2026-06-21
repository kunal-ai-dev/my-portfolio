import React from 'react';

function About() {
  return (
    <section id="about" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto bg-dark-bg">
      <div className="mb-12">
        <span className="font-mono text-cyan-400 text-xs md:text-sm tracking-widest uppercase block mb-2">
          // 01. Biography
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white">
          About Me
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-12 gap-12 items-start">
        {/* Left narrative column */}
        <div className="md:col-span-7 space-y-6 text-gray-300 text-base md:text-lg leading-relaxed">
          <p>
            I am a passionate <span className="text-white font-semibold">Electronics and Communication Engineering</span> student dedicated to exploring the intersection of digital hardware, electrical circuits, and high-performance software.
          </p>
          <p>
            My technical focus revolves around building smart systems—from custom-tailored <span className="text-cyan-300">Embedded Firmware</span> in C++ to interactive web applications and cloud integrations for IoT systems. I thrive on translating abstract ideas into tangible, working prototypes.
          </p>
          <p>
            When I'm not breadboarding circuits or writing code, I enjoy learning about system architectures, microcontrollers, and modern full-stack web technologies to expand my engineering toolset.
          </p>
        </div>

        {/* Right card focal areas */}
        <div className="md:col-span-5 grid grid-cols-1 gap-4">
          <div className="glass p-6 rounded-2xl shadow-glow-hover border border-dark-border">
            <div className="flex items-center gap-4 mb-3">
              <span className="text-2xl">🤖</span>
              <h3 className="font-bold text-lg text-white">Embedded Systems</h3>
            </div>
            <p className="text-sm text-gray-400">
              Developing optimized firmware for AVR, ARM Cortex, and ESP microcontrollers using C/C++.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl shadow-glow-hover border border-dark-border">
            <div className="flex items-center gap-4 mb-3">
              <span className="text-2xl">🌐</span>
              <h3 className="font-bold text-lg text-white">Web Development</h3>
            </div>
            <p className="text-sm text-gray-400">
              Creating responsive and responsive React frontends integrated with RESTful backends.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl shadow-glow-hover border border-dark-border">
            <div className="flex items-center gap-4 mb-3">
              <span className="text-2xl">⚡</span>
              <h3 className="font-bold text-lg text-white">IoT & Automation</h3>
            </div>
            <p className="text-sm text-gray-400">
              Interfacing physical sensors, actuators, and communication protocols (MQTT, SPI, I2C, BLE).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;