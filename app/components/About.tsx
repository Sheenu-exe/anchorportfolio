"use client";

import { useState } from "react";

const MILESTONES = [
  { 
    num: "01", 
    title: "The First Stage", 
    year: "2018", 
    text: "Stepped onto a university stage in Pune and discovered an electric connection with the audience. That single moment ignited everything." 
  },
  { 
    num: "02", 
    title: "Professional Certification", 
    year: "2019", 
    text: "Trained in voice modulation, crowd psychology, and event flow scripting at a premier academy in Mumbai." 
  },
  { 
    num: "03", 
    title: "Dual City Queen", 
    year: "2021", 
    text: "Became the preferred anchor for luxury wedding planners and corporate tech summits across both regions." 
  },
  { 
    num: "04", 
    title: "Super Hero Award", 
    year: "2024", 
    text: "Honored with national recognition for outstanding stage presence captivating audiences of five thousand and beyond." 
  },
];

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="relative w-full py-24 sm:py-32 bg-[#FBF9F6] text-[#2D2A26] border-t border-[#E5E0D8] selection:bg-[#2D2A26] selection:text-[#FBF9F6]">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Header */}
        <div className="w-full flex flex-col md:flex-row md:items-end justify-between border-b border-[#E5E0D8] pb-12 mb-16 gap-6">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-6">
              Her Story
            </span>
            <h2 className="text-5xl sm:text-6xl font-serif text-[#1A1816] leading-[1.1] tracking-tight">
              From a spark to the <br />
              <span className="italic font-light text-[#A39A8F]">brightest stage.</span>
            </h2>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 mb-24">
          
          {/* Biography Text */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <p className="text-[#59544D] text-lg sm:text-xl leading-[1.6] font-light">
              For Anjali, hosting is not about reading a script it is about <strong className="text-[#1A1816] font-medium">designing the emotional arc of an entire room</strong>. Whether bridging cultural differences at a bilingual gala or conducting an impromptu celebration, she commands the energy with absolute precision.
            </p>
            <p className="text-[#59544D] text-base leading-[1.8] font-light">
              With over 500 stages completed from intimate fifty person dinners to massive arenas she brings genuine connection to every show. Fluent in <strong className="text-[#1A1816] font-medium">English, Hindi and Marathi</strong>, she is always armed with a sharp wit and undeniable presence.
            </p>
            
            <div className="flex flex-wrap gap-3 mt-4">
              {["Trilingual Hosting", "Crowd Psychology", "Live Improvisation", "Custom Scripting", "Premium Styling", "Massive Crowd Control"].map((tag) => (
                <span 
                  key={tag} 
                  className="px-5 py-2.5 border border-[#D1CCC4] text-[9px] font-bold tracking-[0.2em] text-[#59544D] uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Award Editorial Block */}
          <div className="lg:col-span-5">
            <div className="border border-[#E5E0D8] bg-[#F4F0EA] p-10 relative h-full flex flex-col justify-between group">
              <div className="absolute top-0 left-0 w-full h-1 bg-[#2D2A26] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#8C857B] uppercase mb-6 block">
                  National Recognition
                </span>
                <h3 className="text-3xl font-serif text-[#1A1816] mb-5">
                  Super Hero Award
                </h3>
                <p className="text-[#59544D] text-sm leading-relaxed">
                  Honored for outstanding stage presence and flawless audience connection. Acknowledged as one of the youngest talents to receive this distinction globally.
                </p>
              </div>

              <div className="flex justify-between items-center pt-8 mt-8 border-t border-[#D1CCC4] text-[10px] font-bold text-[#2D2A26] tracking-[0.2em] uppercase">
                <span>National Expo</span>
                <span>Honoree</span>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Timeline */}
        <div className="w-full">
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#8C857B] uppercase block mb-10 text-center lg:text-left">
            The Journey
          </span>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-[#E5E0D8]">
            {MILESTONES.map((milestone, i) => (
              <button 
                key={i} 
                onClick={() => setActive(i)} 
                className={`relative text-left p-8 border-b lg:border-b-0 lg:border-r border-[#E5E0D8] last:border-r-0 transition-colors duration-500 group ${
                  active === i ? "bg-[#F4F0EA]" : "hover:bg-[#F4F0EA]/50"
                }`}
              >
                <div 
                  className={`absolute top-0 left-0 w-full h-0.5 transition-colors duration-500 ${
                    active === i ? "bg-[#2D2A26]" : "bg-transparent group-hover:bg-[#D1CCC4]"
                  }`} 
                />
                
                <div className="flex items-end justify-between mb-8">
                  <span className={`text-4xl font-serif leading-none ${
                    active === i ? "text-[#1A1816]" : "text-[#D1CCC4]"
                  }`}>
                    {milestone.num}
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#8C857B] uppercase">
                    {milestone.year}
                  </span>
                </div>
                
                <h4 className="text-base font-semibold text-[#1A1816] mb-3 tracking-wide">
                  {milestone.title}
                </h4>
                <p className={`text-sm leading-relaxed transition-colors duration-500 ${
                  active === i ? "text-[#59544D]" : "text-[#8C857B]"
                }`}>
                  {milestone.text}
                </p>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}