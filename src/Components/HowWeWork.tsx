"use client";

import React, { useRef, useState } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────

const HowWeWorkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const PlayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6 translate-x-0.5"
    aria-hidden="true"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
    aria-hidden="true"
  >
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

// ─── Component ────────────────────────────────────────────────────────────────
export const HowWeWork = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      aria-label="How we work"
      className="w-full py-12 sm:py-16 lg:py-20 font-dm"
    >
      {/* ── Header: centered ── */}
      <div className="flex flex-col items-center text-center gap-4 mb-10 sm:mb-12">

        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 border border-[#d0d9d2] rounded-full px-3 py-[5px] text-[#536254]">
          <HowWeWorkIcon />
          <span className="text-[11px] font-medium tracking-wide leading-none">
            How We Work
          </span>
        </span>

        {/* Heading */}
        <h2 className="text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] font-light text-[#1e2a21] leading-[1.1] tracking-tight">
          See the{" "}
          <span className="italic font-light text-[#2b352e]">love</span>{" "}
          in action
        </h2>

        {/* Sub-copy */}
        <p className="text-[13px] sm:text-sm text-[#5c655e] leading-[1.8] max-w-[360px]">
          Watch our groomers work their magic! From gentle{" "}
          <span className="text-[#536254] font-medium">brushing</span> to
          precision{" "}
          <span className="text-[#536254] font-medium">cuts</span>, every moment
          is filled with care and expertise. Your pet&apos;s{" "}
          <span className="text-[#536254] font-medium">happiness</span> is our
          priority.
        </p>
      </div>

      {/* ── Video card ── */}
      <div className="relative w-full max-w-[720px] mx-auto rounded-2xl overflow-hidden bg-[#e8e8e4] shadow-sm">
        {/* Video element */}
        <video
          ref={videoRef}
          src="/video.mp4"
          className="w-full h-full object-cover"
          style={{ aspectRatio: "16/9" }}
          playsInline
          loop
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        {/* Play / Pause overlay button */}
        <button
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className={`
            absolute inset-0 flex items-center justify-center
            transition-opacity duration-300
            ${playing ? "opacity-0 hover:opacity-100" : "opacity-100"}
          `}
        >
          <span className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md text-[#2b352e] hover:scale-110 active:scale-95 transition-transform duration-200">
            {playing ? <PauseIcon /> : <PlayIcon />}
          </span>
        </button>
      </div>
    </section>
  );
};
