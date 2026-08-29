import React, { useState } from 'react';
import { motion, MotionValue, useTransform } from 'motion/react';
import { NavItem } from './NavItem';
import { Menu, X, Shield, Volume2, VolumeX } from 'lucide-react';

interface HeaderProps {
  scrollY: MotionValue<number>;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ scrollY, isMuted, onToggleMute }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Exact transform requirement: headerY = useTransform(scrollY, [0, 500, 800], [0, 0, -150])
  const headerY = useTransform(scrollY, [0, 500, 800], [0, 0, -150]);

  const navLinks = [
    { label: 'STORY', href: '#hero', index: '01' },
    { label: 'LEGACY', href: '#legacy', index: '02' },
    { label: 'WARRIORS', href: '#warriors', index: '03' },
    { label: 'EXPERIENCE', href: '#experience', index: '04' },
    { label: 'CONTACT', href: '#contact', index: '05' },
  ];

  return (
    <motion.header
      style={{ y: headerY }}
      className="fixed top-0 left-0 right-0 z-20 w-full px-6 md:px-12 py-5 transition-all duration-300 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="group flex items-center gap-3 text-white transition-opacity duration-300 hover:opacity-90"
        >
          <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#c59b6d] via-[#8c6b45] to-[#2a221a] flex items-center justify-center p-[1px] shadow-[0_0_15px_rgba(197,155,109,0.3)]">
            <div className="w-full h-full bg-[#0a0a0c] flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#c59b6d] group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-sm tracking-[0.25em] text-white">
              YOUR BRAND
            </span>
            <span className="font-mono text-[9px] tracking-[0.3em] text-[#c59b6d]/80 uppercase">
              Mythology & War
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#0a0a0c]/60 backdrop-blur-[60px] border border-white/10 px-4 py-1.5 rounded-full shadow-2xl">
          {navLinks.map((link) => (
            <NavItem
              key={link.label}
              label={link.label}
              href={link.href}
              index={link.index}
            />
          ))}
        </nav>

        {/* Action Button & Audio Toggle */}
        <div className="hidden sm:flex items-center gap-3">
          {onToggleMute && (
            <button
              onClick={onToggleMute}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-all duration-300"
              aria-label={isMuted ? 'Unmute cinematic ambient' : 'Mute cinematic ambient'}
              title={isMuted ? 'Play Ambient Sounds' : 'Mute Ambient Sounds'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-white/50" /> : <Volume2 className="w-3.5 h-3.5 text-[#c59b6d]" />}
            </button>
          )}

          <a
            href="#footer-card"
            className="group relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-mono uppercase tracking-[0.2em] font-semibold text-white bg-white/8 hover:bg-white hover:text-black rounded-sm border border-white/15 backdrop-blur-[80px] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] cursor-pointer"
          >
            <span>ENTER THE LEGACY</span>
            <span className="ml-2 text-[#c59b6d] group-hover:text-black transition-colors duration-300">→</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex sm:hidden items-center gap-2">
          {onToggleMute && (
            <button
              onClick={onToggleMute}
              className="p-2 rounded-full bg-white/5 text-white/70 border border-white/10"
              aria-label="Toggle Sound"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#c59b6d]" />}
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-sm bg-[#0a0a0c]/80 border border-white/15 text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#c59b6d]" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-4 mx-auto max-w-sm bg-[#0a0a0c]/95 border border-white/10 rounded-xl p-6 backdrop-blur-[80px] shadow-2xl flex flex-col gap-4 pointer-events-auto animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavItem
                key={link.label}
                label={link.label}
                href={link.href}
                index={link.index}
                onClick={() => setMobileMenuOpen(false)}
              />
            ))}
          </div>
          <div className="pt-4 border-t border-white/10">
            <a
              href="#footer-card"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center py-3 text-xs font-mono uppercase tracking-[0.2em] font-semibold text-black bg-white rounded-sm transition-all"
            >
              ENTER THE LEGACY →
            </a>
          </div>
        </div>
      )}
    </motion.header>
  );
};
