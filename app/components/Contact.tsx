"use client";

import { useEffect, useState } from "react";

interface Form { 
  name: string; 
  email: string; 
  date: string; 
  location: string; 
  eventType: string; 
  guests: number; 
  vibe: string; 
  message: string; 
}

export default function Contact() {
  const [form, setForm] = useState<Form>({ 
    name: "", 
    email: "", 
    date: "", 
    location: "pune", 
    eventType: "wedding", 
    guests: 300, 
    vibe: "energetic", 
    message: "" 
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      const d = e.detail;
      setForm((p) => ({ 
        ...p, 
        eventType: d.eventType, 
        guests: d.guests, 
        vibe: d.vibe, 
        message: `Vibe Plan applied. ${d.vibe} energy with custom opener: ${d.opener}` 
      }));
      setPrefilled(true);
      setTimeout(() => setPrefilled(false), 5000);
    };
    window.addEventListener("prefillBooking", handler);
    return () => window.removeEventListener("prefillBooking", handler);
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: name === "guests" ? +value : value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitting(true);
    setTimeout(() => { 
      setSubmitting(false); 
      setSuccess(true); 
    }, 1500);
  };

  const inputClasses = "w-full px-5 py-4 bg-[#FCFBFA] border border-[#EAE5F0] rounded-sm text-sm text-[#1A1523] placeholder:text-[#8B8398]/50 focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] transition-all rounded-none appearance-none";
  const labelClasses = "text-[9px] font-bold text-[#8B8398] tracking-[0.2em] uppercase mb-2 block";

  return (
    <section id="contact" className="relative w-full py-24 sm:py-32 bg-[#FCFBFA] text-[#1A1523] border-t border-[#EAE5F0] selection:bg-[#C5A059] selection:text-[#FCFBFA]">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#C5A059] uppercase block mb-6">
                Management Team
              </span>
              <h2 className="text-5xl sm:text-6xl font-serif text-[#1A1523] leading-[1.1] tracking-tight mb-8">
                Secure your <br />
                <span className="italic font-light text-[#8B8398]">stage date.</span>
              </h2>
              <p className="text-[#8B8398] text-sm font-medium leading-[1.8] max-w-sm">
                Submit your event parameters. The management team evaluates all inquiries and coordinates directly to ensure absolute alignment.
              </p>
            </div>

            <div className="hidden lg:flex flex-col gap-6 mt-24 pt-12 border-t border-[#EAE5F0]">
              <div>
                <span className="text-[9px] font-bold tracking-[0.2em] text-[#8B8398] uppercase block mb-1">
                  Direct Line
                </span>
                <span className="text-[#1A1523] text-sm font-semibold tracking-wide">
                  bookings@anchoranjali.com
                </span>
              </div>
              <div>
                <span className="text-[9px] font-bold tracking-[0.2em] text-[#8B8398] uppercase block mb-1">
                  Response Window
                </span>
                <span className="text-[#1A1523] text-sm font-semibold tracking-wide">
                  Within four business hours
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            
            {prefilled && (
              <div className="absolute -top-16 left-0 w-full p-4 bg-[#1A1523] flex items-center justify-between z-10 animate-[fadeIn_0.3s_ease-out]">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse" />
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#C5A059] uppercase">
                    Vibe Manifest Synced
                  </span>
                </div>
                <button onClick={() => setPrefilled(false)} className="text-[#8B8398] hover:text-[#FCFBFA] text-[10px] uppercase font-bold tracking-widest cursor-pointer transition-colors">
                  Clear
                </button>
              </div>
            )}

            <div className="bg-[#FCFBFA] border border-[#EAE5F0] p-8 sm:p-12 lg:p-16 shadow-[0_20px_40px_rgba(26,21,35,0.02)]">
              {!success ? (
                <form onSubmit={onSubmit} className="flex flex-col gap-8">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label className={labelClasses}>Primary Contact</label>
                      <input required type="text" name="name" placeholder="Full Name" value={form.name} onChange={onChange} className={inputClasses} />
                    </div>
                    <div>
                      <label className={labelClasses}>Email Address</label>
                      <input required type="email" name="email" placeholder="hello@company.com" value={form.email} onChange={onChange} className={inputClasses} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label className={labelClasses}>Event Date</label>
                      <input type="date" name="date" value={form.date} onChange={onChange} className={inputClasses} />
                    </div>
                    <div>
                      <label className={labelClasses}>Location</label>
                      <div className="relative">
                        <select name="location" value={form.location} onChange={onChange} className={inputClasses}>
                          <option value="pune">Pune</option>
                          <option value="mumbai">Mumbai</option>
                          <option value="destination">Other City</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#EAE5F0]">
                    <div>
                      <label className={labelClasses}>Format</label>
                      <select name="eventType" value={form.eventType} onChange={onChange} className={inputClasses}>
                        <option value="wedding">Wedding</option>
                        <option value="corporate">Corporate</option>
                        <option value="concert">Concert</option>
                        <option value="private">Private</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClasses}>Guests</label>
                      <input type="number" name="guests" min="10" value={form.guests} onChange={onChange} className={inputClasses} />
                    </div>
                    <div>
                      <label className={labelClasses}>Energy</label>
                      <select name="vibe" value={form.vibe} onChange={onChange} className={inputClasses}>
                        <option value="elegant">Elegant</option>
                        <option value="energetic">High Energy</option>
                        <option value="party">Full Party</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClasses}>Additional Context</label>
                    <textarea name="message" rows={4} placeholder="Describe the vision and key requirements for the stage..." value={form.message} onChange={onChange} className={`${inputClasses} resize-none`} />
                  </div>

                  <button type="submit" disabled={submitting} className="group relative w-full py-5 bg-[#1A1523] text-[#FCFBFA] font-bold text-[10px] tracking-[0.2em] uppercase overflow-hidden rounded-sm disabled:opacity-50 mt-4 cursor-pointer">
                    <span className="relative z-10 transition-colors duration-500">
                      {submitting ? "Transmitting..." : "Submit Inquiry"}
                    </span>
                    <div className="absolute inset-0 bg-[#C5A059] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                  </button>
                  
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-16 gap-8 animate-[fadeIn_0.5s_ease-out]">
                  <div className="w-1 h-16 bg-[#C5A059]" />
                  
                  <div>
                    <h3 className="text-4xl font-serif text-[#1A1523] mb-4">Request Secured.</h3>
                    <p className="text-[#8B8398] text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you <strong className="text-[#1A1523]">{form.name}</strong>. Your event parameters have been registered and routed to the management team.
                    </p>
                  </div>

                  <div className="w-full max-w-sm border border-[#EAE5F0] bg-[#FCFBFA] p-6 text-left">
                    <span className="text-[9px] font-bold tracking-[0.2em] text-[#8B8398] uppercase block mb-4">
                      Manifest Summary
                    </span>
                    <div className="flex flex-col gap-3 text-xs text-[#1A1523] font-medium tracking-wide">
                      <div className="flex justify-between border-b border-[#EAE5F0] pb-2">
                        <span className="text-[#8B8398]">Date</span>
                        <span>{form.date || "Pending"}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#EAE5F0] pb-2">
                        <span className="text-[#8B8398]">Location</span>
                        <span className="capitalize">{form.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8B8398]">Energy Profile</span>
                        <span className="capitalize">{form.vibe}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => { 
                      setSuccess(false); 
                      setForm({ name: "", email: "", date: "", location: "pune", eventType: "wedding", guests: 300, vibe: "energetic", message: "" }); 
                    }} 
                    className="text-[9px] font-bold tracking-[0.2em] text-[#C5A059] uppercase hover:text-[#1A1523] transition-colors mt-4 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}