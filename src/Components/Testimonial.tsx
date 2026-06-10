import React from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const testimonial = {
  quote:
    "Jackie used to hate grooming, but ever since we found your salon, she can't wait for her spa days! The team is so patient and loving – they've completely changed her experience. Now she struts out like a little diva every time!",
  name: "Naila Porter",
  role: "Jackie's Owner",
  rating: 5,
  image: "/testinomial.avif",
  imageAlt: "Naila Porter sitting with her dog Jackie in an open field",
};

// ─── Star icon ───────────────────────────────────────────────────────────────
const StarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="#f5a623"
    className="w-[18px] h-[18px]"
    aria-hidden="true"
  >
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);

// ─── Sparkle badge icon ───────────────────────────────────────────────────────
const SparkleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-3 h-3"
    aria-hidden="true"
  >
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
  </svg>
);

// ─── Component ────────────────────────────────────────────────────────────────
export const Testimonial = () => {
  const { quote, name, role, rating, image, imageAlt } = testimonial;

  return (
    <section
      aria-label="Featured testimonial"
      className="w-full py-12 sm:py-16 lg:py-20 font-dm"
    >
      <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16 xl:gap-20">

        {/* ── Image ── */}
        <div className="w-full max-w-[300px] sm:max-w-[340px] md:max-w-[360px] flex-shrink-0 mx-auto md:mx-0">
          <div className="rounded-[1.75rem] overflow-hidden bg-[#f0ede6] shadow-sm aspect-square">
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* ── Text block ── */}
        <div className="flex flex-col gap-5 max-w-[480px] w-full mx-auto md:mx-0 text-center md:text-left">

          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 self-center md:self-start border border-[#d0d9d2] rounded-full px-3 py-[5px] text-[#536254]">
            <SparkleIcon />
            <span className="text-[11px] font-medium tracking-wide leading-none">
              Featured Testimonial
            </span>
          </span>

          {/* Quote */}
          <blockquote className="text-[15px] sm:text-base text-[#2b352e] leading-[1.8] font-normal">
            &ldquo;{quote}&rdquo;
          </blockquote>

          {/* Stars */}
          <div
            className="flex items-center gap-0.5 justify-center md:justify-start"
            aria-label={`Rated ${rating} out of 5 stars`}
          >
            {Array.from({ length: rating }).map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>

          {/* Author */}
          <div className="flex flex-col gap-0.5">
            <span className="text-[15px] font-semibold text-[#1e2a21] tracking-tight">
              {name}
            </span>
            <span className="text-[12px] font-normal text-[#536254]">
              {role}
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
