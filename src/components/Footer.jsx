import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-dark-border bg-dark-bg py-8 px-6 md:px-12 text-center text-gray-500 text-sm font-mono tracking-wide">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          © {currentYear} Kunal Ranjan. All Rights Reserved.
        </div>
        <div className="text-[11px] text-gray-600">
          Designed & Built with ⚡ React & Tailwind CSS
        </div>
      </div>
    </footer>
  );
}

export default Footer;