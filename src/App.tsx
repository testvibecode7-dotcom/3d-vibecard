import React, { useRef, useState, useEffect } from 'react';
import { useScroll } from 'motion/react';
import { VideoBackground } from './components/VideoBackground';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegacySection } from './components/LegacySection';
import { LoreSection } from './components/LoreSection';
import { FooterCard } from './components/FooterCard';
import { Footer } from './components/Footer';
import { useVideoScrollSync } from './hooks/useVideoScrollSync';

export const App: React.FC = () => {
  // Required States & Refs
  const [arrowCycle, setArrowCycle] = useState(0);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioNodesRef = useRef<{ masterGain?: GainNode; osc1?: OscillatorNode; osc2?: OscillatorNode; filter?: BiquadFilterNode } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const screen3Ref = useRef<HTMLDivElement | null>(null); // target ref for when footer reaches 20% from top of viewport

  // Motion Scroll hook
  const { scrollY } = useScroll();

  // Synchronize video currentTime with page scroll using seeking guard
  const { isLoaded, progress } = useVideoScrollSync({
    videoRef,
    targetRef: screen3Ref,
  });

  // Cycle counter timer for arrowCycle
  useEffect(() => {
    const interval = setInterval(() => {
      setArrowCycle((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Web Audio Cinematic Drone Generator (No external MP3 needed, pure ambient drone)
  const toggleAudio = () => {
    if (isAudioMuted) {
      // Start ambient audio
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioContextClass();
          audioCtxRef.current = ctx;

          // Ambient low wind & cinematic resonance
          const masterGain = ctx.createGain();
          masterGain.gain.setValueAtTime(0.01, ctx.currentTime);
          masterGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 2);
          masterGain.connect(ctx.destination);

          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(160, ctx.currentTime);
          filter.connect(masterGain);

          const osc1 = ctx.createOscillator();
          osc1.type = 'sine';
          osc1.frequency.setValueAtTime(55, ctx.currentTime); // A1 note
          osc1.connect(filter);
          osc1.start();

          const osc2 = ctx.createOscillator();
          osc2.type = 'triangle';
          osc2.frequency.setValueAtTime(82.4, ctx.currentTime); // E2 note
          osc2.connect(filter);
          osc2.start();

          audioNodesRef.current = { masterGain, osc1, osc2, filter };
        } else if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
          if (audioNodesRef.current?.masterGain) {
            audioNodesRef.current.masterGain.gain.exponentialRampToValueAtTime(0.12, audioCtxRef.current.currentTime + 1);
          }
        }
        setIsAudioMuted(false);
      } catch (err) {
        console.error('Audio initialization error:', err);
      }
    } else {
      // Mute ambient audio
      if (audioCtxRef.current && audioNodesRef.current?.masterGain) {
        audioNodesRef.current.masterGain.gain.setValueAtTime(
          audioNodesRef.current.masterGain.gain.value,
          audioCtxRef.current.currentTime
        );
        audioNodesRef.current.masterGain.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.5
        );
      }
      setIsAudioMuted(true);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-[#e8e8ed] font-sans selection:bg-[#c59b6d]/30 selection:text-white">
      {/* 1. Fixed Video Background (z-0) */}
      <VideoBackground
        videoRef={videoRef}
        videoContainerRef={videoContainerRef}
        isLoaded={isLoaded}
      />

      {/* 2. Fixed Header (z-20) */}
      <Header
        scrollY={scrollY}
        isMuted={isAudioMuted}
        onToggleMute={toggleAudio}
      />

      {/* Progress Line Indicator on side */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-2 pointer-events-none select-none">
        <span className="font-mono text-[9px] text-[#c59b6d] tracking-widest -rotate-90 origin-center mb-6">
          {Math.round(progress * 100)}%
        </span>
        <div className="w-[2px] h-28 bg-white/10 rounded-full overflow-hidden">
          <div
            className="w-full bg-[#c59b6d] rounded-full transition-all duration-150"
            style={{ height: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* 3. Scrollable Content Layer (z-10) */}
      <main className="relative z-10 w-full flex flex-col pointer-events-none">
        {/* Section 1: Hero */}
        <HeroSection arrowCycle={arrowCycle} />

        {/* Section 2: Legacy */}
        <LegacySection />

        {/* Section 3: Warriors & Relics Lore */}
        <LoreSection />

        {/* Section 4: Final CTA Glassmorphism Card (screen3Ref for scroll sync target) */}
        <FooterCard ref={screen3Ref} arrowCycle={arrowCycle} />

        {/* Section 5: 4-Column Footer */}
        <Footer />
      </main>
    </div>
  );
};

export default App;
