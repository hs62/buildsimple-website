"use client";

import { useRef, useState } from "react";

const videoSrc = "/videos/buildsimple-demo.mp4";

export default function DemoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  async function playDemo() {
    const video = videoRef.current;
    if (!video) return;

    setStarted(true);
    video.focus({ preventScroll: true });
    try {
      await video.play();
    } catch {
      // Native controls remain available if the browser requires another tap.
    }
  }

  return (
    <div className="relative aspect-video rounded-2xl overflow-hidden bg-primary shadow-2xl border-2 border-primary-light">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full"
        src={videoSrc}
        poster="/videos/buildsimple-demo.jpg"
        aria-label="BuildSimple demo"
        controls={started}
        tabIndex={started ? 0 : -1}
        playsInline
        preload="none"
      >
        <track
          kind="captions"
          src="/videos/buildsimple-demo.vtt"
          srcLang="en"
          label="English"
        />
        <a href={videoSrc}>Watch the BuildSimple demo</a>
      </video>
      {!started && (
        <button
          type="button"
          onClick={playDemo}
          className="group absolute inset-0 w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent"
        >
          <span className="absolute left-[4%] top-[62%] inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-accent px-3 py-2 sm:px-5 sm:py-3 text-xs sm:text-base font-semibold text-primary-dark transition-colors group-hover:bg-accent-light">
            <svg
              aria-hidden="true"
              className="w-3 h-3 sm:w-4 sm:h-4"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M3 1.5v13L14 8z" />
            </svg>
            Play demo
          </span>
        </button>
      )}
      <noscript>
        <a className="absolute inset-0" href={videoSrc} aria-label="Play demo" />
      </noscript>
    </div>
  );
}
