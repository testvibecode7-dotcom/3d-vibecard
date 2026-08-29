import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Reveal } from './Reveal';
import { ShieldAlert, Swords, Trophy, Sparkles } from 'lucide-react';

export const LegacySection: React.FC = () => {
  const pillars = [
    {
      index: '01 / CODEX',
      title: 'THE WARRIOR',
      subtitle: 'STRENGTH • COURAGE • DISCIPLINE',
      icon: Swords,
      description:
        'Bound by no mortal oath. Tested in relentless skirmishes across the primordial realms, he embodies unbroken discipline and the ultimate pinnacle of mythological martial supremacy.',
      detail: 'HARNESSED FURY',
    },
    {
      index: '02 / CHRONICLE',
      title: 'THE BATTLE',
      subtitle: 'FROZEN CHAOS • ABSOLUTE VICTORY',
      icon: ShieldAlert,
      description:
        'Time stands motionless amidst shattered halberds and cracked bronze plates. The battlefield freezes in eternal reverence as the smoke clears around the last standing conqueror.',
      detail: 'FROZEN IN TIME',
    },
    {
      index: '03 / IMMORTALITY',
      title: 'THE LEGACY',
      subtitle: 'SURVIVING POWER • MYTHIC RELIC',
      icon: Trophy,
      description:
        'Thrones crumble to ash and dynasties vanish into oblivion, but the sheer triumph of the relentless echoes across eons, forged forever into the tapestry of the universe.',
      detail: 'ETERNAL REVERENCE',
    },
  ];

  return (
    <section
      id="legacy"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 md:px-12 py-32 pointer-events-none select-none z-10"
      aria-label="Legacy Section"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-16">
        {/* Section Header with GSAP ScrollReveal */}
        <div className="flex flex-col gap-4 pointer-events-auto">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#c59b6d] font-bold">
                02 // PHILOSOPHY
              </span>
              <div className="h-[1px] w-12 bg-[#c59b6d]/40" />
            </div>
          </Reveal>

          {/* GSAP Word-by-Word ScrollTrigger Heading */}
          <ScrollReveal
            text={'EVERY LEGEND\nLEAVES A MARK.'}
            tag="h2"
            baseRotation={10}
            baseOpacity={0}
            blurStrength={14}
            stagger={0.06}
            className="font-sans font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-[-0.03em] leading-[0.9] text-white"
          />

          <Reveal delay={0.2}>
            <p className="max-w-2xl text-sm md:text-base text-white/60 font-light leading-relaxed">
              Witness the crucible where humanity ascends to legend. Each column represents an immutable tenet of the warrior's eternal conquest.
            </p>
          </Reveal>
        </div>

        {/* Three Minimal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={0.2 + i * 0.15} className="pointer-events-auto">
                <div className="group relative h-full p-8 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 hover:border-[#c59b6d]/40 backdrop-blur-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  {/* Top Ambient Glow on Hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#c59b6d]/0 group-hover:via-[#c59b6d] to-transparent transition-all duration-500" />

                  {/* Top Meta */}
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#c59b6d] font-semibold">
                        {pillar.index}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#c59b6d]/40 transition-colors duration-300">
                        <Icon className="w-4 h-4 text-white/70 group-hover:text-[#c59b6d] transition-colors duration-300" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="font-sans font-bold text-2xl lg:text-3xl uppercase tracking-tight text-white group-hover:text-[#dfb788] transition-colors duration-300">
                        {pillar.title}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c59b6d]/80 font-medium">
                        {pillar.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#e8e8ed]/70 font-light group-hover:text-[#e8e8ed]/90 transition-colors duration-300">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="pt-8 mt-6 border-t border-white/5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#c59b6d]/60" />
                      <span>{pillar.detail}</span>
                    </div>
                    <span className="text-[#c59b6d] opacity-0 group-hover:opacity-100 transform translate-x-[-8px] group-hover:translate-x-0 transition-all duration-300">
                      EXPLORE →
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
