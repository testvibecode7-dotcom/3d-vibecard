import React, { useRef, useState } from 'react';

type Rotation = {
  x: number;
  y: number;
};

interface TouchTiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const TouchTiltCard: React.FC<TouchTiltCardProps> = ({ children, className = '' }) => {
  const [rotation, setRotation] = useState<Rotation>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const pointerStart = useRef<{ x: number; y: number; rotation: Rotation } | null>(null);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('a, button, input, model-viewer')) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
      rotation,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current) return;

    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;
    setRotation({
      x: clamp(pointerStart.current.rotation.x - deltaY * 0.18, -16, 16),
      y: clamp(pointerStart.current.rotation.y + deltaX * 0.22, -24, 24),
    });
  };

  const finishPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current && event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    pointerStart.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const amount = event.shiftKey ? 10 : 5;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      setRotation((current) => ({
        ...current,
        y: clamp(current.y + (event.key === 'ArrowRight' ? amount : -amount), -24, 24),
      }));
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      setRotation((current) => ({
        ...current,
        x: clamp(current.x + (event.key === 'ArrowDown' ? amount : -amount), -16, 16),
      }));
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setRotation({ x: 0, y: 0 });
    }
  };

  return (
    <div
      className={`relative h-full touch-pan-y outline-none ${className}`}
      style={{
        transform: `perspective(1200px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transformStyle: 'preserve-3d',
        transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.23, 1, 0.32, 1)',
        willChange: 'transform',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      onKeyDown={handleKeyDown}
      onDoubleClick={() => setRotation({ x: 0, y: 0 })}
      tabIndex={0}
      aria-label="Interactive relic card. Drag horizontally or vertically to rotate it. Use arrow keys when focused."
    >
      {children}
      <div className="pointer-events-none absolute right-5 top-5 z-30 rounded-full border border-[#c59b6d]/35 bg-black/45 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#dfb788] backdrop-blur-md">
        {isDragging ? 'ROTATING RELIC' : 'DRAG TO ROTATE'}
      </div>
    </div>
  );
};
