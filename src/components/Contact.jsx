import React from 'react';

function Contact() {
  const contactLinks = [
    {
      label: "Email",
      value: "ranjankunal2209@gmail.com",
      url: "mailto:ranjankunal2209@gmail.com",
      icon: "📧",
      color: "hover:border-red-500/50 hover:bg-red-950/10 text-red-400"
    },
    {
      label: "Phone",
      value: "+91 6207014353",
      url: "tel:+916207014353",
      icon: "📞",
      color: "hover:border-emerald-500/50 hover:bg-emerald-950/10 text-emerald-400"
    },
    {
      label: "LinkedIn",
      value: "kunal-ranjan-63212730b",
      url: "https://www.linkedin.com/in/kunal-ranjan-63212730b",
      icon: "💼",
      color: "hover:border-blue-500/50 hover:bg-blue-950/10 text-blue-400"
    },
    {
      label: "GitHub",
      value: "kunal-ai-dev",
      url: "https://github.com/kunal-ai-dev",
      icon: "🐙",
      color: "hover:border-purple-500/50 hover:bg-purple-950/10 text-purple-400"
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-gradient-to-b from-[#0f1423] to-[#0b0f19]">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-12">
          <span className="font-mono text-cyan-400 text-xs md:text-sm tracking-widest uppercase block mb-2">
            // 04. Connectivity
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Get In Touch
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 mx-auto rounded-full"></div>
        </div>

        <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          I am currently open to internship opportunities, collaborations, and engineering discussions. Feel free to reach out via any of the channels below!
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactLinks.map((link, idx) => (
            <a 
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass p-6 rounded-2xl border border-dark-border flex flex-col items-center justify-center transition-all duration-300 shadow-sm hover:scale-105 hover:shadow-md ${link.color}`}
            >
              <span className="text-3xl mb-3">{link.icon}</span>
              <span className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-1">
                {link.label}
              </span>
              <span className="text-sm font-semibold text-gray-200 hover:text-cyan-400 transition-colors duration-200 break-all w-full text-center">
                {link.value}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;