"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  className: string;
  poster?: string;
};

export default function BackgroundVideo({
  src,
  className,
  poster,
}: Props) {

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {

    const video = videoRef.current;

    if (!video) return;

    let disposed = false;
    let pending = false;
    let lastTime = -1;
    let stalledChecks = 0;
    let visible = true;
    let lastRecovery = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;

    function canPlay() {
      return (
        !disposed &&
        !document.hidden &&
        !reducedMotion.matches &&
        visible
      );
    }

    function playVideo() {

      if (!video || !canPlay() || pending) return;

      if (!video.paused && !video.ended) return;

      video.muted = true;
      pending = true;

      video.play()
        .catch(() => {
          // Autoplay may be restricted by the browser.
        })
        .finally(() => {
          pending = false;
        });

    }

    function checkPlayback() {

      if (!video || !canPlay()) {
        stalledChecks = 0;
        lastTime = -1;
        return;
      }

      if (video.ended) {
        video.currentTime = 0;
        playVideo();
        return;
      }

      if (video.paused) {
        playVideo();
        return;
      }

      if (video.seeking) return;

      const currentTime = video.currentTime;

      if (
        lastTime >= 0 &&
        Math.abs(currentTime - lastTime) < 0.02
      ) {
        stalledChecks++;
      } else {
        stalledChecks = 0;
      }

      lastTime = currentTime;

      if (
        stalledChecks >= 4 &&
        Date.now() - lastRecovery > 15000
      ) {

        stalledChecks = 0;
        lastRecovery = Date.now();

        video.pause();

        if (
          video.readyState < 2 ||
          video.error
        ) {
          video.load();
        } else {
          try {
            video.currentTime = 0;
          } catch {}
        }

        playVideo();

      }

    }

    function handleVisibility() {

      stalledChecks = 0;
      lastTime = -1;

      if (!document.hidden) {
        playVideo();
      }

    }

    function handleMotionPreference() {

      if (reducedMotion.matches) {
        video?.pause();
      } else {
        playVideo();
      }

    }

    const observer = new IntersectionObserver(
      ([entry]) => {

        visible = entry.isIntersecting;

        if (visible) {
          playVideo();
        }

      },
      { threshold: 0 }
    );

    observer.observe(video);

    const timer = window.setInterval(
      checkPlayback,
      2500
    );

    video.addEventListener("canplay", playVideo);
    video.addEventListener("pause", playVideo);
    video.addEventListener("ended", playVideo);

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    document.addEventListener(
      "pointerdown",
      playVideo
    );

    window.addEventListener("pageshow", playVideo);

    reducedMotion.addEventListener(
      "change",
      handleMotionPreference
    );

    playVideo();

    return () => {

      disposed = true;

      window.clearInterval(timer);
      observer.disconnect();

      video.removeEventListener("canplay", playVideo);
      video.removeEventListener("pause", playVideo);
      video.removeEventListener("ended", playVideo);

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      document.removeEventListener(
        "pointerdown",
        playVideo
      );

      window.removeEventListener(
        "pageshow",
        playVideo
      );

      reducedMotion.removeEventListener(
        "change",
        handleMotionPreference
      );

    };

  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      src={src}
      poster={poster}
      preload="auto"
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      aria-hidden="true"
    />
  );
}
