"use client";

import React, { useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const faqs = [
  {
    id: 1,
    question: "How long does a grooming session take?",
    answer:
      "It depends on the package and your pet's needs, but most sessions take 1.5 – 3 hours.",
  },
  {
    id: 2,
    question: "Do you groom cats as well as dogs?",
    answer: "Absolutely! We love pampering both cats and dogs.",
  },
  {
    id: 3,
    question: "What if my pet is nervous or anxious?",
    answer:
      "Our groomers are trained to handle nervous pets with patience and care. Let us know, and we'll take extra time to make them comfortable.",
  },
  {
    id: 4,
    question: "Can I stay with my pet during grooming?",
    answer:
      "For safety and to keep your pet focused, we recommend waiting in our cozy lounge area.",
  },
  {
    id: 5,
    question: "How often should I groom my pet?",
    answer:
      "It depends on their breed and coat type, but most pets benefit from grooming every 4–6 weeks.",
  },
];

// ─── Accordion item ───────────────────────────────────────────────────────────
const AccordionItem = ({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) => (
  <div className="border-b border-[#e4eae5] last:border-0">
    <button
      onClick={onToggle}
      aria-expanded={open}
      className="w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer group"
    >
      <span className="text-[13.5px] font-medium text-[#1e2a21] leading-snug group-hover:text-[#536254] transition-colors duration-150">
        {question}
      </span>
      {/* × when open, + when closed */}
      <span className="flex-shrink-0 w-5 h-5 rounded-full border border-[#c8d4ca] flex items-center justify-center text-[#536254] text-sm leading-none transition-transform duration-200"
            style={{ transform: open ? "rotate(0deg)" : "rotate(0deg)" }}>
        {open ? "×" : "+"}
      </span>
    </button>

    {/* Answer — animates height via max-height */}
    <div
      className="overflow-hidden transition-all duration-300 ease-in-out"
      style={{ maxHeight: open ? "200px" : "0px" }}
    >
      <p className="text-[12.5px] text-[#5c655e] leading-[1.75] pb-4 pr-6">
        {answer}
      </p>
    </div>
  </div>
);

// ─── Component ────────────────────────────────────────────────────────────────
export const FAQ = () => {
  // Start with all items open to match the reference screenshot
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (id: number) =>
    setOpenId((prev) => (prev === id ? null : id));

  return (
    <section
      aria-label="Frequently asked questions"
      className="w-full py-12 sm:py-16 lg:py-20 font-dm"
    >
      <div className="flex flex-col md:flex-row items-start gap-10 lg:gap-16 xl:gap-20">

        {/* ── LEFT: image with phone badge ── */}
        <div className="flex-none w-full max-w-[320px] sm:max-w-[360px] mx-auto md:mx-0 relative">
          <div className="rounded-[1.75rem] overflow-hidden bg-[#e3e6e3] aspect-[3/3.5] shadow-sm">
            <img
              src="/HeroSectionImage.png"
              alt="Pampered white poodle with olive green collar"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Phone badge — top-right corner */}
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#3a4a3b] flex items-center justify-center shadow-md text-white cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-200">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
        </div>

        {/* ── RIGHT: badge + heading + accordion ── */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">

          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 border border-[#d0d9d2] rounded-full px-3 py-[5px] text-[#536254] w-fit">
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
              FAQs
            </span>
          </span>

          {/* Heading */}
          <h2 className="text-[2.4rem] sm:text-[2.8rem] lg:text-[3rem] font-light text-[#1e2a21] leading-[1.1] tracking-tight">
            Frequently
            <br />
            asked{" "}
            <span className="italic font-light">questions</span>
          </h2>

          {/* Accordion */}
          <div className="flex flex-col mt-2">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                open={openId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
