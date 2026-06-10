import React from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const reviews = [
  {
    id: 1,
    quote:
      "Max has been going to Groomify Salon for years, and they always make him feel special. He comes home smelling amazing and looking like a superstar. We wouldn't go anywhere else!",
    name: "Laura, Max's Owner",
    avatar: "/image1.avif",
  },
  {
    id: 2,
    quote:
      "Groomify Salon is amazing! Buddy came out wagging his tail like never before. So much love and patience — thank you!",
    name: "Megan, Buddy's Owner",
    avatar: "/image2.avif",
  },
  {
    id: 3,
    quote:
      "Mila's first grooming was perfect. The team was so sweet, and he came out looking adorable. I highly recommend Groomify Salon!",
    name: "Sophia, Mila's Owner",
    avatar: "/image3.avif",
  },
  {
    id: 4,
    quote:
      "Snowball looked like a fluffy cloud of perfection after her grooming. The salon transformed her royally. I'm so happy I found Groomify Salon!",
    name: "Daniel, Snowball's Owner",
    avatar: "/image4.avif",
  },
  {
    id: 5,
    quote:
      "Daisy has arthritis, and the groomers at Groomify Salon are so gentle with her. They even take breaks to let her rest. I'm so grateful for their care.",
    name: "Chris, Daisy's Owner",
    avatar: "/image1.avif",
  },
  {
    id: 6,
    quote:
      "Whiskers is usually a nightmare at the groomer, but Groomify Salon worked miracles. He came out looking handsome and wasn't stressed at all. Thank you for making my grumpy boy so happy.",
    name: "Ethan, Whiskers' Owner",
    avatar: "/image5.avif",
  },
];

// ─── Single review card ───────────────────────────────────────────────────────
const ReviewCard = ({
  quote,
  name,
  avatar,
}: {
  quote: string;
  name: string;
  avatar: string;
}) => (
  <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#e4eae5] bg-white/70 backdrop-blur-sm px-6 py-6 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
    {/* Quote */}
    <p className="text-[13px] text-[#3f4f42] leading-[1.8] font-normal">
      &ldquo;{quote}&rdquo;
    </p>

    {/* Author */}
    <div className="flex items-center gap-3 pt-1 border-t border-[#edf0ed]">
      <img
        src={avatar}
        alt={name}
        className="w-9 h-9 rounded-full object-cover flex-shrink-0 bg-[#e8e4dd]"
      />
      <span className="text-[12.5px] font-medium text-[#1e2a21] leading-tight">
        — {name}
      </span>
    </div>
  </div>
);

// ─── Component ────────────────────────────────────────────────────────────────
export const Reviews = () => (
  <section
    aria-label="Customer testimonials"
    className="relative w-full py-12 sm:py-16 lg:py-20 font-dm overflow-hidden"
  >
    {/* Background image — very light, same as AboutUs */}
    <img
      src="/Background image.avif"
      alt=""
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
    />
    <div className="absolute inset-0 bg-white/70 pointer-events-none" />

    {/* Content */}
    <div className="relative z-10">

      {/* ── Centered header ── */}
      <div className="flex flex-col items-center text-center gap-4 mb-10 sm:mb-12">

        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 border border-[#d0d9d2] rounded-full px-3 py-[5px] text-[#536254] bg-white/80">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3 h-3"
            aria-hidden="true"
          >
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
          <span className="text-[11px] font-medium tracking-wide leading-none">
            Testimonials
          </span>
        </span>

        {/* Heading */}
        <h2 className="text-[2.4rem] sm:text-[3rem] lg:text-[3.2rem] font-light text-[#1e2a21] leading-[1.1] tracking-tight">
          Some of our
          <br />
          customers love
        </h2>
      </div>

      {/* ── 3 × 2 review grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {reviews.map((r) => (
          <ReviewCard key={r.id} quote={r.quote} name={r.name} avatar={r.avatar} />
        ))}
      </div>
    </div>
  </section>
);
