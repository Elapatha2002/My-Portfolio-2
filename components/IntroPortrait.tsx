'use client';

import { useEffect, useRef, useState } from 'react';

const introVideo = '/pasindu-intro.webm';

export default function IntroPortrait({ ready }: { ready: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasAutoplayedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (
      !video ||
      !ready ||
      hasAutoplayedRef.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let active = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.35 || hasAutoplayedRef.current) return;
        hasAutoplayedRef.current = true;
        observer.disconnect();
        video.play().catch(async (error: DOMException) => {
          if (!active || error.name !== 'NotAllowedError') return;
          video.muted = true;
          setMuted(true);
          // Some browsers require a tap even for silent playback.
          await video.play().catch(() => {});
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [ready]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function updateTilt(clientX: number, clientY: number) {
    const stage = stageRef.current;
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = stage.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      stage.style.setProperty('--intro-tilt-x', `${(-ny * 3.5).toFixed(2)}deg`);
      stage.style.setProperty('--intro-tilt-y', `${(nx * 5).toFixed(2)}deg`);
      stage.style.setProperty('--intro-shadow-x', `${(-nx * 10).toFixed(1)}px`);
    });
  }

  function resetTilt() {
    const stage = stageRef.current;
    if (!stage) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    stage.style.setProperty('--intro-tilt-x', '0deg');
    stage.style.setProperty('--intro-tilt-y', '0deg');
    stage.style.setProperty('--intro-shadow-x', '0px');
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    if (video.ended) video.currentTime = 0;
    void video.play().catch(() => setPlaying(false));
  }

  return (
    <figure
      aria-label="Pasindu Elapatha’s introduction"
      className="mx-auto w-full max-w-[min(20rem,40vh)] md:max-w-[min(27rem,44vh)] lg:max-w-[min(30rem,47vh)]"
    >
      {failed ? (
        <a className="text-cyan underline" href={introVideo} download>Download my introduction</a>
      ) : (
        <>
          <div
            ref={stageRef}
            onPointerMove={(e) => updateTilt(e.clientX, e.clientY)}
            onPointerLeave={resetTilt}
            className="intro-stage relative isolate"
          >
            <span aria-hidden="true" className="intro-floor-plane" />
            <span aria-hidden="true" className="intro-floor-ring" />
            <span aria-hidden="true" className="intro-cast-shadow" />
            <span aria-hidden="true" className="intro-ground-shadow" />
            <video
              ref={videoRef}
              src={introVideo}
              width={720}
              height={1280}
              controls={false}
              loop={false}
              playsInline
              disablePictureInPicture
              preload="auto"
              aria-label="Pasindu Elapatha introducing himself"
              onPlaying={() => { setPlaying(true); setEnded(false); }}
              onPause={() => setPlaying(false)}
              onEnded={() => { setPlaying(false); setEnded(true); }}
              onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
              onError={() => setFailed(true)}
              className="intro-cutout"
            />
          </div>
          <div className="mt-3 flex justify-center gap-4 text-xs font-mono text-light-slate/80">
            <button type="button" onClick={togglePlayback} className="py-1.5 hover:text-cyan transition-colors">
              {playing ? 'Pause' : ended ? 'Replay' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => { if (videoRef.current) videoRef.current.muted = !videoRef.current.muted; }}
              className="py-1.5 hover:text-cyan transition-colors"
            >
              {muted ? 'Unmute' : 'Mute'}
            </button>
          </div>
        </>
      )}
    </figure>
  );
}
