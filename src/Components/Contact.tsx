import React from "react";

// ─── Contact card data ────────────────────────────────────────────────────────
const contactCards = [
  {
    id: "book",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: "Book online",
    description: "Choose your date and book online now.",
    cta: "Book Now",
    href: "#",
  },
  {
    id: "call",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: "Call us",
    description: "Speak to us over the phone.",
    cta: "Call Us",
    href: "tel:+1234567890",
  },
  {
    id: "visit",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    title: "Visit us",
    description: "Monday to Friday 8am – 5pm",
    cta: "Get Directions",
    href: "https://maps.google.com",
  },
];

// ─── Single contact card ──────────────────────────────────────────────────────
const ContactCard = ({
  icon,
  title,
  description,
  cta,
  href,
}: (typeof contactCards)[number]) => (
  <div className="flex flex-col gap-3 border border-[#e4eae5] rounded-xl bg-white px-5 py-5 shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
    {/* Icon */}
    <span className="text-[#536254]">{icon}</span>

    {/* Title */}
    <h3 className="text-[15px] font-semibold text-[#536254] leading-tight">
      {title.split(" ").map((word, i) =>
        i === 0 ? (
          <span key={i} className="font-semibold">{word} </span>
        ) : (
          <span key={i} className="font-light text-[#536254]">{word}</span>
        )
      )}
    </h3>

    {/* Description */}
    <p className="text-[12.5px] text-[#6b7a6e] leading-relaxed">{description}</p>

    {/* CTA button */}
    <a
      href={href}
      className="inline-flex items-center gap-1.5 self-start bg-[#3a4a3b] hover:bg-[#2d3b2e] active:scale-95 text-white text-[11.5px] font-medium px-3.5 py-1.5 rounded-lg transition-all duration-200 cursor-pointer shadow-sm"
    >
      <span>→</span>
      {cta}
    </a>
  </div>
);

// ─── Component ────────────────────────────────────────────────────────────────
export const Contact = () => (
  <section
    aria-label="Contact us"
    className="relative w-full py-12 sm:py-16 lg:py-20 font-dm overflow-hidden"
  >
    {/* Background image */}
    <img
      src="/Background image.avif"
      alt=""
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
    />
    <div className="absolute inset-0 bg-white/65 pointer-events-none" />

    {/* Content */}
    <div className="relative z-10 flex flex-col md:flex-row items-start gap-10 lg:gap-16">

      {/* ── LEFT: badge + heading + sub + map ── */}
      <div className="flex-none w-full md:w-[46%] flex flex-col gap-5">

        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 border border-[#d0d9d2] rounded-full px-3 py-[5px] text-[#536254] w-fit bg-white/70">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
            className="w-3 h-3" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span className="text-[11px] font-medium tracking-wide leading-none">
            Contact Us
          </span>
        </span>

        {/* Heading */}
        <h2 className="text-[2.4rem] sm:text-[2.8rem] lg:text-[3rem] font-light text-[#1e2a21] leading-[1.1] tracking-tight">
          How to{" "}
          <span className="italic">get in</span>
          <br />
          touch{" "}
          <span className="italic">with us</span>
        </h2>

        {/* Sub-copy */}
        <p className="text-[13px] text-[#5c655e] leading-relaxed">
          Have a question? We&apos;re always here to help.
        </p>

        {/* Google Maps embed */}
        <div className="w-full rounded-2xl overflow-hidden border border-[#e4eae5] shadow-sm" style={{ height: "220px" }}>
          <iframe
            title="Groomify Salon location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6043.892707153682!2d-73.98823!3d40.74844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b30eac9f%3A0xaca05ca48ab5e240!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1699000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* ── RIGHT: 3 stacked contact cards ── */}
      <div className="flex-1 flex flex-col gap-4 w-full">
        {contactCards.map((card) => (
          <ContactCard key={card.id} {...card} />
        ))}
      </div>
    </div>
  </section>
);
