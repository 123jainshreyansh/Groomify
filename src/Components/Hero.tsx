import React from 'react';

export const Hero = () => {
  const avatarUrls = [
    "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=80&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=80&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=80&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=80&auto=format&fit=crop&q=80"
  ];

  return (
    <div className="w-full pt-8 pb-20 md:pt-12 md:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Heading, Subtitle & CTA */}
        <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left space-y-6 md:space-y-8">
          <h1 className="text-[2.75rem] sm:text-5xl md:text-6xl lg:text-[72px] font-normal tracking-tight text-[#2b352e] leading-[1.08] lg:leading-[1.05]">
            Treat your pet <br className="hidden lg:block" />
            to a luxurious <br className="hidden lg:block" />
            <span className="text-[#536254] font-medium">grooming</span> <br className="hidden lg:block" />
            experience
          </h1>
          
          <p className="max-w-[480px] text-[#5c655e] text-base md:text-lg leading-relaxed font-normal">
            Luxury pet grooming tailored to pamper your furry companion with care, style, and comfort.
          </p>

          <button className="bg-[#536254] hover:bg-[#434e44] text-white px-8 py-3.5 rounded-xl font-medium transition duration-200 text-base shadow-sm cursor-pointer hover:scale-[1.02] active:scale-[0.98]">
            Book Appointment
          </button>
        </div>

        {/* Right Column: Rounded Image Card & Overlays */}
        <div className="lg:col-span-5 flex justify-center w-full mt-8 lg:mt-0">
          {/* Outer wrapper: extra bottom padding to make room for the avatar strip */}
          <div className="relative w-full max-w-[380px] sm:max-w-[420px] pb-12">
            {/* Card */}
            <div className="relative w-full aspect-[4/5] rounded-[2.5rem] bg-[#e8eae8] overflow-hidden shadow-xl">
              {/* Dog Image */}
              <img
                src="/HeroSectionImage.png"
                alt="Pampered white poodle looking up"
                className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />

              {/* Camera Icon Badge — white circle, top-right inside the card */}
              <div className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg text-[#3a4a3b] transition-transform duration-300 hover:rotate-12 hover:scale-110 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </div>
            </div>

            {/* Avatar strip — sits just below the card */}
            <div className="absolute bottom-0 left-6 z-20 flex flex-col items-start gap-1">
              <div className="flex items-center -space-x-2.5">
                {avatarUrls.map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`Happy pet client ${index + 1}`}
                    className="w-9 h-9 rounded-full border-[2.5px] border-white object-cover shadow-sm bg-neutral-100"
                  />
                ))}
              </div>
              <span className="text-[0.78rem] font-semibold text-[#536254] tracking-wide pl-0.5">
                +456 Happy Pets
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
