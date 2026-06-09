"use client";

import { useEffect, useState } from "react";

const EVENTS = [
  { id: "wedding", label: "Wedding" },
  { id: "corporate", label: "Corporate" },
  { id: "concert", label: "Concert" },
  { id: "private", label: "Private Gala" },
];

const VIBES = [
  { id: "elegant", label: "Elegant" },
  { id: "energetic", label: "High Energy" },
  { id: "party", label: "Full Party" },
];

export default function Planner() {
  const [evt, setEvt] = useState("wedding");
  const [guests, setGuests] = useState(300);
  const [vibe, setVibe] = useState("energetic");
  const [energy, setEnergy] = useState(80);
  const [outfit, setOutfit] = useState("");
  const [opener, setOpener] = useState("");
  const [dur, setDur] = useState("");

  useEffect(() => {
    let e = 75, o = "", op = "", d = "";
    
    switch (evt) {
      case "corporate": 
        e = 65; 
        o = "Designer Velvet Pantsuit"; 
        op = "Smart icebreaker trivia with bilingual welcome"; 
        d = "4 Hours"; 
        break;
      case "concert": 
        e = 90; 
        o = "Sequin Bomber Jacket and Boots"; 
        op = "Synchronized smartphone light up and crowd wave"; 
        d = "2.5 Hours"; 
        break;
      case "private": 
        e = 72; 
        o = "High fashion Cocktail Dress"; 
        op = "Personalized roast and toast of the hosts"; 
        d = "3 Hours"; 
        break;
      default: 
        e = 80; 
        o = "Royal Lehenga and Statement Jewelry"; 
        op = "Groom vs Bride interactive dance kickoff"; 
        d = "3.5 Hours";
    }

    if (vibe === "elegant") { 
      e -= 8; 
      if (evt === "wedding") o = "Pastel Banarasi Silk Saree"; 
    }
    if (vibe === "party") { 
      e += 10; 
      if (evt === "wedding") op = "Dhol beats entry with couple grand arrival dance"; 
    }
    
    if (guests > 1000) e += 5;
    if (guests < 100) e -= 5;
    
    setEnergy(Math.min(100, Math.max(45, e)));
    setOutfit(o); 
    setOpener(op); 
    setDur(d);
  }, [evt, guests, vibe]);

  const lockIn = () => {
    window.dispatchEvent(new CustomEvent("prefillBooking", { detail: { eventType: evt, guests, vibe, opener } }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="planner" className="relative w-full py-24 sm:py-32 bg-[#FBF9F6] text-[#2D2A26] border-t border-[#E5E0D8] selection:bg-[#2D2A26] selection:text-[#FBF9F6]">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-[#E5E0D8] pb-12">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-6">
              Interactive Tool
            </span>
            <h2 className="text-5xl sm:text-6xl font-serif text-[#1A1816] leading-[1.1] tracking-tight">
              Build your <br className="hidden md:block" />
              <span className="italic font-light text-[#A39A8F]">event vibe.</span>
            </h2>
          </div>
          <p className="text-[#59544D] text-sm font-light max-w-xs leading-[1.8]">
            Select your parameters. The engine computes the ideal stage strategy and aesthetic in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 border border-[#E5E0D8] bg-[#FBF9F6]">
          
          {/* Editor Controls */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col gap-12 lg:border-r border-[#E5E0D8]">
            
            <div className="flex flex-col gap-6">
              <span className="text-[9px] font-bold text-[#8C857B] tracking-[0.2em] uppercase">
                01 . Event Format
              </span>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-[#E5E0D8]">
                {EVENTS.map((t) => (
                  <button 
                    key={t.id} 
                    onClick={() => setEvt(t.id)} 
                    className={`py-4 px-4 text-[9px] font-bold tracking-[0.2em] uppercase transition-colors duration-500 border-b lg:border-b-0 lg:border-r border-[#E5E0D8] last:border-r-0 ${
                      evt === t.id 
                        ? "bg-[#2D2A26] text-[#FBF9F6]" 
                        : "bg-transparent text-[#8C857B] hover:bg-[#F4F0EA] hover:text-[#2D2A26]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-[#8C857B] tracking-[0.2em] uppercase">
                  02 . Guest Count
                </span>
                <span className="text-xl font-serif text-[#1A1816]">
                  {guests}
                </span>
              </div>
              <div className="relative w-full h-[1px] bg-[#D1CCC4]">
                <div 
                  className="absolute top-0 left-0 h-[2px] bg-[#1A1816] -translate-y-[0.5px] transition-all duration-300"
                  style={{ width: `${(guests / 5000) * 100}%` }}
                />
                <input 
                  type="range" 
                  min="50" 
                  max="5000" 
                  step="50" 
                  value={guests} 
                  onChange={(e) => setGuests(+e.target.value)} 
                  className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-0 cursor-pointer h-8 z-10" 
                />
                <div 
                  className="absolute top-1/2 w-3 h-3 bg-[#1A1816] border-2 border-[#FBF9F6] -translate-y-1/2 -translate-x-1/2 pointer-events-none transition-all duration-300 z-0"
                  style={{ left: `${(guests / 5000) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] font-bold tracking-[0.2em] text-[#D1CCC4]">
                <span>50</span>
                <span>5000</span>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <span className="text-[9px] font-bold text-[#8C857B] tracking-[0.2em] uppercase">
                03 . Stage Energy
              </span>
              <div className="grid grid-cols-3 gap-0 border border-[#E5E0D8]">
                {VIBES.map((v) => (
                  <button 
                    key={v.id} 
                    onClick={() => setVibe(v.id)} 
                    className={`py-4 px-2 text-[9px] font-bold tracking-[0.2em] uppercase transition-colors duration-500 border-r border-[#E5E0D8] last:border-r-0 ${
                      vibe === v.id 
                        ? "bg-[#E5E0D8] text-[#1A1816]" 
                        : "bg-transparent text-[#8C857B] hover:bg-[#F4F0EA]"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Computed Manifest */}
          <div className="lg:col-span-5 bg-[#F4F0EA] p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            
            <div className="flex flex-col gap-10">
              <div className="flex justify-between items-end border-b border-[#D1CCC4] pb-6">
                <span className="text-[10px] font-bold text-[#1A1816] tracking-[0.2em] uppercase">
                  Live Manifest
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2D2A26] animate-pulse" />
                  <span className="text-[9px] font-bold text-[#8C857B] tracking-[0.2em] uppercase">
                    Syncing
                  </span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-[9px] font-bold text-[#8C857B] tracking-[0.2em] uppercase">
                    Computed Energy
                  </span>
                  <span className="text-2xl font-serif text-[#1A1816]">
                    {energy}%
                  </span>
                </div>
                <div className="w-full h-[1px] bg-[#D1CCC4] relative">
                  <div 
                    className="absolute top-0 left-0 h-[2px] -translate-y-[0.5px] bg-[#1A1816] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" 
                    style={{ width: `${energy}%` }} 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8">
                <div>
                  <span className="text-[9px] font-bold text-[#8C857B] tracking-[0.2em] uppercase block mb-2">
                    Curated Wardrobe
                  </span>
                  <p className="text-[#1A1816] text-sm font-medium">
                    {outfit}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-[#8C857B] tracking-[0.2em] uppercase block mb-2">
                    Pacing and Duration
                  </span>
                  <p className="text-[#1A1816] text-sm font-medium">
                    {dur}
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-[#D1CCC4]">
                <span className="text-[9px] font-bold text-[#8C857B] tracking-[0.2em] uppercase block mb-4">
                  Opening Sequence
                </span>
                <p className="text-[#1A1816] text-lg font-serif italic leading-relaxed">
                  &ldquo;{opener}&rdquo;
                </p>
              </div>
            </div>

            <button 
              onClick={lockIn} 
              className="w-full mt-12 py-5 bg-[#2D2A26] text-[#FBF9F6] font-bold text-[10px] tracking-[0.2em] uppercase transition-transform duration-300 hover:scale-[0.98]"
            >
              Apply to Booking
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}