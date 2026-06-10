import React from "react";

const navLinks = [
  { label: "About",    href: "#about"    },
  { label: "Services", href: "#services" },
  { label: "Gallery",  href: "#gallery"  },
  { label: "FAQs",     href: "#faqs"     },
];

export const Footer = () => (
  <footer className="w-full font-dm border-t border-[#e4eae5] mt-4">

    {/* ── Main footer row ── */}
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-6">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="w-7 h-7 rounded-full bg-[#3a4a3b] flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"
            className="w-4 h-4" aria-hidden="true">
            <path d="M4.5 11c.828 0 1.5-1.119 1.5-2.5S5.328 6 4.5 6 3 7.119 3 8.5 3.672 11 4.5 11zM9.5 9c.828 0 1.5-1.119 1.5-2.5S10.328 4 9.5 4 8 5.119 8 6.5 8.672 9 9.5 9zM14.5 9c.828 0 1.5-1.119 1.5-2.5S15.328 4 14.5 4 13 5.119 13 6.5s.672 2.5 1.5 2.5zM19.5 11c.828 0 1.5-1.119 1.5-2.5S20.328 6 19.5 6 18 7.119 18 8.5s.672 2.5 1.5 2.5zM12 13c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </span>
        <span className="text-[15px] font-semibold text-[#1e2a21] tracking-tight">
          Groomify
        </span>
      </div>

      {/* Nav links */}
      <nav aria-label="Footer navigation">
        <ul className="flex items-center gap-6">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-[13px] text-[#5c655e] hover:text-[#1e2a21] transition-colors duration-150"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Free Promo CTA */}
      <a
        href="#"
        className="inline-flex items-center gap-1.5 bg-[#3a4a3b] hover:bg-[#2d3b2e] active:scale-95 text-white text-[12px] font-medium px-4 py-2 rounded-lg transition-all duration-200 shadow-sm cursor-pointer"
      >
        <span>→</span>
        Free Promo
      </a>
    </div>

    {/* ── Bottom bar ── */}
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-4 border-t border-[#edf0ed]">
      <p className="text-[11.5px] text-[#9aaa9c]">
        Built in-house by Justyna © 2026 All rights reserved.
      </p>
      <div className="flex items-center gap-5">
        <a href="#" className="text-[11.5px] text-[#9aaa9c] hover:text-[#536254] transition-colors duration-150">
          Privacy Policy
        </a>
        <a href="#" className="text-[11.5px] text-[#9aaa9c] hover:text-[#536254] transition-colors duration-150">
          Salon Policies
        </a>
      </div>
    </div>
  </footer>
);
