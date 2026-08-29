import React from 'react';
interface VideoBackgroundProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  videoContainerRef: React.RefObject<HTMLDivElement | null>;
  isLoaded: boolean;
}
export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  videoRef,
  videoContainerRef,
  isLoaded,
}) => {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div
      ref={videoContainerRef}
      className="fixed inset-0 z-0 bg-black overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Responsive cinematic video: mobile receives a smaller, silent encode. */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover object-center transform scale-[1.01] will-change-transform"
        poster={`${baseUrl}warrior-mobile-poster.jpg`}
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
      >
        <source media="(max-width: 767px)" src={`${baseUrl}warrior-mobile.webm`} type="video/webm" />
        <source media="(max-width: 767px)" src={`${baseUrl}warrior-mobile.mp4`} type="video/mp4" />
        <source src={`${baseUrl}warrior.mp4`} type="video/mp4" />
      </video>
      {/* Cinematic Vignette & Atmospheric Overlays */}
      {/* 1. Subtle Top Header Vignette */}
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-[1]" />
      {/* 2. Soft Edge Radial Vignette (keeps the central mythological warrior clear) */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.45) 75%, rgba(0,0,0,0.85) 100%)'
        }}
      />
      {/* 3. Subtle Warm Bronze & Ember Ambient Wash */}
      <div
        className="absolute inset-0 z-[3] pointer-events-none mix-blend-color-dodge opacity-25"
        style={{
          background: 'radial-gradient(circle at 60% 40%, rgba(197, 155, 109, 0.15) 0%, transparent 60%)'
        }}
      />
      {/* 4. Bottom Deep Shadow Blend */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black via-black/50 to-transparent z-[4]" />
      {/* 5. Cinematic Film Grain */}
      <div className="absolute inset-0 z-[5] opacity-20 pointer-events-none cinematic-grain" />
      {/* Loading Skeleton Transition */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 bg-[#0a0a0c] flex flex-col items-center justify-center transition-opacity duration-1000">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-[#c59b6d]/20 border-t-[#c59b6d] animate-spin" />
            <div className="w-2 h-2 rounded-full bg-[#c59b6d] animate-ping" />
          </div>
          <span className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-[#c59b6d]/70">
            Forging Realm...
          </span>
        </div>
      )}
    </div>
  );
};
