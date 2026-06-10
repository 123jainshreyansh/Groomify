"use client";

import React, { useState, useEffect } from 'react';
import Link from "next/link";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      document.body.style.overflow = "hidden";
    } else if (isMounted) {
      const timer = setTimeout(() => {
        setIsMounted(false);
      }, 300); // matches the duration of fold-up animation (0.3s)
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, isMounted]);

  const links = [
    {
      href: "/about",
      title: "About",
    },
    {
      href: "/services",
      title: "Services",
    },
    {
      href: "/gallery",
      title: "Gallery",
    },
    {
      href: "/faqs",
      title: "FAQs",
    },
  ];

  return (
    <>
      <div className="w-full flex items-center justify-between py-4 relative z-40">
        {/* Left: Logo and Brand Name */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-[34px] h-[34px] rounded-full bg-[#536254] flex items-center justify-center transition duration-200 group-hover:scale-105">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              className="w-[18px] h-[18px] text-white fill-current"
            >
              <path d="M226.5 92.9c14.3 42.9-.3 86.2-32.6 96.8s-70.1-15.6-84.4-58.5s.3-86.2 32.6-96.8s70.1 15.6 84.4 58.5zM100.4 198.6c18.9 32.4 14.3 70.1-10.2 84.1s-59.7-.9-78.5-33.3S-2.7 179.3 21.8 165.3s59.7 .9 78.5 33.3zM69.2 401.2C121.6 259.9 214.7 224 256 224s134 35.9 186.8 177.2c15.4 41.3-4.2 86.7-44.5 102.7s-85.3-7.5-100.7-48.8L256 368l-41.6 111.4c-15.4 41.3-60.4 64.8-100.7 48.8s-59.9-61.4-44.5-102.7zM444.2 165.3c24.5 14.1 43.1 52.1 24.3 84.5s-57.9 35.9-78.5 33.3-29.1-51.7-10.2-84.1 59.7-33.3 78.5-33.3zM418.1 10.7c24.3 10.6 38.9 53.9 32.6 96.8s-50.1 71.2-84.4 58.5-38.9-53.9-32.6-96.8 50.1-71.2 84.4-58.5z" />
            </svg>
          </div>
          <span className="text-xl font-semibold text-[#2b352e] tracking-tight transition duration-200 group-hover:text-[#1e2520]">
            Groomify
          </span>
        </Link>

        {/* Center: Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link, index) => (
            <Link
              href={link.href}
              key={index}
              className="text-[#5c655e] font-medium hover:text-[#2b352e] transition duration-200 text-sm"
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Right: Book Appointment CTA (Desktop) & Hamburger (Mobile) */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block bg-[#536254] hover:bg-[#434e44] text-white px-5 py-2.5 rounded-lg font-medium transition duration-200 text-sm shadow-sm cursor-pointer">
            Book Appointment
          </button>

          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 text-[#5c655e] hover:text-[#2b352e] transition cursor-pointer"
            aria-label="Open Menu"
          >
            <svg
              className="w-6 h-6 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMounted && (
        <div className="fixed inset-0 z-50 perspective-1000 overflow-hidden">
          {/* Overlay container with fold-down/up animation */}
          <div
            className={`w-full h-full flex flex-col justify-between px-6 py-5 bg-white/75 backdrop-blur-xl origin-top ${
              isOpen ? "animate-fold-down" : "animate-fold-up"
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between w-full">
              <Link
                href="/"
                className="flex items-center gap-2.5"
                onClick={() => setIsOpen(false)}
              >
                <div className="w-[34px] h-[34px] rounded-full bg-[#536254] flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    className="w-[18px] h-[18px] text-white fill-current"
                  >
                    <path d="M226.5 92.9c14.3 42.9-.3 86.2-32.6 96.8s-70.1-15.6-84.4-58.5s.3-86.2 32.6-96.8s70.1 15.6 84.4 58.5zM100.4 198.6c18.9 32.4 14.3 70.1-10.2 84.1s-59.7-.9-78.5-33.3S-2.7 179.3 21.8 165.3s59.7 .9 78.5 33.3zM69.2 401.2C121.6 259.9 214.7 224 256 224s134 35.9 186.8 177.2c15.4 41.3-4.2 86.7-44.5 102.7s-85.3-7.5-100.7-48.8L256 368l-41.6 111.4c-15.4 41.3-60.4 64.8-100.7 48.8s-59.9-61.4-44.5-102.7zM444.2 165.3c24.5 14.1 43.1 52.1 24.3 84.5s-57.9 35.9-78.5 33.3-29.1-51.7-10.2-84.1 59.7-33.3 78.5-33.3zM418.1 10.7c24.3 10.6 38.9 53.9 32.6 96.8s-50.1 71.2-84.4 58.5-38.9-53.9-32.6-96.8 50.1-71.2 84.4-58.5z" />
                  </svg>
                </div>
                <span className="text-xl font-semibold text-[#2b352e] tracking-tight">
                  Groomify
                </span>
              </Link>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-[#2b352e] hover:text-black transition cursor-pointer"
                aria-label="Close Menu"
              >
                <svg
                  className="w-7 h-7 stroke-current"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  >
                  </path>
                </svg>
              </button>
            </div>

            {/* Links Content */}
            <div className="flex flex-col items-center justify-center gap-8 flex-1">
              {links.map((link, index) => (
                <Link
                  href={link.href}
                  key={index}
                  onClick={() => setIsOpen(false)}
                  className="text-[#2b352e]/85 hover:text-black font-medium transition duration-200 text-3xl tracking-tight"
                >
                  {link.title}
                </Link>
              ))}
            </div>

            {/* Bottom Book Button */}
            <div className="w-full pb-8 px-2">
              <button className="w-full bg-[#536254] hover:bg-[#434e44] text-white py-4.5 rounded-lg font-medium transition duration-200 text-lg shadow-sm cursor-pointer text-center">
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};


