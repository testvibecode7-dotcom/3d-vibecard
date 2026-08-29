import { useEffect, useRef, useState, useCallback } from 'react';

interface UseVideoScrollSyncProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  targetRef?: React.RefObject<HTMLElement | null>;
}

export function useVideoScrollSync({ videoRef, targetRef }: UseVideoScrollSyncProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  const targetTimeRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const isSeekingRef = useRef(false);

  // Update target time and attempt seek
  const applySeek = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.duration || isNaN(video.duration) || isSeekingRef.current) {
      return;
    }

    const current = video.currentTime;
    const target = targetTimeRef.current;
    
    // Only seek if the difference is meaningful (prevents jitter)
    if (Math.abs(current - target) > 0.02) {
      try {
        isSeekingRef.current = true;
        video.currentTime = target;
      } catch (err) {
        isSeekingRef.current = false;
      }
    }
  }, [videoRef]);

  // Main scroll calculation
  const handleScroll = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const scrollY = window.scrollY || window.pageYOffset;
    let maxScroll = 1;

    if (targetRef && targetRef.current) {
      // Progress = 1 when the target element (footer) top reaches 20% from top of viewport (0.2 * innerHeight)
      const targetTop = targetRef.current.offsetTop;
      const threshold = window.innerHeight * 0.2;
      maxScroll = Math.max(targetTop - threshold, 1);
    } else {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      maxScroll = Math.max(docHeight, 1);
    }

    const currentProgress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    setProgress(currentProgress);

    const videoDur = video.duration || duration || 8.0;
    targetTimeRef.current = currentProgress * videoDur;

    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }

    rafIdRef.current = requestAnimationFrame(() => {
      applySeek();
    });
  }, [videoRef, targetRef, duration, applySeek]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      if (video.duration && !isNaN(video.duration)) {
        setDuration(video.duration);
        setIsLoaded(true);
        video.pause();
        // Initial sync
        handleScroll();
      }
    };

    const handleSeeking = () => {
      isSeekingRef.current = true;
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      // If scroll changed while seeking, immediately catch up to target
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.02) {
        rafIdRef.current = requestAnimationFrame(() => {
          applySeek();
        });
      }
    };

    // If metadata already loaded
    if (video.readyState >= 1 && video.duration) {
      handleLoadedMetadata();
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleLoadedMetadata);
    video.addEventListener('seeking', handleSeeking);
    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleLoadedMetadata);
      video.removeEventListener('seeking', handleSeeking);
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [videoRef, handleScroll, applySeek]);

  return {
    isLoaded,
    progress,
    duration,
  };
}
