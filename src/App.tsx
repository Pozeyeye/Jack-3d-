import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// --- Components ---
const Magnet = ({ children, strength = 3, padding = 150 }: any) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!ref.current) return;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const centerX = left + width / 2; const centerY = top + height / 2;
      const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));
      if (dist < padding) setPosition({ x: (e.clientX - centerX) / strength, y: (e.clientY - centerY) / strength });
      else setPosition({ x: 0, y: 0 });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);
  return (
    <div ref={ref} style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)`, transition: position.x !== 0 ? "transform 0.3s ease-out" : "transform 0.6s ease-in-out" }}>
      {children}
    </div>
  );
};

const ContactButton = () => (
  <button className="px-10 py-3.5 bg-[linear-gradient(123deg,#18011F,7%,#B600A8_37%,#7621B0_72%,#BE4C00_100%)] rounded-full text-white font-medium uppercase tracking-widest text-sm shadow-[0px_4px_4px_rgba(181,1,167,0.25),inset_4px_4px_12px_#7721B1] outline outline-2 outline-white -outline-offset-[3px]">
    Contact Me
  </button>
);

// --- Sections ---
export default function App() {
  const [offset, setOffset] = useState(0);
  const marqueeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectRef = useRef<HTMLElement>(null);

  const { scrollYProgress: aboutProgress } = useScroll({ target: aboutRef, offset: ["start 0.8", "end 0.2"] });
  const { scrollYProgress: projectProgress } = useScroll({ target: projectRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const onScroll = () => { if(marqueeRef.current) setOffset((window.scrollY - marqueeRef.current.offsetTop + window.innerHeight) * 0.3); };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="font-kanit bg-[#0C0C0C] text-[#D7E2EA] selection:bg-white selection:text-black">
      
      {/* 1. HERO */}
      <section className="h-screen flex flex-col justify-between relative overflow-hidden">
        <nav className="flex justify-between px-10 pt-8 uppercase tracking-wider font-medium text-lg lg:text-[1.4rem]">
          {["About", "Price", "Projects", "Contact"].map(l => <a key={l} href="#" className="hover:opacity-70 transition-opacity">{l}</a>)}
        </nav>
        <div className="flex-1 flex flex-col justify-center items-center">
          <motion.h1 initial={{y:40, opacity:0}} animate={{y:0, opacity:1}} className="hero-heading font-black uppercase text-[17.5vw] leading-none tracking-tight whitespace-nowrap z-0">
            Hi, i&apos;m jack
          </motion.h1>
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-10">
            <Magnet>
              <img src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png" className="w-[300px] md:w-[520px]" />
            </Magnet>
          </div>
        </div>
        <div className="flex justify-between items-end px-10 pb-10 z-20">
          <p className="uppercase font-light tracking-wide max-w-[260px] text-[1.4vw] leading-snug">a 3d creator driven by crafting striking and unforgettable projects</p>
          <ContactButton />
        </div>
      </section>

      {/* 2. MARQUEE */}
      <section ref={marqueeRef} className="py-40 flex flex-col gap-3 overflow-hidden">
        {[1, -1].map((dir, i) => (
          <div key={i} className="flex gap-3" style={{ transform: `translateX(${offset * dir}px)`, willChange: 'transform' }}>
            {[1,2,3,4,5,6,1,2,3,4,5,6].map((n, j) => (
              <img key={j} src={`https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif`} className="w-[420px] h-[270px] rounded-2xl object-cover" />
            ))}
          </div>
        ))}
      </section>

      {/* 3. ABOUT */}
      <section ref={aboutRef} className="min-h-screen relative flex flex-col items-center justify-center py-40">
        <h2 className="hero-heading font-black uppercase text-[clamp(3rem,12vw,160px)] mb-20">About Me</h2>
        <div className="max-w-[560px] text-center text-xl leading-relaxed">
          {"With more than five years of experience in design, i focus on branding, web design, and user experience...".split("").map((char, i) => (
            <motion.span key={i} style={{ opacity: useTransform(aboutProgress, [i/100, (i+5)/100], [0.2, 1]) }}>{char}</motion.span>
          ))}
        </div>
        <div className="mt-20"><ContactButton /></div>
      </section>

      {/* 4. SERVICES (WHITE BG) */}
      <section className="bg-white text-black rounded-t-[60px] py-32 px-10">
        <h2 className="font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-20">Services</h2>
        {["3D Modeling", "Rendering", "Motion Design", "Branding", "Web Design"].map((s, i) => (
          <div key={i} className="flex items-center gap-10 border-t border-black/10 py-12 max-w-5xl mx-auto">
            <span className="text-8xl font-black">0{i+1}</span>
            <div>
              <h3 className="text-3xl font-bold uppercase">{s}</h3>
              <p className="opacity-60 text-lg">Detailed creation and high-end execution.</p>
            </div>
          </div>
        ))}
      </section>

      {/* 5. PROJECTS (STACKING) */}
      <section ref={projectRef} className="bg-[#0C0C0C] -mt-14 pt-20 px-10 pb-40 relative">
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-20">Project</h2>
        {[0, 1, 2].map((i) => (
          <div key={i} className="sticky top-24 h-[85vh] flex items-center">
            <motion.div 
              style={{ scale: useTransform(projectProgress, [i * 0.3, 1], [1, 1 - (2-i)*0.05]) }}
              className="w-full h-full bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[60px] p-10 overflow-hidden"
            >
              <h3 className="text-5xl font-black uppercase mb-10">Project 0{i+1}</h3>
              <div className="grid grid-cols-10 gap-4 h-[60%]">
                 <div className="col-span-4 bg-gray-900 rounded-[40px]"></div>
                 <div className="col-span-6 bg-gray-800 rounded-[40px]"></div>
              </div>
            </motion.div>
          </div>
        ))}
      </section>
    </div>
  );
}