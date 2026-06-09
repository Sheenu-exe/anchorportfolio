"use client";

import { useState } from "react";
import Image from "next/image";

const ITEMS = [
  { 
    id: "g1", 
    cat: "wedding", 
    title: "Royal Sangeet Night", 
    loc: "JW Marriott, Pune", 
    img: "/anjali_wedding.png" 
  },
  { 
    id: "g2", 
    cat: "corporate", 
    title: "Global Tech Summit", 
    loc: "Grand Hyatt, Mumbai", 
    img: "/anjali_corporate.png" 
  },
  { 
    id: "g3", 
    cat: "concert", 
    title: "Arena Music Fest", 
    loc: "Symbiosis Arena, Pune", 
    img: "/anjali_concert.png" 
  },
  { 
    id: "g4", 
    cat: "corporate", 
    title: "Product Launch Gala", 
    loc: "Sahara Star, Mumbai", 
    img: "/anjali_hero.png" 
  },
];

const FILTERS = [
  { id: "all", label: "Complete Archive" }, 
  { id: "corporate", label: "Corporate" }, 
  { id: "wedding", label: "Weddings" }, 
  { id: "concert", label: "Concerts" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<string | null>(null);
  
  const filtered = filter === "all" ? ITEMS : ITEMS.filter((i) => i.cat === filter);

  return (
    <section id="gallery" className="relative w-full py-24 sm:py-32 bg-[#FBF9F6] text-[#2D2A26] border-t border-[#E5E0D8] selection:bg-[#2D2A26] selection:text-[#FBF9F6]">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-[#E5E0D8] pb-12">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-6">
              Stage Moments
            </span>
            <h2 className="text-5xl sm:text-6xl font-serif text-[#1A1816] leading-[1.1] tracking-tight">
              Captured <br className="hidden md:block" />
              <span className="italic font-light text-[#A39A8F]">live on stage.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-4 lg:gap-8">
            {FILTERS.map((f) => (
              <button 
                key={f.id} 
                onClick={() => setFilter(f.id)} 
                className={`text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-500 pb-1 border-b-2 ${
                  filter === f.id 
                    ? "border-[#2D2A26] text-[#1A1816]" 
                    : "border-transparent text-[#8C857B] hover:text-[#2D2A26]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-[#E5E0D8]">
          {filtered.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setLightbox(item.img)} 
              className="group relative aspect-[3/4] cursor-zoom-in border-r border-b border-[#E5E0D8] bg-[#1A1816] overflow-hidden flex flex-col"
            >
              <div className="relative w-full h-full overflow-hidden">
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill 
                  className="object-cover transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100" 
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" 
                />
              </div>
              
              <div className="absolute bottom-0 left-0 w-full bg-[#FBF9F6] border-t border-[#E5E0D8] p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                <span className="text-[9px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-2">
                  {item.cat}
                </span>
                <p className="text-[#1A1816] text-sm font-semibold tracking-wide mb-1">
                  {item.title}
                </p>
                <p className="text-[#8C857B] text-[10px] font-medium uppercase tracking-wider">
                  Location / {item.loc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div 
          onClick={() => setLightbox(null)} 
          className="fixed inset-0 z-[100] bg-[#1A1816]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-12 cursor-zoom-out"
        >
          <button 
            onClick={() => setLightbox(null)} 
            className="absolute top-6 right-6 lg:top-12 lg:right-12 text-[#FBF9F6] text-[10px] font-bold tracking-[0.2em] uppercase hover:text-[#8C857B] transition-colors"
          >
            Close
          </button>
          <div className="relative w-full max-w-5xl h-[80vh] bg-[#2D2A26] border border-[#59544D]" onClick={(e) => e.stopPropagation()}>
            <Image 
              src={lightbox} 
              alt="Expanded view" 
              fill 
              className="object-contain" 
              sizes="100vw" 
              priority
            />
          </div>
        </div>
      )}
    </section>
  );
}