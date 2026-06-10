import React from "react";

// ─── Gallery images (duplicated for seamless infinite scroll) ─────────────────
const images = [
  { src: "/image1.avif", alt: "Happy groomed dog 1" },
  { src: "/image2.avif", alt: "Happy groomed dog 2" },
  { src: "/image3.avif", alt: "Happy groomed dog 3" },
  { src: "/image4.avif", alt: "Happy groomed dog 4" },
  { src: "/image5.avif", alt: "Happy groomed dog 5" },
];

// Duplicate 4× so the marquee strip is always full across any screen width
const marqueeImages = [...images, ...images, ...images, ...images];

// ─── Component ────────────────────────────────────────────────────────────────
export const Gallery = () => (
  <section
    aria-label="Gallery – smiles, styles and happy tails"
    className="w-full py-12 sm:py-16 lg:py-20 font-dm overflow-hidden"
  >
    {/* ── Centered header ── */}
    <div className="flex flex-col items-center text-center gap-4 mb-10 sm:mb-12 px-4">

      {/* Badge */}
      <span className="inline-flex items-center gap-1.5 border border-[#d0d9d2] rounded-full px-3 py-[5px] text-[#536254]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3 h-3"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
        <span className="text-[11px] font-medium tracking-wide leading-none">
          Our Gallery
        </span>
      </span>

      {/* Heading */}
      <h2 className="text-[2.4rem] sm:text-[3rem] lg:text-[3.2rem] font-light text-[#1e2a21] leading-[1.1] tracking-tight">
        Smiles, styles,
        <br />
        and{" "}
        <span className="italic text-[#536254]">happy tails</span>
      </h2>

      {/* Sub-copy */}
      <p className="text-[13px] text-[#5c655e] leading-[1.8] max-w-[380px]">
        Every pet that walks through our doors leaves looking and feeling
        their absolute best. Here&apos;s a glimpse at some of our favourite
        transformations, smiling, shining, and ready to show off.
      </p>
    </div>

    {/* ── Infinite marquee strip ── */}
    {/*
      The strip is wider than the viewport (overflow:hidden on parent).
      We slide it left by 50% (= one full set of images) then reset.
      No JS needed — pure CSS animation.
    */}
    <div
      className="flex items-center gap-3 will-change-transform"
      style={{
        animation: "marquee 28s linear infinite",
        width: "max-content",
      }}
    >
      {marqueeImages.map((img, i) => (
        <div
          key={i}
          className="flex-shrink-0 w-[160px] sm:w-[180px] aspect-square rounded-2xl overflow-hidden bg-[#ede9e2] shadow-sm"
        >
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-full object-cover object-center"
            loading="lazy"
            draggable={false}
          />
        </div>
      ))}
    </div>

    {/* ── Keyframe injected via a style tag ── */}
    <style>{`
      @keyframes marquee {
        0%   { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `}</style>
  </section>
);
