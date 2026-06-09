"use client";

import { useEffect, useState } from "react";

const NAV = [
  { 
    id: "home", 
    label: "Home", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </svg>
    ) 
  },
  { 
    id: "about", 
    label: "Story", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      </svg>
    ) 
  },
  { 
    id: "services", 
    label: "Shows", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="22" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) 
  },
  { 
    id: "planner", 
    label: "Planner", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 21v-7" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 10V3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8V3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 21v-5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12V3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M1 14h6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16h6" />
      </svg>
    ) 
  },
  { 
    id: "gallery", 
    label: "Gallery", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
        <circle cx="12" cy="13" r="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) 
  },
  { 
    id: "testimonials", 
    label: "Love", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ) 
  },
  { 
    id: "contact", 
    label: "Book", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) 
  },
];

export default function Dock() {
  const [active, setActive] = useState("home");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    
    NAV.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#1A1523] border border-[#C5A059]/30 p-1.5 flex items-center gap-1 shadow-[0_20px_40px_rgba(26,21,35,0.4)] backdrop-blur-md">
      {NAV.map((item) => {
        const isActive = active === item.id;
        const isHovered = hovered === item.id;

        return (
          <button
            key={item.id}
            onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" })}
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
            className={`relative flex items-center justify-center w-12 h-12 transition-all duration-500 cursor-pointer ${
              isActive 
                ? "text-[#C5A059] bg-[#C5A059]/10" 
                : "text-[#8B8398] hover:text-[#FCFBFA] hover:bg-[#FCFBFA]/5"
            }`}
          >
            <div className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? "scale-110" : "scale-100"}`}>
              {item.icon}
            </div>

            {isActive && (
              <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-[#C5A059]" />
            )}

            <div 
              className={`absolute -top-14 px-4 py-2 bg-[#FCFBFA] text-[#1A1523] text-[9px] font-bold tracking-[0.2em] uppercase whitespace-nowrap border border-[#EAE5F0] shadow-xl pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isHovered 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-2"
              }`}
            >
              {item.label}
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#FCFBFA] border-b border-r border-[#EAE5F0] rotate-45" />
            </div>
          </button>
        );
      })}
    </nav>
  );
}