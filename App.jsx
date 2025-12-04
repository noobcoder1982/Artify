import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Instagram, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

/**
 * Artify Studios - Single File React Portfolio
 * * Tech Stack: React, Tailwind CSS, GSAP (via CDN injection)
 * Design: Swiss Style, Hybrid Typography
 */

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cursorRef = useRef(null);
  
  // Color Palette based on Logo
  const colors = {
    bg: '#fdfbf6', // Cream/Beige
    text: '#1a1a1a',
    cyan: '#00aeef',
    yellow: '#fff200',
    orange: '#f7941d',
    red: '#ed1c24',
    darkBlue: '#005c99'
  };

  // Inject GSAP and Fonts
  useEffect(() => {
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });
    };

    const loadAssets = async () => {
      // Load Google Fonts
      const link = document.createElement('link');
      link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=La+Belle+Aurore&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap";
      link.rel = "stylesheet";
      document.head.appendChild(link);

      try {
        if (!window.gsap) {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js');
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js');
        }
        
        // Wait a bit for fonts
        setTimeout(() => {
          setIsLoading(false);
        }, 1500);

      } catch (err) {
        console.error("Failed to load GSAP", err);
        setIsLoading(false); // Fallback
      }
    };

    loadAssets();
  }, []);

  // Initialize Animations after loading
  useEffect(() => {
    if (!isLoading && window.gsap) {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Intro Animation
      const tl = gsap.timeline();
      tl.from(".hero-text-char", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        ease: "power4.out",
        filter: "blur(10px)" // Blur reveal
      })
      .from(".hero-sub", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.5");

      // Scroll Triggers for Sections
      gsap.utils.toArray('.reveal-section').forEach(section => {
        gsap.fromTo(section, 
          { opacity: 0, y: 50, filter: "blur(5px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
            }
          }
        );
      });

      // Service List Animation
      gsap.utils.toArray('.service-item').forEach((item, i) => {
        gsap.from(item, {
          x: -50,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
          }
        });
      });
    }
  }, [isLoading]);

  // Custom Cursor Logic
  useEffect(() => {
    const onMouseMove = (e) => {
      if (cursorRef.current) {
        // UPDATED: Added translate(-50%, -50%) to keep cursor centered on mouse
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  // Component Helpers
  const SplitText = ({ text, className = "" }) => {
    return (
      <span className={`inline-block ${className}`}>
        {text.split("").map((char, i) => (
          <span key={i} className="hero-text-char inline-block whitespace-pre">
            {char}
          </span>
        ))}
      </span>
    );
  };

  const NavLink = ({ to, label, number }) => (
    <button 
      onClick={() => {
        setIsMenuOpen(false);
        document.getElementById(to)?.scrollIntoView({ behavior: 'smooth' });
      }}
      className="group flex items-center gap-4 text-4xl md:text-6xl font-bold uppercase tracking-tighter hover:text-[#00aeef] transition-colors duration-300"
    >
      <span className="text-sm md:text-lg font-normal text-gray-400 font-mono">({number})</span>
      <span className="italic-hover">{label}</span>
    </button>
  );

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#fdfbf6]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-[#00aeef] border-t-[#fff200] border-r-[#ed1c24] rounded-full animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold text-xs tracking-widest">
            ARTIFY
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#fdfbf6] text-[#1a1a1a] font-['Inter'] overflow-x-hidden selection:bg-[#fff200] selection:text-black cursor-none`}>
      
      {/* Custom Cursor - UPDATED: bg-white for visibility in difference mode, removed transition for snappiness */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-6 h-6 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference"
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full p-6 md:p-10 flex justify-between items-center z-40 mix-blend-difference text-[#fdfbf6]">
        <div className="font-bold text-2xl tracking-tighter z-50 uppercase">
          Artify<span className="text-[#00aeef]">.</span>
        </div>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="z-50 hover:scale-110 transition-transform"
        >
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </nav>

      {/* Full Screen Menu */}
      <div className={`fixed inset-0 bg-[#1a1a1a] text-[#fdfbf6] z-30 flex flex-col justify-center px-10 md:px-24 transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="space-y-4">
          <NavLink to="home" label="Home" number="01" />
          <NavLink to="work" label="Work" number="02" />
          <NavLink to="services" label="Services" number="03" />
          <NavLink to="about" label="About" number="04" />
          <NavLink to="contact" label="Contact" number="05" />
        </div>
        <div className="absolute bottom-10 left-10 md:left-24 text-gray-500 font-mono text-xs">
          © 2024 Artify Studios<br />
          Punjab, India
        </div>
      </div>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex flex-col justify-center px-6 md:px-20 relative pt-20">
          <div className="absolute top-1/4 right-[10%] w-64 h-64 rounded-full bg-[#fff200] blur-[80px] opacity-40 animate-pulse"></div>
          <div className="absolute bottom-1/4 left-[5%] w-72 h-72 rounded-full bg-[#00aeef] blur-[100px] opacity-30"></div>

          <div className="relative z-10">
            <h2 className="hero-sub font-mono text-sm md:text-base text-gray-500 mb-4 tracking-widest uppercase">
              Graphic Design Studio
            </h2>
            <h1 className="text-6xl md:text-9xl font-extrabold leading-[0.9] tracking-tighter mb-6">
              <div className="overflow-hidden">
                <SplitText text="ARTIFY" />
              </div>
              <div className="overflow-hidden flex items-baseline gap-4">
                <span className="font-['Playfair_Display'] italic font-normal text-5xl md:text-8xl text-[#ed1c24] transform translate-y-1">Studios</span>
              </div>
            </h1>
            
            <div className="mt-12 max-w-xl hero-sub">
              <p className="text-xl md:text-2xl leading-relaxed">
                <span className="font-['La_Belle_Aurore'] text-4xl text-[#00aeef]">Mukul Chhabra</span> presents a design experience tailored to your brand.
              </p>
              <div className="mt-8 flex items-center gap-2">
                 <div className="h-[2px] w-12 bg-black"></div>
                 <p className="italic font-medium text-lg">"Your vision, our creativity"</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 right-10 animate-bounce">
            <ArrowRight className="transform rotate-90" />
          </div>
        </section>

        {/* Services Section - Swiss Grid */}
        <section id="services" className="py-24 px-6 md:px-20 bg-white">
          <div className="reveal-section border-t-2 border-black pt-6 mb-16 flex flex-col md:flex-row justify-between items-start">
            <h2 className="text-4xl font-bold uppercase tracking-tight mb-4 md:mb-0">What We Do</h2>
            <p className="md:max-w-xs text-gray-500 font-mono text-sm">
              Precision meets creativity. We offer a full suite of branding services designed to make you stand out.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {[
              { id: '01', title: 'Logo Designer', desc: 'Crafting memorable identities that stick.' },
              { id: '02', title: 'Business Cards', desc: 'First impressions that last forever.' },
              { id: '03', title: 'Flyers', desc: 'Tangible marketing with impact.' },
              { id: '04', title: 'Social Media', desc: 'Engaging posts for the digital age.' },
              { id: '05', title: 'Banners', desc: 'Large format designs that turn heads.' },
              { id: '06', title: 'Brochures', desc: 'Detailed storytelling for your products.' }
            ].map((service) => (
              <div key={service.id} className="service-item group relative pl-6 border-l border-gray-200 hover:border-[#fff200] transition-colors duration-300">
                <span className="absolute -left-[9px] top-0 text-xs font-mono bg-white py-1 text-gray-400 group-hover:text-black transition-colors">{service.id}</span>
                <h3 className="text-3xl font-bold mb-2 group-hover:text-[#00aeef] transition-colors">{service.title}</h3>
                <p className="text-gray-600 font-serif italic">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Portfolio / Work - Placeholder Grid */}
        <section id="work" className="py-24 px-6 md:px-20 bg-[#1a1a1a] text-[#fdfbf6]">
          <div className="reveal-section flex items-end gap-6 mb-16">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Selected <span className="font-['Playfair_Display'] italic font-normal text-[#fff200]">Work</span></h2>
            <div className="h-[2px] bg-white flex-grow mb-4 opacity-30"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Placeholder 1 */}
            <div className="group reveal-section cursor-pointer">
              <div className="w-full aspect-[4/3] bg-gray-800 relative overflow-hidden mb-4">
                <div className="absolute inset-0 bg-[#00aeef] opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-mono text-sm uppercase border border-dashed border-gray-600 m-4">
                  [ Insert Project Image 1 Here ]
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-bold">Brand Identity</h3>
                <span className="text-gray-500 text-sm">2024</span>
              </div>
            </div>

            {/* Placeholder 2 */}
            <div className="group reveal-section cursor-pointer md:mt-24">
              <div className="w-full aspect-[3/4] bg-gray-800 relative overflow-hidden mb-4">
                <div className="absolute inset-0 bg-[#fff200] opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-mono text-sm uppercase border border-dashed border-gray-600 m-4">
                  [ Insert Project Image 2 Here ]
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-bold">Social Campaign</h3>
                <span className="text-gray-500 text-sm">2023</span>
              </div>
            </div>

             {/* Placeholder 3 */}
             <div className="group reveal-section cursor-pointer">
              <div className="w-full aspect-square bg-gray-800 relative overflow-hidden mb-4">
                <div className="absolute inset-0 bg-[#ed1c24] opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-mono text-sm uppercase border border-dashed border-gray-600 m-4">
                  [ Insert Project Image 3 Here ]
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-bold">Editorial Layout</h3>
                <span className="text-gray-500 text-sm">2024</span>
              </div>
            </div>
            
             {/* Placeholder 4 */}
             <div className="group reveal-section cursor-pointer md:mt-24">
              <div className="w-full aspect-video bg-gray-800 relative overflow-hidden mb-4">
                <div className="absolute inset-0 bg-[#00aeef] opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-mono text-sm uppercase border border-dashed border-gray-600 m-4">
                  [ Insert Project Image 4 Here ]
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-bold">Packaging</h3>
                <span className="text-gray-500 text-sm">2024</span>
              </div>
            </div>
          </div>
        </section>

        {/* About & Video Editor Info */}
        <section id="about" className="py-24 px-6 md:px-20 bg-[#fdfbf6]">
           <div className="reveal-section max-w-4xl mx-auto text-center mb-24">
             <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
               We believe design is intelligence made <span className="text-[#00aeef] font-['Playfair_Display'] italic">visible</span>.
             </h2>
             <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
               Based in Bathinda, Artify Studios is led by Mukul Chhabra. We blend Swiss precision with vibrant Indian creativity to deliver designs that don't just look good—they work.
             </p>
           </div>
        </section>

        {/* Footer / Contact */}
        <footer id="contact" className="bg-[#1a1a1a] text-white pt-24 pb-12 px-6 md:px-20 relative overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#00aeef] via-[#fff200] to-[#ed1c24]"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
            <div className="reveal-section">
              <h3 className="text-gray-500 font-mono text-sm mb-4">ADDRESS</h3>
              <address className="not-italic text-lg leading-relaxed">
                #5351, Street No. 6<br/>
                Shakti Nagar, Phase 4<br/>
                Bathinda - 151001<br/>
                Punjab, India
              </address>
            </div>

            <div className="reveal-section">
              <h3 className="text-gray-500 font-mono text-sm mb-4">CONTACT</h3>
              <div className="flex flex-col gap-2 text-lg">
                <a href="tel:+918000004397" className="hover:text-[#fff200] transition-colors">+91 80000 - 04397</a>
                <a href="mailto:artifystudio07@gmail.com" className="hover:text-[#fff200] transition-colors">artifystudio07@gmail.com</a>
              </div>
            </div>

            <div className="reveal-section">
              <h3 className="text-gray-500 font-mono text-sm mb-4">SOCIAL</h3>
              <a 
                href="https://instagram.com/artify_studios07" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-lg hover:text-[#ed1c24] transition-colors group"
              >
                <Instagram size={20} />
                <span>@artify_studios07</span>
                <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
              </a>
            </div>
            
            <div className="reveal-section">
              <h3 className="text-gray-500 font-mono text-sm mb-4">INQUIRY</h3>
              <p className="text-2xl font-['Playfair_Display'] italic">
                Let's create something <span className="text-[#fff200]">extraordinary</span>.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Artify Studios. All Rights Reserved.</p>
            <p className="mt-2 md:mt-0 font-mono">Designed by Artify</p>
          </div>
          
          {/* Big Background Text */}
          <div className="absolute bottom-[-5%] left-1/2 transform -translate-x-1/2 text-[15vw] font-bold text-white opacity-[0.03] whitespace-nowrap pointer-events-none select-none">
            ARTIFY STUDIOS
          </div>
        </footer>
      </main>

      {/* Styles for utility classes that might not be in Tailwind default */}
      <style>{`
        .hero-text-char {
          will-change: transform, opacity, filter;
        }
        .italic-hover:hover {
          font-style: italic;
          font-family: 'Playfair Display', serif;
        }
      `}</style>
    </div>
  );
};

export default App;