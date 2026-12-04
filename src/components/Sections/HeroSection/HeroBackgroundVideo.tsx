'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HeroSection.module.scss';

interface HeroBackgroundVideoProps {
  src: string;
  /** Only play on screens at least this wide; phones keep the hero image. */
  minWidth?: number;
}

// Silent looping background video that sits on top of the hero image.
// The image shows straight away; the video only starts downloading once the page has
// finished loading, then fades in when it is actually playing. If the screen is small,
// the visitor prefers reduced motion, is saving data, or the video fails, the image stays.
export default function HeroBackgroundVideo({ src, minWidth = 768 }: HeroBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const wideEnough = window.matchMedia(`(min-width: ${minWidth}px)`).matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!wideEnough || reducedMotion || saveData) return;

    const start = () => setEnabled(true);
    if (document.readyState === 'complete') {
      const id = window.setTimeout(start, 300);
      return () => window.clearTimeout(id);
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, [minWidth]);

  useEffect(() => {
    const video = videoRef.current;
    if (!enabled || !video) return;
    video.muted = true; // required for autoplay in every browser
    video.play().catch(() => {
      /* autoplay blocked: keep showing the image */
    });
  }, [enabled]);

  if (!enabled) return null;

  return (
    <video
      ref={videoRef}
      className={`${styles.media} ${styles.bgVideo} ${playing ? styles.bgVideoVisible : ''}`}
      src={src}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      onPlaying={() => setPlaying(true)}
    />
  );
}
