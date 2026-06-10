import React from "react";

export const AboutUs = () => {
  return (
    /* Stays 100% inside the Container — no overflow outside */
    <section className="relative w-full overflow-hidden rounded-2xl my-12" style={{ minHeight: "300px" }}>

      {/* Background image — constrained to the section box */}
      <img
        src="/Background image.avif"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />

      {/* Light white overlay — keeps the image subtle like the reference */}
      <div className="absolute inset-0 bg-white/55 pointer-events-none" />

      {/* Content row */}
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-10 px-10 lg:px-16 py-12 lg:py-16">

        {/* ── LEFT: label + heading + body ── */}
        <div className="flex-none w-full md:w-[320px] lg:w-[360px] flex flex-col gap-4">

          {/* "About Us" label */}
          <div className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#536254"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3.5 h-3.5 flex-shrink-0"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span className="text-[11px] font-medium text-[#536254] tracking-widest uppercase leading-none">
              About Us
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-[2.5rem] leading-[1.1] font-light tracking-tight text-[#1e2a21]">
            Groomify pet
            <br />
            grooming salon
          </h2>

          {/* Body copy */}
          <p className="text-[13px] text-[#5c655e] leading-[1.75] max-w-[260px]">
            For over 12 years, we&apos;ve been dedicated to making pets look{" "}
            <span className="text-[#3d6b4f] font-semibold">fabulous</span> and{" "}
            <span className="text-[#3d6b4f] font-semibold">feel loved</span>.
            Because to us, your pet isn&apos;t just a client —{" "}
            <span className="text-[#3d6b4f] italic">they&apos;re family.</span>
          </p>
        </div>

        {/* ── RIGHT: 2 × 2 stats ── */}
        <div className="flex-1 grid grid-cols-2 gap-x-16 gap-y-8">
          {[
            { value: "12+",    label: "Years experience"  },
            { value: "456+",   label: "Pampered pets"     },
            { value: "100%",   label: "Positive reviews"  },
            { value: "1899L+", label: "Of shampoo used"   },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <span className="text-[2.3rem] font-light leading-none tracking-tight text-[#1e2a21]">
                {value}
              </span>
              <span className="text-[12px] text-[#8a9a8c] font-normal">
                {label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
