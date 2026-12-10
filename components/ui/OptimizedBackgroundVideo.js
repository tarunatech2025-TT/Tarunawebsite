'use client';

import { useEffect, useRef, useState } from 'react';

function shouldSkipBackgroundVideo() {
  if (typeof window === 'undefined') return false;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const saveData = Boolean(navigator.connection?.saveData);
  return Boolean(reducedMotion || saveData);
}

/**
 * Optimized decorative background video:
 * - Respects prefers-reduced-motion and Save-Data
 * - Uses preload="metadata" and smooth fade-in on first frame
 * - Pauses automatically when scrolled out of the viewport via IntersectionObserver
 */
export default function OptimizedBackgroundVideo({ src, poster, className = '' }) {
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);
  const skipVideo = shouldSkipBackgroundVideo();

  useEffect(() => {
    setReady(false);
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || skipVideo) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src, skipVideo]);

  if (!src) return null;

  if (skipVideo) {
    return poster ? (
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className={`${className} pointer-events-none`}
      />
    ) : null;
  }

  return (
    <video
      key={src}
      ref={videoRef}
      src={src}
      poster={poster || undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
      onLoadedData={() => setReady(true)}
      onCanPlay={() => setReady(true)}
      className={`${className} transition-opacity duration-500 pointer-events-none ${
        ready ? '' : 'opacity-0'
      }`}
    />
  );
}
