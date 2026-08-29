import React from 'react';
import { Reveal } from './Reveal';
import { ArrowDown, Flame, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  arrowCycle?: number;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 md:px-12 pt-28 pb-12 pointer-events-none select-none z-10"
      aria-label="Hero Section"
    >
      {/* Top Ambient Badge / Tagline */}
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        <Reveal delay={0.2}>
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-[#c59b6d] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#c59b6d] font-semibold">
              SCROLL DRIVEN CINEMA
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.3} className="hidden sm:block">
          <div className="flex items-center gap-2 text-white/50 font-mono text-[11px] uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#c59b6d]" />
            <span>8S 4K MASTER SEQUENCE</span>
          </div>
        </Reveal>
      </div>

      {/* Middle Spacer to preserve warrior focal visual clarity */}
      <div className="flex-1 min-h-[30vh] max-h-[45vh]" />

      {/* Bottom 12-Column Editorial Grid */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-8 items-end">
        {/* Bottom-Left: Hero Title (Columns 1-7 on Desktop) */}
        <div className="md:col-span-4 lg:col-span-7 flex flex-col gap-4 pointer-events-auto">
          <Reveal delay={0.4}>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#c59b6d] font-bold">
                01 // OVERVIEW
              </span>
              <div className="h-[1px] w-12 bg-[#c59b6d]/40" />
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <h1 className="font-sans font-black text-6xl sm:text-7xl lg:text-8xl xl:text-9xl uppercase tracking-[-0.04em] leading-[0.85] text-white">
              FORGED
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c59b6d] via-[#dfb788] to-[#9e764a] bronze-glow">
                IN BATTLE
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.6}>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/60">
              LEGACY IS EARNED • THE BATTLE NEVER ENDS
            </p>
          </Reveal>
        </div>

        {/* Right Side: Cinematic Description & CTA (Columns 8-12 on Desktop) */}
        <div className="md:col-span-2 lg:col-span-5 flex flex-col gap-6 lg:pl-6 pointer-events-auto">
          <Reveal delay={0.6}>
            <div className="p-6 rounded-lg bg-black/40 border border-white/10 backdrop-blur-2xl">
              <p className="text-sm md:text-base leading-relaxed text-[#e8e8ed]/80 font-light">
                When the dust of annihilated legions settles across the frozen plains, only the undefeated remain.{' '}
                <strong className="font-medium text-[#c59b6d] font-sans">
                  His blade drank the souls of ancient tyrants
                </strong>
                , carving an immortal legend into the stone of history.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.7}>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#legacy"
                className="inline-flex items-center justify-center px-8 py-4 text-xs font-mono font-bold uppercase tracking-[0.25em] text-white bg-white/8 hover:bg-white hover:text-black rounded-sm border border-white/15 backdrop-blur-[80px] transition-all duration-400 shadow-[0_0_30px_rgba(0,0,0,0.8)] cursor-pointer group"
              >
                <span>ENTER THE STORY</span>
                <span className="ml-3 transform group-hover:translate-x-1.5 transition-transform duration-300 text-[#c59b6d] group-hover:text-black">
                  →
                </span>
              </a>

              <a
                href="#warriors"
                className="inline-flex items-center gap-2 px-4 py-4 text-xs font-mono uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-300"
              >
                <Flame className="w-3.5 h-3.5 text-[#c59b6d]" />
                <span>EXPLORE LORE</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll Down Hint */}
      <div className="w-full max-w-7xl mx-auto pt-8 flex items-center justify-between text-white/40 font-mono text-[10px] tracking-[0.3em] uppercase pointer-events-auto">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c59b6d]" />
          <span>SCROLL PROGRESS SYNCHRONIZED</span>
        </div>
        <a
          href="#legacy"
          className="flex items-center gap-2 text-white/50 hover:text-[#c59b6d] transition-colors duration-300 animate-bounce"
        >
          <span>SCROLL TO ADVANCE SCENE</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};
