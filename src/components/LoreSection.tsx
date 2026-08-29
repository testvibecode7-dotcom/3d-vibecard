import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { ScrollReveal } from './ScrollReveal';
import { Shield, Eye, Compass, Crosshair } from 'lucide-react';
import { ArtifactModelViewer } from './ArtifactModelViewer';
import { TouchTiltCard } from './TouchTiltCard';

export const LoreSection: React.FC = () => {
  const [activeRelic, setActiveRelic] = useState(0);

  const relics = [
    {
      id: 'aegis',
      name: 'AEGIS OF THE DEFEATED',
      category: 'PRIMARY DEFENSE',
      metal: 'CELESTIAL BRONZE',
      lore: 'Tempered in dragonfire and cooled in glacial blood. The shield bore thousand impacts without a single fracture.',
      stats: { resonance: '99.4%', density: 'Mythic III', weight: '42.8 KG' },
    },
    {
      id: 'blade',
      name: 'FATE-CLEAVER GREATSWORD',
      category: 'OFFENSIVE ARTIFACT',
      metal: 'OBSIDIAN CORE & GOLD RUNES',
      lore: 'Inscribed with the true names of ancient demigods. It cuts through both flesh and the fabric of mortal fate.',
      stats: { resonance: '100.0%', density: 'Primordial', weight: '28.5 KG' },
    },
    {
      id: 'helm',
      name: 'HELM OF VISIONS',
      category: 'SACRED REGALIA',
      metal: 'METEORIC IRON',
      lore: 'Grants sight beyond the physical veil, allowing the warrior to foresee every strike before the adversary draws breath.',
      stats: { resonance: '94.8%', density: 'Transcendent', weight: '14.2 KG' },
    },
  ];

  return (
    <section
      id="warriors"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 md:px-12 py-32 pointer-events-none select-none z-10"
      aria-label="Warriors and Relics Lore Section"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pointer-events-auto">
          <div className="flex flex-col gap-4">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#c59b6d] font-bold">
                  03 // ARTIFACTS & RELICS
                </span>
                <div className="h-[1px] w-12 bg-[#c59b6d]/40" />
              </div>
            </Reveal>

            <ScrollReveal
              text={'ARMAMENT OF\nTHE IMMORTAL.'}
              tag="h2"
              baseRotation={8}
              blurStrength={12}
              className="font-sans font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white leading-[0.92]"
            />
          </div>

          <Reveal delay={0.3} className="max-w-md">
            <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
              Every piece of armor tells the chronicle of a vanquished god. Inspect the sacred equipment recovered from the frozen battlefield.
            </p>
          </Reveal>
        </div>

        {/* Interactive Relic Inspector Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Relic Selection Tabs (Columns 1-4) */}
          <div className="lg:col-span-4 flex flex-col gap-3 pointer-events-auto">
            {relics.map((relic, idx) => (
              <Reveal key={relic.id} delay={0.2 + idx * 0.1}>
                <button
                  onClick={() => setActiveRelic(idx)}
                  className={`w-full text-left p-5 rounded-lg border transition-all duration-400 flex flex-col gap-2 ${
                    activeRelic === idx
                      ? 'bg-white/10 border-[#c59b6d] shadow-[0_0_25px_rgba(197,155,109,0.25)]'
                      : 'bg-black/30 border-white/10 hover:border-white/20 hover:bg-black/50'
                  } backdrop-blur-xl cursor-pointer`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-[#c59b6d] font-semibold">
                      0{idx + 1} // {relic.category}
                    </span>
                    {activeRelic === idx && (
                      <span className="w-2 h-2 rounded-full bg-[#c59b6d] animate-ping" />
                    )}
                  </div>
                  <span className="font-sans font-bold text-base uppercase text-white tracking-wide">
                    {relic.name}
                  </span>
                  <span className="font-mono text-[11px] text-white/50">
                    {relic.metal}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          {/* Relic Detail Showcase (Columns 5-12) */}
          <div className="lg:col-span-8 pointer-events-auto">
            <Reveal delay={0.3}>
              <TouchTiltCard>
                <div className="relative h-full p-6 sm:p-8 md:p-10 rounded-xl bg-black/50 border border-white/15 backdrop-blur-2xl flex flex-col justify-between overflow-hidden shadow-2xl">
                {/* Atmospheric Background Watermark */}
                <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none text-white select-none">
                  <Shield className="w-80 h-80 stroke-[0.5]" />
                </div>

                <div className="relative z-10 flex flex-col gap-6">
                  <ArtifactModelViewer />

                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-sm bg-[#c59b6d]/15 border border-[#c59b6d]/30 flex items-center justify-center">
                        <Crosshair className="w-5 h-5 text-[#c59b6d]" />
                      </div>
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-[#c59b6d]">
                          AUTHENTICATED RELIC ARCHIVE
                        </span>
                        <h3 className="font-sans font-extrabold text-2xl md:text-3xl uppercase text-white tracking-tight">
                          {relics[activeRelic].name}
                        </h3>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
                      <Eye className="w-3 h-3 text-[#c59b6d]" />
                      <span>FOCAL ANALYSIS</span>
                    </div>
                  </div>

                  {/* Lore Description */}
                  <p className="text-base md:text-lg leading-relaxed text-[#e8e8ed]/85 font-light">
                    "{relics[activeRelic].lore}"
                  </p>

                  {/* Stat Grid */}
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="p-4 rounded-lg bg-black/40 border border-white/5 flex flex-col gap-1">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
                        AETHER RESONANCE
                      </span>
                      <span className="font-mono font-bold text-lg text-[#c59b6d]">
                        {relics[activeRelic].stats.resonance}
                      </span>
                    </div>
                    <div className="p-4 rounded-lg bg-black/40 border border-white/5 flex flex-col gap-1">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
                        TIER GRADE
                      </span>
                      <span className="font-mono font-bold text-lg text-white">
                        {relics[activeRelic].stats.density}
                      </span>
                    </div>
                    <div className="p-4 rounded-lg bg-black/40 border border-white/5 flex flex-col gap-1">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
                        FORGED MASS
                      </span>
                      <span className="font-mono font-bold text-lg text-[#dfb788]">
                        {relics[activeRelic].stats.weight}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Callout */}
                <div className="relative z-10 pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                  <div className="flex items-center gap-2 text-white/60">
                    <Compass className="w-4 h-4 text-[#c59b6d]" />
                    <span>ORIGIN: FROZEN CALDERA VALE</span>
                  </div>
                  <a
                    href="#footer-card"
                    className="text-[#c59b6d] hover:text-white transition-colors duration-300 flex items-center gap-1 uppercase tracking-widest font-semibold"
                  >
                    <span>ENTER 3D VIEWER</span>
                    <span>→</span>
                  </a>
                </div>
                </div>
              </TouchTiltCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
