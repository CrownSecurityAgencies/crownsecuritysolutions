'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import styles from './HeroSection.module.scss';

interface HeroBackgroundVideoProps {
  src: string;
}

// Homepage hero video (no still image underneath).
// - Starts loading straight away and plays muted (browsers only allow muted autoplay).
// - The sound button turns sound on from wherever the video is; it does not restart it.
// - If the hero scrolls out of view, sound is muted again.
// - If the phone blocks autoplay (e.g. iPhone Low Power Mode), the button becomes "Play video".
// - Reduced-motion visitors get the video paused until they press play.
export default function HeroBackgroundVideo({ src }: HeroBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      setBlocked(true);
    } else {
      // The video may already be playing before this script loads, so check rather than wait for the event.
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setBlocked(true));
    }

    // Mute again when the hero is scrolled out of view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !video.muted) {
          video.muted = true;
          setSoundOn(false);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted || video.paused) {
      video.muted = false;
      video.play().catch(() => {});
      setBlocked(false);
      setSoundOn(true);
      trackEvent('hero_video_sound_on');
    } else {
      video.muted = true;
      setSoundOn(false);
    }
  };

  const label = blocked && !playing ? 'Play video' : soundOn ? 'Sound on' : 'Tap for sound';

  return (
    <>
      <video
        ref={videoRef}
        className={`${styles.media} ${styles.bgVideo}`}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-label="Crown Security Agencies services video"
        disablePictureInPicture
        onPlaying={() => {
          setPlaying(true);
          setBlocked(false);
        }}
        onPause={() => setPlaying(false)}
      />
      {(playing || blocked) && (
        <button
          type="button"
          className={styles.soundToggle}
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Mute video' : 'Play video with sound'}
        >
          {soundOn ? (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
            </svg>
          )}
          <span>{label}</span>
        </button>
      )}
    </>
  );
}
