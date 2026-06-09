import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Planner from "./components/Planner";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Dock from "./components/Dock";


function Footer() {
  const socials = [
    { name: "Instagram", link: "#instagram" },
    { name: "LinkedIn", link: "#linkedin" },
    { name: "YouTube", link: "#youtube" },
    { name: "Email", link: "#email" }
  ];

  return (
    <footer className="w-full bg-[#1A1523] text-[#FCFBFA] border-t border-[#C5A059]/20 selection:bg-[#C5A059] selection:text-[#1A1523]">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-24 py-24">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 border-b border-[#FCFBFA]/10 pb-16">
          
          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-bold tracking-[0.3em] text-[#C5A059] uppercase">
              The Final Act
            </span>
            <h3 className="text-5xl lg:text-7xl font-serif text-[#FCFBFA] tracking-tight leading-none">
              ANJALI.
            </h3>
          </div>

          <div className="flex flex-col lg:items-end justify-end gap-12">
            <div className="flex flex-wrap gap-8 lg:gap-12">
              {socials.map((social) => (
                <a 
                  key={social.name} 
                  href={social.link} 
                  className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#8B8398] hover:text-[#C5A059] transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
          
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-6 text-center md:text-left">
          <span className="text-[9px] font-bold tracking-[0.2em] text-[#8B8398] uppercase">
            © 2026 Anchor Anjali. All rights reserved.
          </span>
          <div className="flex gap-4 text-[9px] font-bold tracking-[0.2em] text-[#C5A059] uppercase">
            <span>Pune</span>
            <span className="text-[#8B8398]">/</span>
            <span>Mumbai</span>
            <span className="text-[#8B8398]">/</span>
            <span>Global</span>
          </div>
        </div>
        
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col">
      <Dock />
      <main className="flex-1 w-full">
        {/* Dreamy pastel gradient hero */}
        <Hero />
        {/* Clean white about */}
        <About />
        {/* Soft blush services */}
        <Services />
        {/* Clean white planner */}
        <Planner />
        {/* Lavender-to-blush gallery */}
        <Gallery />
        {/* Pink→Lavender gradient testimonials */}
        <Testimonials />
        {/* Clean white contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer/>
    </div>
  );
}
