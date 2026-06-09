"use client";

import { useEffect, useState } from "react";

const REVIEWS = [
  { quote: "Anjali hosted our leadership summit in Mumbai. She handled a sudden AV failure so smoothly that the 800 delegates thought it was planned. She kept the room engaged for four straight hours. Absolutely phenomenal.", name: "Sneha Sen", role: "Director of Marketing", org: "TechNexus Systems" },
  { quote: "Our Pune sangeet night was the talk of the family for months — ALL because of Anjali. She got my 70-year-old grandmother to join the dance-off. The bride vs groom battle she hosted was legendary.", name: "Rohan & Riya Deshmukh", role: "Newlywed Couple", org: "Sangeet Night, Pune" },
  { quote: "We've worked with dozens of emcees for our festivals. Anjali is in a different league. She reads the crowd's pulse and adjusts in real-time. She held 4,000 people's attention between sets. Remarkable.", name: "Kabir Mehta", role: "Managing Director", org: "VibeCraft Events" },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setShow(false);
      setTimeout(() => { setIdx((p) => (p + 1) % REVIEWS.length); setShow(true); }, 350);
    }, 7000);
    return () => clearInterval(t);
  }, [idx]);

  const go = (dir: number) => {
    setShow(false);
    setTimeout(() => { setIdx((p) => (p + dir + REVIEWS.length) % REVIEWS.length); setShow(true); }, 350);
  };

  return (
    <section id="testimonials" className="w-full py-24 sm:py-32 px-6 md:px-12 lg:px-20 bg-gradient-to-br from-pink via-pink-soft to-lavender relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[length:20px_20px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span className="text-white/70 text-xs font-bold tracking-[0.2em] uppercase">What They Say</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display text-white leading-tight">Genuine <span className="italic">love</span> from the stage</h2>
        </div>

        <div className={`transition-all duration-400 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <div className="text-center">
            <span className="text-6xl font-display text-white/20 leading-none select-none">"</span>
            <blockquote className="text-lg sm:text-xl text-white font-display italic leading-relaxed -mt-4">{REVIEWS[idx].quote}</blockquote>
          </div>
          <div className="mt-8 flex flex-col items-center gap-1">
            <span className="text-white text-sm font-bold">{REVIEWS[idx].name}</span>
            <span className="text-white/60 text-xs">{REVIEWS[idx].role} — {REVIEWS[idx].org}</span>
          </div>
        </div>

        <div className="mt-10 flex justify-center items-center gap-6">
          <button onClick={() => go(-1)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:bg-white/10 transition-all cursor-pointer">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <div className="flex gap-2.5">
            {REVIEWS.map((_, i) => (
              <button key={i} onClick={() => { setShow(false); setTimeout(() => { setIdx(i); setShow(true); }, 350); }} className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${i === idx ? "w-6 bg-white" : "w-2 bg-white/30 hover:bg-white/50"}`} />
            ))}
          </div>
          <button onClick={() => go(1)} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:bg-white/10 transition-all cursor-pointer">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
