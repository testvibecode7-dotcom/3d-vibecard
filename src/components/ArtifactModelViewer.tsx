import React, { useState } from 'react';
import { Box, LoaderCircle, Rotate3d } from 'lucide-react';

const ModelViewer = 'model-viewer' as unknown as React.ElementType;

export const ArtifactModelViewer: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#c59b6d]/25 bg-[radial-gradient(circle_at_50%_35%,rgba(197,155,109,0.18),transparent_52%),linear-gradient(145deg,rgba(255,255,255,0.08),rgba(0,0,0,0.65))] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 font-mono text-[9px] uppercase tracking-[0.22em] text-[#dfb788]/80">
        <span className="flex items-center gap-2"><Box className="h-3.5 w-3.5" /> Relic scan // 3D</span>
        <span>{isLoaded ? 'Archive linked' : hasError ? 'Archive unavailable' : 'Loading archive'}</span>
      </div>

      {!isLoaded && !hasError && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/65 backdrop-blur-md">
            <LoaderCircle className="h-3.5 w-3.5 animate-spin text-[#c59b6d]" />
            Forging bronze relic
          </div>
        </div>
      )}

      {hasError ? (
        <div className="flex min-h-[310px] flex-col items-center justify-center gap-3 px-6 text-center text-white/60">
          <Box className="h-8 w-8 text-[#c59b6d]" />
          <p className="max-w-xs font-mono text-[10px] uppercase tracking-[0.16em]">3D archive is temporarily unavailable. The relic record remains accessible below.</p>
        </div>
      ) : (
        <ModelViewer
          className="artifact-model-viewer block h-[310px] w-full sm:h-[370px]"
          src="./bronze-warrior-helmet.glb"
          alt="Interactive 3D view of the custom bronze warrior helmet relic"
          camera-controls=""
          touch-action="pan-y"
          auto-rotate=""
          rotation-per-second="12deg"
          interaction-prompt="auto"
          shadow-intensity="1.4"
          exposure="1.05"
          environment-image="neutral"
          camera-orbit="0deg 76deg 2.6m"
          field-of-view="30deg"
          loading="eager"
          reveal="auto"
          ar=""
          ar-modes="webxr scene-viewer quick-look"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
        />
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/10 bg-black/35 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55 backdrop-blur-md">
        <span className="flex items-center gap-2"><Rotate3d className="h-3.5 w-3.5 text-[#c59b6d]" /> Drag to inspect</span>
        <span>Pinch to zoom</span>
      </div>
    </div>
  );
};
