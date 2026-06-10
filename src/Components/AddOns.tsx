import React from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const addOns = [
  {
    id: "blueberry-facial",
    name: "Blueberry Facial",
    price: "$5",
    description:
      "A gentle cleanser designed to brighten, soothe, and refresh your pet's face, getting rid of tear stains.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className="w-5 h-5" aria-hidden="true">
        <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    id: "pawdicure-plus",
    name: "Pawdicure Plus",
    price: "$5",
    description:
      "A complete paw treatment with a nail trim, gentle filing, and a soothing paw massage — the ultimate comfort.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className="w-5 h-5" aria-hidden="true">
        <path d="M18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
        <path d="M6 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
        <path d="M12 22c-3.5 0-6-2-6-5 0-1.5 1-3 2.5-3.5.8-.3 2-.5 3.5-.5s2.7.2 3.5.5C17 14 18 15.5 18 17c0 3-2.5 5-6 5z" />
      </svg>
    ),
  },
  {
    id: "teeth-brushing",
    name: "Teeth Brushing",
    price: "$5",
    description:
      "Freshen up your pet's breath and maintain oral health with a thorough minty clean and gentle brushing.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className="w-5 h-5" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: "de-shedding",
    name: "De-Shedding",
    price: "$5",
    description:
      "Minimise mess & reduce excessive shedding with a deep brush-out and specialized de-shedding tools.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className="w-5 h-5" aria-hidden="true">
        <path d="M3 6h18M3 12h18M3 18h18" />
        <path d="M8 3v3M12 3v3M16 3v3" />
      </svg>
    ),
  },
  {
    id: "fur-conditioning",
    name: "Fur Conditioning",
    price: "$5",
    description:
      "Hydrate, soften, and restore shine to your pet's coat with a nourishing deep conditioning treatment.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className="w-5 h-5" aria-hidden="true">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
  },
  {
    id: "ear-cleaning",
    name: "Ear Cleaning",
    price: "$5",
    description:
      "Gently and thoroughly remove dirt and ear build-up to keep your pet's ears clean, fresh, and infection-free.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className="w-5 h-5" aria-hidden="true">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
        <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
];

// ─── Add-on card ─────────────────────────────────────────────────────────────
const AddOnCard = ({
  name,
  price,
  description,
  icon,
}: {
  name: string;
  price: string;
  description: string;
  icon: React.ReactNode;
}) => (
  <div className="flex flex-col gap-3 p-1">
    {/* Icon */}
    <span className="text-[#536254]">{icon}</span>

    {/* Name + price badge */}
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[13.5px] font-semibold text-[#1e2a21] leading-tight">
        {name}
      </span>
      <span className="text-[10px] font-medium text-[#536254] border border-[#c8d4ca] rounded-full px-2 py-0.5 leading-none">
        {price}
      </span>
    </div>

    {/* Description */}
    <p className="text-[12px] text-[#6b7a6e] leading-[1.7] max-w-[200px]">
      {description}
    </p>
  </div>
);

// ─── Component ────────────────────────────────────────────────────────────────
export const AddOns = () => (
  <section
    aria-label="Add-on grooming services"
    className="w-full py-12 sm:py-16 lg:py-20 font-dm"
  >
    {/* ── Centered header ── */}
    <div className="flex flex-col items-center text-center gap-4 mb-12 sm:mb-14">

      {/* Badge */}
      <span className="inline-flex items-center gap-1.5 border border-[#d0d9d2] rounded-full px-3 py-[5px] text-[#536254]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          className="w-3 h-3" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        <span className="text-[11px] font-medium tracking-wide leading-none">
          À La Carte Services
        </span>
      </span>

      {/* Heading */}
      <h2 className="text-[2.4rem] sm:text-[3rem] lg:text-[3.2rem] font-light text-[#1e2a21] leading-[1.1] tracking-tight max-w-[420px]">
        Customize your <br className="hidden sm:block" />
        pet&apos;s perfect day
      </h2>

      {/* Sub-copy */}
      <p className="text-[13px] text-[#5c655e] leading-[1.8] max-w-[400px]">
        Need something specific? Mix and choose from our à-la-carte services
        to create a grooming experience tailored just for your pet.
      </p>
    </div>

    {/* ── 3 × 2 grid ── */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 max-w-[760px] mx-auto mb-12">
      {addOns.map((item) => (
        <AddOnCard key={item.id} {...item} />
      ))}
    </div>

    {/* ── CTA ── */}
    <div className="flex justify-center">
      <button className="inline-flex items-center gap-2 bg-[#3a4a3b] hover:bg-[#2d3b2e] active:scale-95 text-white text-[13px] font-medium px-5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer shadow-sm">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className="w-3.5 h-3.5" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        Book Appointment
      </button>
    </div>
  </section>
);
