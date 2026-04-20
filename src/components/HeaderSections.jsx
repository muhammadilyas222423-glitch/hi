import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, ArrowRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 rounded-full px-6 py-3 flex items-center justify-between w-[90%] max-w-6xl ${scrolled ? 'glass-nav shadow-lg' : 'bg-transparent text-white'}`}>
      <div className="flex items-center gap-3">
        <img src="/assets/logo.svg" alt="Hörburger / Engel Installationen" className="h-8" />
      </div>
      
      <div className="hidden md:flex items-center gap-8 font-sans font-medium text-sm">
        <a href="#leistungen" className="hover:-translate-y-px transition-transform">Leistungen</a>
        <a href="#projekte" className="hover:-translate-y-px transition-transform">Projekte</a>
        <a href="#uber-uns" className="hover:-translate-y-px transition-transform">Über uns</a>
        <a href="#kontakt" className="hover:-translate-y-px transition-transform">Kontakt</a>
      </div>

      <a href="#kontakt" className="bg-brand-amber text-white px-6 py-2 rounded-full font-sans font-medium text-sm magnetic-hover shadow-lg">
        Beratung anfragen
      </a>
    </nav>
  );
};

export const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-element', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.2
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-[100dvh] w-full overflow-hidden bg-brand-navy">
      <div className="absolute inset-0">
        <img 
          src="/assets/imgi_5_Quadrat-Startseite-Industrie-2.jpg" 
          alt="Modern Home Renovation" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/90 via-brand-navy/55 to-transparent"></div>
      </div>

      <div className="relative h-full container mx-auto px-6 flex items-end pb-24 md:pb-32">
        <div className="w-full flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-2xl">
            <p className="hero-element font-mono text-brand-amber text-xs tracking-widest uppercase mb-4">
              Österreich · Heizung · Sanitär · Renovierung · Seit 1939
            </p>
            <h1 className="hero-element font-outfit text-white text-[clamp(3.5rem,7vw,6.5rem)] leading-[1.05] tracking-tight mb-2">
              Ihr Zuhause.<br/>Neu gedacht.
            </h1>
            <h2 className="hero-element font-serif italic text-brand-cream/80 text-[clamp(2.5rem,5vw,5.5rem)] mb-6">
              Perfekt installiert — in Zeit und Budget.
            </h2>
            <p className="hero-element font-sans text-brand-cream/70 text-lg max-w-[500px] mb-8 leading-relaxed">
              Hörburger / Engel Installationen — Ihr zertifizierter Partner für Heizung, Sanitär und Renovierung. Seit 85 Jahren das Vertrauen österreichischer Hausbesitzer.
            </p>
            <div className="hero-element flex flex-col sm:flex-row gap-4">
              <a href="#kontakt" className="bg-brand-amber text-white px-8 py-4 rounded-full font-sans font-medium text-center magnetic-hover shadow-lg shadow-brand-amber/20 flex items-center justify-center gap-2">
                Kostenlose Beratung anfragen <ArrowRight size={18} />
              </a>
              <a href="tel:+430000000" className="border border-brand-cream/40 text-white px-8 py-4 rounded-full font-sans font-medium text-center hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <Phone size={18} /> Jetzt anrufen
              </a>
            </div>
          </div>

          <div className="hero-element hidden lg:flex flex-col gap-3 glass-card rounded-[1.5rem] p-6 w-80">
            <div className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-brand-trust" size={20} />
              <span className="font-sans font-medium">85+ Jahre Erfahrung</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-brand-trust" size={20} />
              <span className="font-sans font-medium">10.000+ zufriedene Kunden</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-brand-trust" size={20} />
              <span className="font-sans font-medium">Zertifizierter Meisterbetrieb</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const TrustStrip = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trust-num', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
        },
        textContent: 0,
        duration: 2,
        ease: "power2.out",
        snap: { textContent: 1 },
        stagger: 0.1
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-brand-navy py-10 border-b border-brand-mist/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-16">
          <div className="text-center md:text-left">
            <p className="font-mono text-brand-amber text-sm tracking-widest uppercase">Seit</p>
            <p className="font-mono text-brand-amber text-2xl">1939</p>
          </div>
          
          <div className="flex items-center gap-6">
            <div>
              <p className="font-outfit text-white text-3xl md:text-4xl"><span className="trust-num">85</span>+</p>
              <div className="w-8 h-px bg-brand-trust my-1"></div>
              <p className="font-sans text-brand-cream/60 text-sm">Jahre Handwerkstradition</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div>
              <p className="font-outfit text-white text-3xl md:text-4xl"><span className="trust-num">10000</span>+</p>
              <div className="w-8 h-px bg-brand-trust my-1"></div>
              <p className="font-sans text-brand-cream/60 text-sm">Abgeschlossene Projekte</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div>
              <p className="font-outfit text-white text-3xl md:text-4xl"><span className="trust-num">98</span>%</p>
              <div className="w-8 h-px bg-brand-trust my-1"></div>
              <p className="font-sans text-brand-cream/60 text-sm">Kundenzufriedenheit</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div>
              <p className="font-outfit text-white text-3xl md:text-4xl">24h</p>
              <div className="w-8 h-px bg-brand-trust my-1"></div>
              <p className="font-sans text-brand-cream/60 text-sm">Notdienst verfügbar</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
