import React from 'react';
import { Shield, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    company: [
      { label: 'MANIFESTO', href: '#hero' },
      { label: 'THE CHRONICLES', href: '#legacy' },
      { label: 'DIRECTORS CUT', href: '#warriors' },
      { label: 'PRESS ARCHIVE', href: '#' },
    ],
    experience: [
      { label: '3D ARTIFACT VIEWER', href: '#warriors' },
      { label: 'ATMOSPHERIC AUDIO', href: '#hero' },
      { label: '4K FRAME SEQUENCE', href: '#legacy' },
      { label: 'WARRIOR CODEX', href: '#warriors' },
    ],
    connect: [
      { label: 'DISCORD SANCTUARY', href: '#' },
      { label: 'TWITTER / X', href: '#' },
      { label: 'INSTAGRAM CINEMA', href: '#' },
      { label: 'YOUTUBE THEATER', href: '#' },
    ],
  };

  return (
    <footer
      id="contact"
      className="relative w-full px-6 md:px-12 pt-8 pb-16 pointer-events-none select-none z-10"
      aria-label="Site Footer"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-16 pointer-events-auto">
        {/* 4-Column Minimal Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-12 border-t border-white/10">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-sm bg-[#c59b6d] flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-black" />
              </div>
              <span className="font-sans font-extrabold text-sm tracking-[0.25em] text-white">
                YOUR BRAND
              </span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              A high-budget interactive mythological sequence forged around an immortal warrior standing victorious on a frozen battlefield.
            </p>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c59b6d]">
              EST. MMXXVI • FORGED IN BATTLE
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-white font-bold">
              COMPANY
            </span>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.company.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-[0.15em] text-white/50 hover:text-[#c59b6d] transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Experience */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-white font-bold">
              EXPERIENCE
            </span>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.experience.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-[0.15em] text-white/50 hover:text-[#c59b6d] transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-white font-bold">
              CONNECT
            </span>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.connect.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-[0.15em] text-white/50 hover:text-[#c59b6d] transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
          <div>
            © 2026 YOUR BRAND. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-6">
            <span>LEGACY IS EARNED</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#c59b6d] hover:text-white transition-colors duration-300 cursor-pointer"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
