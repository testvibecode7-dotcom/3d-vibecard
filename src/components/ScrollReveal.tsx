import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollRevealProps } from '@/types';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  text,
  className = '',
  baseRotation = 8,
  baseOpacity = 0,
  blurStrength = 12,
  stagger = 0.05,
  tag = 'h2',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Isolate GSAP context for proper cleanup in React 19
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('.scroll-reveal-word');
      if (!words || words.length === 0) return;

      gsap.fromTo(
        words,
        {
          opacity: baseOpacity,
          rotation: baseRotation,
          filter: `blur(${blurStrength}px)`,
          y: 30,
          transformOrigin: '0% 50% -50',
        },
        {
          opacity: 1,
          rotation: 0,
          filter: 'blur(0px)',
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: stagger,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [text, baseRotation, baseOpacity, blurStrength, stagger]);

  // Split text by lines and then by words to preserve line structures
  const lines = text.split('\n');
  const Tag = tag as React.ElementType;

  return (
    <Tag
      ref={containerRef}
      className={`will-change-transform ${className}`}
    >
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block overflow-hidden">
          {line.split(' ').map((word, wordIdx) => (
            <span
              key={`${lineIdx}-${wordIdx}`}
              className="scroll-reveal-word inline-block mr-[0.28em] will-change-[transform,opacity,filter]"
            >
              {word}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
};
