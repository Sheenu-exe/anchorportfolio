"use client";

import { useState } from "react";
import Image from "next/image";

const SERVICES = [
  { 
    id: "corporate", 
    title: "Corporate Summits", 
    tag: "800+ executives, zero dull moments.", 
    img: "/anjali_corporate.png", 
    desc: "Dignified energy with bilingual pacing, seamless speaker transitions, and icebreakers that actually work.", 
    highlights: ["Award Ceremonies", "Panel Moderation", "Bilingual Pacing", "Brand Launches"], 
    style: "Power suits and designer blazers", 
    energy: "Professional yet Magnetic" 
  },
  { 
    id: "wedding", 
    title: "Weddings & Sangeets", 
    tag: "Your family will talk about this for decades.", 
    img: "/anjali_wedding.png", 
    desc: "Transforming sangeet nights into legendary celebrations. Dance battles, family roasts, and pacing emotional beats.", 
    highlights: ["Sangeet Dance Pacing", "Family Roast", "Couple Grand Entry", "Audience Games"], 
    style: "Bespoke Lehengas and jewelry", 
    energy: "Electrifying & Heartfelt" 
  },
  { 
    id: "concert", 
    title: "Concerts & Festivals", 
    tag: "5,000 people, one voice controlling the wave.", 
    img: "/anjali_concert.png", 
    desc: "Managing artist lineups, building anticipation between sets, and keeping arena energy at peak.", 
    highlights: ["Crowd Wave Orchestration", "Artist Hype Intros", "Emergency Flow Pivots", "Backstage Coordination"], 
    style: "Sequin jackets and bold accessories", 
    energy: "Pure Adrenaline" 
  },
  { 
    id: "brand", 
    title: "Brand Activations", 
    tag: "Making your product the main character.", 
    img: "/anjali_hero.png", 
    desc: "Clean, persuasive presenting for product spotlights and celebrity chat segments.", 
    highlights: ["Product Unveiling", "Celeb Q&A Sessions", "On ground Activations", "Influencer Events"], 
    style: "Modern tailored fits", 
    energy: "Trendy & Sharp" 
  },
];

export default function Services() {
  const [sel, setSel] = useState("corporate");
  const cur = SERVICES.find((s) => s.id === sel)!;

  return (
    <section id="services" className="relative w-full py-24 sm:py-32 bg-[#FBF9F6] text-[#2D2A26] border-t border-[#E5E0D8] selection:bg-[#2D2A26] selection:text-[#FBF9F6]">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="mb-16">
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-6 text-center lg:text-left">
            What She Does
          </span>
          <h2 className="text-5xl sm:text-6xl font-serif text-[#1A1816] leading-[1.1] tracking-tight text-center lg:text-left">
            Every stage has <br className="hidden lg:block" />
            <span className="italic font-light text-[#A39A8F]">its own pulse.</span>
          </h2>
        </div>

        <div className="flex flex-col md:flex-row border-t border-l border-r border-[#E5E0D8] bg-[#FBF9F6]">
          {SERVICES.map((service) => (
            <button 
              key={service.id} 
              onClick={() => setSel(service.id)} 
              className={`flex-1 py-5 px-4 text-[10px] font-bold tracking-[0.2em] uppercase border-b md:border-b-0 md:border-r border-[#E5E0D8] last:border-r-0 transition-colors duration-500 ${
                sel === service.id 
                  ? "bg-[#2D2A26] text-[#FBF9F6]" 
                  : "text-[#8C857B] hover:bg-[#F4F0EA] hover:text-[#2D2A26]"
              }`}
            >
              {service.title}
            </button>
          ))}
        </div>

        <div className="border border-[#E5E0D8] bg-[#F4F0EA] flex flex-col lg:flex-row">
          
          <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-[600px] border-b lg:border-b-0 lg:border-r border-[#E5E0D8] overflow-hidden group">
            <Image 
              src={cur.img} 
              alt={cur.title} 
              fill 
              className="object-cover object-center grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] scale-105 group-hover:scale-100" 
              sizes="(max-width: 1024px) 100vw, 50vw" 
            />
            <div className="absolute top-6 left-6">
              <span className="px-4 py-2 bg-[#FBF9F6] text-[#2D2A26] text-[9px] font-bold tracking-[0.2em] uppercase border border-[#E5E0D8] shadow-sm">
                Live Scene
              </span>
            </div>
          </div>

          <div className="lg:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#8C857B] uppercase mb-6 block">
                {cur.tag}
              </span>
              <h3 className="text-4xl sm:text-5xl font-serif text-[#1A1816] mb-6">
                {cur.title}
              </h3>
              <p className="text-[#59544D] text-base leading-[1.8] font-light max-w-md">
                {cur.desc}
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-[#D1CCC4] flex flex-col gap-8">
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-2">
                    Vibe
                  </span>
                  <p className="text-[#1A1816] text-sm font-medium">
                    {cur.energy}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-2">
                    Style File
                  </span>
                  <p className="text-[#1A1816] text-sm font-medium">
                    {cur.style}
                  </p>
                </div>
              </div>

              <div>
                <span className="text-[9px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-4">
                  Signature Elements
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                  {cur.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-1 h-1 bg-[#2D2A26] rounded-full" />
                      <span className="text-[#59544D] text-xs font-medium tracking-wide">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}