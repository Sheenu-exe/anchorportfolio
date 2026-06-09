"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const ROLES = [
  "Corporate Summit Emcee",
  "Luxury Wedding Host",
  "Concert Stage Commander",
  "Brand Launch Presenter",
  "Sangeet Night Queen",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full h-screen bg-[#0A0A0A] text-[#FCFBFA] overflow-hidden selection:bg-[#C5A059] selection:text-[#0A0A0A]"
    >
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/anjali_hero.png"
          alt="Anchor Anjali commanding the stage"
          fill
          priority
          className="object-cover object-top opacity-70 mix-blend-luminosity scale-105 hover:scale-100 hover:mix-blend-normal hover:opacity-100 transition-all duration-[3s] ease-[cubic-bezier(0.25,1,0.5,1)]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/40 via-transparent to-[#0A0A0A] opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/30 opacity-90" />
      </div>

      <div className="absolute inset-0 w-full h-full p-6 md:p-12 lg:p-16 flex flex-col justify-between pointer-events-none">
        
        <div className="w-full flex justify-between items-start pointer-events-auto">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold tracking-[0.3em] text-[#C5A059] uppercase">
              Pune and Mumbai
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#FCFBFA]/50 uppercase">
              Live Broadcast
            </span>
          </div>
          <button
            onClick={() => scrollTo("contact")}
            className="group relative px-6 py-3 border border-[#C5A059]/40 hover:border-[#C5A059] bg-[#0A0A0A]/50 backdrop-blur-md overflow-hidden transition-colors duration-500"
          >
            <span className="relative z-10 text-[9px] font-bold tracking-[0.2em] text-[#FCFBFA] uppercase">
              Book Talent
            </span>
            <div className="absolute inset-0 bg-[#C5A059] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          </button>
        </div>

        <div className="w-full flex flex-col lg:flex-row justify-between items-end gap-8 lg:gap-0 pointer-events-auto pb-4">
          
          <div className="flex flex-col">
            <div className="overflow-hidden mb-2">
              <p className="text-[11px] font-bold tracking-[0.3em] text-[#C5A059] uppercase animate-[slideUp_0.5s_ease-out]">
                {ROLES[roleIdx]}
              </p>
            </div>
            <h1 className="text-7xl sm:text-8xl lg:text-[9rem] font-serif tracking-tighter leading-[0.85] text-[#FCFBFA]">
              ANJALI
            </h1>
          </div>

          <div className="flex flex-col lg:items-end gap-6 max-w-sm">
            <p className="text-[#FCFBFA]/70 text-sm leading-[1.8] font-medium lg:text-right mix-blend-screen">
              Certified host transforming venues into unforgettable experiences. Delivering absolute precision and magnetic energy globally.
            </p>
            <div className="flex items-center gap-6">
               <div className="flex flex-col lg:items-end">
                <span className="text-xl font-serif text-[#FCFBFA]">500+</span>
                <span className="text-[8px] tracking-[0.2em] text-[#C5A059] uppercase font-bold">Stages</span>
              </div>
              <button
                onClick={() => scrollTo("planner")}
                className="flex items-center gap-3 group"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#FCFBFA] uppercase group-hover:text-[#C5A059] transition-colors duration-300">
                  Vibe Planner
                </span>
                <div className="w-8 h-[1px] bg-[#C5A059] group-hover:w-16 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}