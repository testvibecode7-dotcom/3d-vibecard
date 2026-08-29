import React, { useState } from 'react';
import { NavItemProps } from '@/types';

export const NavItem: React.FC<NavItemProps> = ({ label, href, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [cycle, setCycle] = useState(0);

  const handleMouseEnter = () => {
    setIsHovered(true);
    setCycle((prev) => prev + 1);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
    if (onClick) onClick();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative inline-flex items-center gap-2 py-1 px-3 text-xs uppercase tracking-[0.2em] font-mono text-[#e8e8ed]/70 hover:text-white transition-colors duration-300 pointer-events-auto overflow-hidden cursor-pointer"
    >
      {/* Index Tag */}
      <span className="text-[10px] text-[#c59b6d]/60 group-hover:text-[#c59b6d] transition-colors duration-300 font-mono">
        {index}
      </span>

      {/* Vertical Text Fly Animation Container */}
      <div className="relative h-4 overflow-hidden flex flex-col justify-center">
        {/* Top / Out Text */}
        <span
          className={`block transform transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isHovered ? '-translate-y-[150%] opacity-0' : 'translate-y-0 opacity-100'
          }`}
          style={{ transitionDelay: `${cycle * 10}ms` }}
        >
          {label}
        </span>

        {/* Bottom / In Text */}
        <span
          className={`absolute top-0 left-0 block text-[#c59b6d] font-medium transform transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-[150%] opacity-0'
          }`}
        >
          {label}
        </span>
      </div>

      {/* Bottom subtle accent line on hover */}
      <span
        className={`absolute bottom-0 left-3 right-3 h-[1px] bg-gradient-to-r from-transparent via-[#c59b6d] to-transparent transform transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isHovered ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
        }`}
      />
    </a>
  );
};
