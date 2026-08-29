import React, { forwardRef, useState } from 'react';
import { Reveal } from './Reveal';
import { ScrollReveal } from './ScrollReveal';
import { Check, Shield, Sparkles } from 'lucide-react';

interface FooterCardProps {
  arrowCycle?: number;
}

export const FooterCard = forwardRef<HTMLDivElement, FooterCardProps>(
  ({ arrowCycle: _arrowCycle = 0 }, ref) => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (email.trim()) {
        setSubmitted(true);
      }
    };

    return (
      <section
        id="footer-card"
        ref={ref}
        className="relative w-full px-6 md:px-12 pt-20 pb-16 pointer-events-none select-none z-10"
        aria-label="Final Call to Action"
      >
        <div className="w-full max-w-7xl mx-auto pointer-events-auto">
          {/* Exact Glassmorphism Footer Card as requested */}
          <div
            className="relative rounded-3xl p-8 sm:p-14 lg:p-20 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
            style={{
              backgroundColor: 'rgba(26, 26, 26, 0.6)',
              backdropFilter: 'blur(80px)',
              WebkitBackdropFilter: 'blur(80px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {/* Ambient Lighting Accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#c59b6d]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#dfb788]/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

            <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto gap-8">
              {/* Badge */}
              <Reveal>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
                  <Shield className="w-3.5 h-3.5 text-[#c59b6d]" />
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#c59b6d] font-semibold">
                    THE BATTLE NEVER ENDS
                  </span>
                </div>
              </Reveal>

              {/* Exact Headline */}
              <ScrollReveal
                text={'READY TO\nENTER THE LEGACY?'}
                tag="h2"
                baseRotation={8}
                blurStrength={12}
                className="font-sans font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-[-0.03em] leading-[0.88] text-white"
              />

              <Reveal delay={0.2}>
                <p className="text-base sm:text-lg text-white/70 max-w-xl font-light leading-relaxed">
                  Join the exclusive Vanguard. Receive high-resolution archival relics, private access to future cinematic chapters, and mythological lore drops.
                </p>
              </Reveal>

              {/* Action Form */}
              <Reveal delay={0.3} className="w-full max-w-md mt-2">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      required
                      placeholder="ENTER WARRIOR DISPATCH EMAIL"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-5 py-4 bg-black/60 border border-white/15 focus:border-[#c59b6d] rounded-sm text-xs font-mono text-white placeholder:text-white/40 focus:outline-none transition-colors duration-300"
                    />
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center px-7 py-4 text-xs font-mono font-bold uppercase tracking-[0.2em] text-black bg-white hover:bg-[#c59b6d] hover:text-black rounded-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] cursor-pointer"
                    >
                      <span>BEGIN YOUR JOURNEY</span>
                      <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>
                    </button>
                  </form>
                ) : (
                  <div className="p-4 rounded-lg bg-[#c59b6d]/20 border border-[#c59b6d]/40 flex items-center justify-center gap-3 text-white font-mono text-xs tracking-wider">
                    <Check className="w-4 h-4 text-[#c59b6d]" />
                    <span>YOUR ENTRY INTO THE CODEX IS SEALED.</span>
                  </div>
                )}
              </Reveal>

              {/* Minimal Trust Indicator */}
              <Reveal delay={0.4}>
                <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 pt-4">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-[#c59b6d]" /> EXCLUSIVE ARCHIVES
                  </span>
                  <span>•</span>
                  <span>UNRATED CINEMATICS</span>
                  <span>•</span>
                  <span>SACRED RELICS</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

FooterCard.displayName = 'FooterCard';
