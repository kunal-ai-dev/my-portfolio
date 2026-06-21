import React, { useState } from 'react';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-navbar px-6 py-4 md:px-12 flex justify-between items-center transition-all duration-300">
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-wider">
          KUNAL RANJAN
        </span>
        <span className="text-cyan-400 font-mono text-xs border border-cyan-400/30 rounded px-1.5 py-0.5 animate-pulse">
          ECE
        </span>
      </div>

      {/* Desktop navigation */}
      <ul className="hidden md:flex gap-8 items-center text-sm font-medium tracking-wide">
        <li>
          <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200">
            About
          </a>
        </li>
        <li>
          <a href="#skills" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200">
            Skills
          </a>
        </li>
        <li>
          <a href="#projects" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200">
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200">
            Contact
          </a>
        </li>
      </ul>

      {/* Desktop action button */}
      <div className="hidden md:block">
        <a 
          href="#contact" 
          className="border border-cyan-400/40 hover:border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition-all duration-300 shadow-glow-hover"
        >
          Let's Connect
        </a>
      </div>

      {/* Mobile menu toggle button */}
      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden text-gray-300 hover:text-cyan-400 focus:outline-none p-1"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        )}
      </button>

      {/* Mobile drop-down menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[68px] left-0 w-full glass-navbar border-t border-cyan-500/10 flex flex-col py-6 px-6 gap-5 text-sm font-semibold tracking-wide md:hidden animate-in slide-in-from-top-4 duration-200">
          <a 
            href="#about" 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 py-1"
          >
            About
          </a>
          <a 
            href="#skills" 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 py-1"
          >
            Skills
          </a>
          <a 
            href="#projects" 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 py-1"
          >
            Projects
          </a>
          <a 
            href="#contact" 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 py-1"
          >
            Contact
          </a>
          <a 
            href="#contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-center border border-cyan-400/40 hover:border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 py-2.5 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all duration-300"
          >
            Let's Connect
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;