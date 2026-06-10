"use client";

import React, { useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const plans = [
  {
    id: "essential",
    tab: "The Essential Elegance",
    image: "/EssentialElegance.avif",
    imageAlt: "Cream cocker spaniel with a floral collar",
    price: "$80",
    title: "The Essential Elegance",
    features: [
      "Gentle bath pet-safe shampoo",
      "Nail trimming & filing",
      "Ear cleaning",
      "Paw pad moisturizing",
      "Fluff dry & brush-out",
      "Complimentary bowtie or floral collar",
    ],
    tabIcon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
        <circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    id: "spa",
    tab: "The Signature Spa Day",
    image: "/Signature Spa Day.avif",
    imageAlt: "Dog enjoying a signature spa grooming session",
    price: "$130",
    title: "The Signature Spa Day",
    features: [
      "Everything in Essential Elegance",
      "Deep conditioning treatment",
      "Teeth brushing",
      "Blueberry facial scrub",
      "Aromatherapy rinse",
      "Bandana & bow finish",
    ],
    tabIcon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    id: "royal",
    tab: "The Royal Retreat",
    image: "/TheTRoyalRetreat.avif",
    imageAlt: "Pampered dog receiving the royal grooming treatment",
    price: "$190",
    title: "The Royal Retreat",
    features: [
      "Everything in Signature Spa Day",
      "Full breed-specific styling",
      "Hot oil coat treatment",
      "Paw balm massage",
      "Premium spritz & cologne",
      "Luxury gift bag included",
    ],
    tabIcon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
        <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
        <line x1="5" y1="20" x2="19" y2="20" />
      </svg>
    ),
  },
];

// ─── Feature row ─────────────────────────────────────────────────────────────
const FeatureRow = ({ text }: { text: string }) => (
  <li className="flex items-center gap-2.5">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="#b0b8b2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
    <span className="text-[13px] text-[#4a5a4e] leading-snug">{text}</span>
  </li>
);

// ─── Component ────────────────────────────────────────────────────────────────
export const Services = () => {
  const [active, setActive] = useState(plans[0].id);
  const plan = plans.find((p) => p.id === active)!;

  return (
    <section aria-label="Grooming services" className="w-full py-12 sm:py-16 lg:py-20 font-dm">

      {/* ── Tab bar ── */}
      <div className="flex items-center justify-center rounded-xl border border-[#e2e7e3] bg-white overflow-hidden mb-8 sm:mb-10 w-fit mx-auto shadow-sm">
        {plans.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setActive(p.id)}
            className={`
              flex items-center gap-2 px-5 py-3 text-[13px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap
              ${i !== 0 ? "border-l border-[#e2e7e3]" : ""}
              ${active === p.id
                ? "bg-white text-[#1e2a21]"
                : "bg-transparent text-[#8a9a8c] hover:text-[#3a4a3b]"}
            `}
            aria-pressed={active === p.id}
          >
            {p.tabIcon}
            {p.tab}
          </button>
        ))}
      </div>

      {/* ── Content card ── */}
      <div className="flex flex-col md:flex-row items-stretch gap-0 rounded-2xl overflow-hidden border border-[#e2e7e3] shadow-sm bg-white max-w-[860px] mx-auto">

        {/* Left: image */}
        <div className="w-full md:w-[46%] flex-shrink-0 min-h-[260px] sm:min-h-[300px] md:min-h-0 bg-[#e8e6e0]">
          <img
            key={plan.id}
            src={plan.image}
            alt={plan.imageAlt}
            className="w-full h-full object-cover object-center"
            style={{ minHeight: "inherit" }}
          />
        </div>

        {/* Right: details */}
        <div className="flex-1 flex flex-col justify-center gap-4 px-8 py-8 sm:py-10">

          {/* Price */}
          <span className="text-[12px] font-medium text-[#8a9a8c] tracking-wide border border-[#e2e7e3] rounded-full px-2.5 py-0.5 w-fit">
            {plan.price}
          </span>

          {/* Title */}
          <h3 className="text-[1.6rem] sm:text-[1.8rem] font-light text-[#1e2a21] leading-tight tracking-tight">
            {plan.title}
          </h3>

          {/* Feature list */}
          <ul className="flex flex-col gap-2.5 mt-1">
            {plan.features.map((f) => (
              <FeatureRow key={f} text={f} />
            ))}
          </ul>

          {/* CTA */}
          <button className="mt-3 inline-flex items-center gap-2 self-start bg-[#3a4a3b] hover:bg-[#2d3b2e] active:scale-95 text-white text-[12px] font-medium px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="w-3.5 h-3.5" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
};
