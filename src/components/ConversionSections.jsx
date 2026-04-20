import React, { useState } from 'react';

export const CostEstimator = () => {
  const [area, setArea] = useState(120);
  const [type, setType] = useState('Wärmepumpe');
  const [age, setAge] = useState('1980–2000');
  const [currentCost, setCurrentCost] = useState(2400);

  // Simple mock calculation logic for the estimator
  const calculateSavings = () => {
    let savings = currentCost * 0.4;
    if (type !== 'Wärmepumpe') savings = currentCost * 0.2;
    return savings.toFixed(0);
  };

  const calculateCost = () => {
    let base = 8500;
    if (area > 150) base += 3000;
    if (type === 'Wärmepumpe') base += 5000;
    return `${base.toLocaleString('de-AT')} – ${(base + 6000).toLocaleString('de-AT')}`;
  };

  return (
    <section className="bg-brand-navy py-[72px] md:py-[120px]">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center md:text-left">
          <p className="font-mono text-brand-amber text-xs uppercase tracking-widest mb-4">Kostenkalkulator</p>
          <h2 className="font-outfit text-brand-cream text-[clamp(2rem,4vw,3rem)] leading-tight mb-2">Was kostet eine neue Heizung?</h2>
          <h3 className="font-serif italic text-brand-cream/70 text-[clamp(1.8rem,3.5vw,2.7rem)]">Und wann rechnet sie sich?</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Input Panel */}
          <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8">
            <div className="flex flex-col gap-6">
              <div>
                <label className="font-sans text-brand-cream/80 text-sm mb-2 block">Wohnfläche: {area} m²</label>
                <input type="range" min="60" max="300" value={area} onChange={(e) => setArea(Number(e.target.value))} className="w-full accent-brand-amber" />
              </div>
              
              <div>
                <label className="font-sans text-brand-cream/80 text-sm mb-2 block">Heizungstyp</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-brand-navy border border-white/20 rounded-xl p-3 text-brand-cream font-sans focus:outline-none focus:border-brand-amber">
                  <option>Wärmepumpe</option>
                  <option>Gas</option>
                  <option>Pellet</option>
                  <option>Öl</option>
                </select>
              </div>

              <div>
                <label className="font-sans text-brand-cream/80 text-sm mb-2 block">Gebäudealter</label>
                <select value={age} onChange={(e) => setAge(e.target.value)} className="w-full bg-brand-navy border border-white/20 rounded-xl p-3 text-brand-cream font-sans focus:outline-none focus:border-brand-amber">
                  <option>&lt;1980</option>
                  <option>1980–2000</option>
                  <option>2000–2015</option>
                  <option>&gt;2015</option>
                </select>
              </div>

              <div>
                <label className="font-sans text-brand-cream/80 text-sm mb-2 block">Aktueller Verbrauch (€/Jahr)</label>
                <input type="number" value={currentCost} onChange={(e) => setCurrentCost(Number(e.target.value))} className="w-full bg-brand-navy border border-white/20 rounded-xl p-3 text-brand-cream font-sans focus:outline-none focus:border-brand-amber" />
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="bg-brand-amber/10 border border-brand-amber/20 rounded-[2rem] p-8 lg:p-12">
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-sans text-brand-cream/80 mb-2">Geschätzte Investition:</p>
                <p className="font-outfit text-brand-cream text-3xl md:text-4xl lg:text-5xl">€{calculateCost()}</p>
              </div>
              
              <div className="w-full h-px bg-brand-amber/20"></div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-sans text-brand-cream/60 text-sm mb-1">Jährliche Einsparung:</p>
                  <p className="font-outfit text-brand-amber text-xl">~ €{calculateSavings()}</p>
                </div>
                <div>
                  <p className="font-sans text-brand-cream/60 text-sm mb-1">Amortisation:</p>
                  <p className="font-outfit text-brand-cream text-xl">5–8 Jahre</p>
                </div>
                <div className="col-span-2">
                  <p className="font-sans text-brand-cream/60 text-sm mb-1">Verfügbare Förderung:</p>
                  <p className="font-outfit text-brand-trust text-xl">bis zu €4.000</p>
                </div>
              </div>

              <a href="#kontakt" className="mt-4 bg-brand-amber text-white w-full py-4 rounded-full font-sans font-medium text-center magnetic-hover block">
                Genaues Angebot anfragen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CaseStudies = () => {
  return (
    <section id="projekte" className="bg-brand-cream py-[72px] md:py-[120px]">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center md:text-left">
          <p className="font-mono text-brand-amber text-xs uppercase tracking-widest mb-4">Referenzprojekte</p>
          <h2 className="font-outfit text-brand-charcoal text-[clamp(2rem,4vw,3rem)] leading-tight mb-2">Echte Ergebnisse.</h2>
          <h3 className="font-serif italic text-brand-steel text-[clamp(1.8rem,3.5vw,2.7rem)]">Echte Kunden.</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-[0_2px_40px_rgba(26,43,60,0.06)] hover-lift group">
            <div className="h-64 overflow-hidden">
              <img src="/assets/imgi_2_Quadrat-Startseite-Industrie-3.jpg" alt="Projekt 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-8">
              <p className="font-mono text-brand-trust text-xs uppercase mb-3">Projekt #001 · Einfamilienhaus</p>
              <h4 className="font-outfit text-brand-charcoal text-xl mb-4 leading-snug">Familie Wagner, Linz — Heizungstausch Wärmepumpe</h4>
              <p className="font-sans text-brand-charcoal/70 text-sm mb-2">Vorher: €3.800/Jahr Heizkosten (Ölheizung)</p>
              <p className="font-outfit text-brand-trust mb-6">→ Nachher: €1.400/Jahr · <strong>Ersparnis: 63%</strong></p>
              <span className="bg-brand-amber/10 text-brand-amber text-xs font-medium px-3 py-1 rounded-full">Projektdauer: 4 Tage</span>
            </div>
          </div>

          {/* Project 2 */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-[0_2px_40px_rgba(26,43,60,0.06)] hover-lift group">
            <div className="h-64 overflow-hidden">
              <img src="/assets/imgi_3_Quadrat-Startseite-Industrie-4.jpg" alt="Projekt 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-8">
              <p className="font-mono text-brand-trust text-xs uppercase mb-3">Projekt #002 · Komplettsanierung</p>
              <h4 className="font-outfit text-brand-charcoal text-xl mb-4 leading-snug">Familie Bauer, Salzburg — Komplettsanierung Bad 12m²</h4>
              <p className="font-sans text-brand-charcoal/70 text-sm mb-2">Vorher: Altbad 1980er, Schimmel, defekte Armaturen</p>
              <p className="font-outfit text-brand-trust mb-6">→ Nachher: Modernes Designbad, bodenebene Dusche</p>
              <span className="bg-brand-amber/10 text-brand-amber text-xs font-medium px-3 py-1 rounded-full">Fertig in 8 Werktagen</span>
            </div>
          </div>

          {/* Project 3 */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-[0_2px_40px_rgba(26,43,60,0.06)] hover-lift group">
            <div className="h-64 overflow-hidden">
              <img src="/assets/imgi_6_Quadrat-Startseite-Metall-Blech-3.jpg" alt="Projekt 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-8">
              <p className="font-mono text-brand-trust text-xs uppercase mb-3">Projekt #003 · Altbausanierung</p>
              <h4 className="font-outfit text-brand-charcoal text-xl mb-4 leading-snug">Herr Gruber, Wien — Leitungssanierung + Dämmung</h4>
              <p className="font-sans text-brand-charcoal/70 text-sm mb-2">Vorher: 70 Jahre alte Kupferleitungen, Wärmeverlust 35%</p>
              <p className="font-outfit text-brand-trust mb-6">→ Nachher: Vollsanierung Rohrsystem, Wärmedämmung</p>
              <span className="bg-brand-amber/10 text-brand-amber text-xs font-medium px-3 py-1 rounded-full">Wertsteigerung: +12%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const About = () => {
  return (
    <section id="uber-uns" className="bg-brand-navy py-[72px] md:py-[120px] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-brand-amber/30 rounded-[2.5rem] transform -rotate-3"></div>
            <img 
              src="/assets/imgi_4_Quadrat-Startseite-Industrie-1.jpg" 
              alt="Hörburger Team" 
              className="relative w-full h-auto rounded-[2rem] object-cover aspect-[4/5] md:aspect-auto"
            />
            <div className="absolute -bottom-6 -right-6 md:right-8 bg-brand-amber rounded-full px-6 py-4 shadow-xl">
              <p className="font-sans text-white font-medium whitespace-nowrap">Meisterbetrieb seit 1939</p>
            </div>
          </div>

          <div>
            <p className="font-mono text-brand-amber text-xs uppercase tracking-widest mb-4">Über Uns</p>
            <h2 className="font-outfit text-brand-cream text-[clamp(2rem,3.5vw,2.8rem)] leading-tight mb-2">Österreichischer<br/>Familienbetrieb.</h2>
            <h3 className="font-serif italic text-brand-cream/80 text-[clamp(1.6rem,2vw,2rem)] mb-8">Seit 85 Jahren Ihr Zuhause.</h3>
            
            <p className="font-sans text-brand-cream/60 leading-relaxed max-w-[500px] mb-10">
              Hörburger / Engel Installationen wurde gegründet, weil wir glauben: jedes Zuhause verdient Handwerksqualität, die hält. Als österreichischer Familienbetrieb kennen wir unsere Region, unsere Kunden und die Technik, die wirklich funktioniert — nicht nur auf dem Papier.
            </p>

            <ul className="flex flex-col gap-4">
              <li className="flex items-center gap-3 font-sans text-brand-cream/80 font-medium">
                <span className="text-brand-amber">✓</span> Eigene Montageteams — keine Subunternehmer
              </li>
              <li className="flex items-center gap-3 font-sans text-brand-cream/80 font-medium">
                <span className="text-brand-amber">✓</span> Zertifizierter Meisterbetrieb (WKO)
              </li>
              <li className="flex items-center gap-3 font-sans text-brand-cream/80 font-medium">
                <span className="text-brand-amber">✓</span> 85+ Jahre Familientradition in Österreich
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  return (
    <section className="bg-brand-cream py-[72px] md:py-[120px]">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory pb-8 md:pb-0 hide-scrollbar">
          {/* Card 1 */}
          <div className="min-w-[300px] bg-white rounded-[2rem] p-8 shadow-[0_2px_40px_rgba(26,43,60,0.04)] relative snap-center">
            <div className="absolute top-6 left-6 font-serif text-6xl text-brand-amber opacity-20">"</div>
            <p className="font-sans text-brand-charcoal italic leading-relaxed mb-8 relative z-10 pt-4">
              Hörburger hat unsere 30 Jahre alte Ölheizung gegen eine Wärmepumpe getauscht. Die Monteure waren pünktlich, alles wurde sauber hinterlassen. Im ersten Winter haben wir €1.200 gespart.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-outfit text-sm">TW</div>
              <div>
                <p className="font-sans text-brand-charcoal font-medium text-sm">Thomas W. · Salzburg</p>
                <p className="font-mono text-brand-trust text-[0.65rem] tracking-widest mt-1">★★★★★ VERIFIZIERT</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="min-w-[300px] bg-white rounded-[2rem] p-8 shadow-[0_2px_40px_rgba(26,43,60,0.04)] relative snap-center">
            <div className="absolute top-6 left-6 font-serif text-6xl text-brand-amber opacity-20">"</div>
            <p className="font-sans text-brand-charcoal italic leading-relaxed mb-8 relative z-10 pt-4">
              Das neue Bad hat unser Leben verändert. Von der Planung bis zur Übergabe hat alles geklappt — termingerecht und im Budget. Das Team ist präzise und hat extrem sauber gearbeitet.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-brand-steel text-white flex items-center justify-center font-outfit text-sm">SK</div>
              <div>
                <p className="font-sans text-brand-charcoal font-medium text-sm">Sandra K. · Wien</p>
                <p className="font-mono text-brand-trust text-[0.65rem] tracking-widest mt-1">★★★★★ VERIFIZIERT</p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="min-w-[300px] bg-white rounded-[2rem] p-8 shadow-[0_2px_40px_rgba(26,43,60,0.04)] relative snap-center">
            <div className="absolute top-6 left-6 font-serif text-6xl text-brand-amber opacity-20">"</div>
            <p className="font-sans text-brand-charcoal italic leading-relaxed mb-8 relative z-10 pt-4">
              Komplette Rohrleitungssanierung im Altbau — in 6 Tagen fertig. Kein Chaos, kein Nachtermin. Hörburger / Engel ist der einzige Installateur, dem ich ohne zweite Meinung vertraue.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-brand-amber/20 text-brand-amber flex items-center justify-center font-outfit text-sm">MG</div>
              <div>
                <p className="font-sans text-brand-charcoal font-medium text-sm">Michael G. · Linz</p>
                <p className="font-mono text-brand-trust text-[0.65rem] tracking-widest mt-1">★★★★★ VERIFIZIERT</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const LeadCapture = () => {
  return (
    <section id="kontakt" className="bg-brand-cream py-[72px] md:py-[120px]">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <p className="font-mono text-brand-amber text-xs uppercase tracking-widest mb-4">Kostenloses Angebot</p>
          <h2 className="font-outfit text-brand-charcoal text-[clamp(2rem,4vw,3rem)] leading-tight mb-2">Bereit, Ihr Zuhause</h2>
          <h3 className="font-serif italic text-brand-steel text-[clamp(1.8rem,3.5vw,2.7rem)] mb-6">zu verbessern?</h3>
          <p className="font-sans text-brand-charcoal/60">
            Kostenlose Erstberatung · Kein Verkaufsdruck · Fixpreisgarantie auf Anfrage
          </p>
        </div>

        <form className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-[0_2px_40px_rgba(26,43,60,0.08)] max-w-2xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="sr-only">Vorname & Nachname</label>
              <input type="text" placeholder="Vorname & Nachname *" required className="w-full bg-brand-cream/50 border border-brand-mist rounded-xl p-4 font-sans text-brand-charcoal focus:outline-none focus:border-brand-amber" />
            </div>
            <div>
              <label className="sr-only">Telefonnummer</label>
              <input type="tel" placeholder="Telefonnummer *" required className="w-full bg-brand-cream/50 border border-brand-mist rounded-xl p-4 font-sans text-brand-charcoal focus:outline-none focus:border-brand-amber" />
            </div>
            <div>
              <label className="sr-only">E-Mail-Adresse</label>
              <input type="email" placeholder="E-Mail-Adresse *" required className="w-full bg-brand-cream/50 border border-brand-mist rounded-xl p-4 font-sans text-brand-charcoal focus:outline-none focus:border-brand-amber" />
            </div>
            <div>
              <label className="sr-only">Postleitzahl</label>
              <input type="text" placeholder="Postleitzahl *" required className="w-full bg-brand-cream/50 border border-brand-mist rounded-xl p-4 font-sans text-brand-charcoal focus:outline-none focus:border-brand-amber" />
            </div>
            <div className="md:col-span-2">
              <label className="sr-only">Leistung gewünscht</label>
              <select className="w-full bg-brand-cream/50 border border-brand-mist rounded-xl p-4 font-sans text-brand-charcoal focus:outline-none focus:border-brand-amber" required>
                <option value="" disabled selected>Leistung gewünscht *</option>
                <option>Heizung</option>
                <option>Sanitär</option>
                <option>Renovierung</option>
                <option>Ich bin unsicher</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="sr-only">Nachricht (optional)</label>
              <textarea placeholder="Nachricht (optional)" rows="3" className="w-full bg-brand-cream/50 border border-brand-mist rounded-xl p-4 font-sans text-brand-charcoal focus:outline-none focus:border-brand-amber resize-none"></textarea>
            </div>
          </div>
          <button type="submit" className="w-full bg-brand-amber text-white py-5 rounded-full font-sans font-medium text-lg magnetic-hover shadow-xl shadow-brand-amber/20 mb-6">
            Kostenlose Beratung vereinbaren
          </button>
          <p className="font-sans text-brand-charcoal/50 text-sm text-center">
            🔒 Ihre Daten werden vertraulich behandelt. Kein Spam. Kein Verkaufsdruck.
          </p>
        </form>
      </div>
    </section>
  );
};

export const FinalCTA = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-brand-navy">
      <div className="absolute inset-0">
        <img 
          src="/assets/imgi_29_Quadrat-gross-Dachkanal-300x300.jpg" 
          alt="Interior" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 to-brand-navy/80"></div>
      </div>
      
      <div className="relative container mx-auto px-6 text-center">
        <p className="font-mono text-brand-amber text-xs uppercase tracking-widest mb-6">Jetzt Starten</p>
        <h2 className="font-outfit text-white text-[clamp(2.5rem,5vw,4rem)] leading-tight mb-2 max-w-4xl mx-auto">
          Begrenzte Termine —<br/>sichern Sie Ihren Slot heute.
        </h2>
        <h3 className="font-serif italic text-brand-cream/80 text-[clamp(1.8rem,3vw,2.8rem)] mb-8">
          Ihr Zuhause, neu gedacht. Ab morgen.
        </h3>
        <p className="font-sans text-brand-cream/60 mb-10">
          Kostenlose Erstberatung · Kein Verkaufsdruck · Österreichweit verfügbar
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#kontakt" className="bg-brand-amber text-white px-8 py-4 rounded-full font-sans font-medium text-lg magnetic-hover shadow-xl shadow-brand-amber/20">
            Kostenlose Beratung vereinbaren
          </a>
          <a href="tel:+430000000" className="border border-white/30 text-white px-8 py-4 rounded-full font-sans font-medium text-lg hover:bg-white/10 transition-colors">
            📞 +43 XXXX XXXXX
          </a>
        </div>

        <p className="font-mono text-brand-amber/60 text-xs mt-10">
          ⚡ Ø Antwortzeit: &lt; 4 Stunden · Mo–Fr 07:00–17:00 · Notdienst 24/7
        </p>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-[#0D1B2A] rounded-t-[3rem] pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-1">
            <img src="/assets/logo.svg" alt="Hörburger / Engel" className="h-10 mb-6" />
            <p className="font-sans text-white/60 text-sm mb-6 max-w-[250px]">
              Handwerksqualität seit 1939.
            </p>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-amber opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-amber"></span>
              </span>
              <span className="font-mono text-brand-amber/80 text-xs uppercase tracking-wider">Betrieb aktiv</span>
            </div>
          </div>

          <div>
            <h4 className="font-outfit text-white text-lg mb-6">Leistungen</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60 text-sm">
              <li><a href="#leistungen" className="hover:text-brand-amber transition-colors">Heizung & Wärmepumpe</a></li>
              <li><a href="#leistungen" className="hover:text-brand-amber transition-colors">Sanitär & Badgestaltung</a></li>
              <li><a href="#leistungen" className="hover:text-brand-amber transition-colors">Renovierung & Sanierung</a></li>
              <li><a href="#" className="hover:text-brand-amber transition-colors">Förderberatung</a></li>
              <li><span className="text-brand-amber">Notdienst 24/7</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-outfit text-white text-lg mb-6">Unternehmen</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60 text-sm">
              <li><a href="#uber-uns" className="hover:text-brand-amber transition-colors">Über uns</a></li>
              <li><a href="#projekte" className="hover:text-brand-amber transition-colors">Referenzprojekte</a></li>
              <li><a href="#" className="hover:text-brand-amber transition-colors">Karriere</a></li>
              <li><a href="#kontakt" className="hover:text-brand-amber transition-colors">Kontakt</a></li>
              <li><a href="#" className="hover:text-brand-amber transition-colors">Impressum / Datenschutz</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-outfit text-white text-lg mb-6">Kontakt</h4>
            <ul className="flex flex-col gap-4 font-sans text-white/60 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-lg">📍</span>
                <span>Musterstraße 1<br/>1234 Stadt, Österreich</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">📞</span>
                <a href="tel:+430000000" className="hover:text-white transition-colors">+43 XXXX XXXXX</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">✉️</span>
                <a href="mailto:office@hoerburger.at" className="hover:text-white transition-colors">office@hoerburger.at</a>
              </li>
            </ul>
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="font-sans text-white/80 text-sm mb-1">Öffnungszeiten:</p>
              <p className="font-mono text-white/50 text-xs">Mo–Fr: 07:00 – 17:00 Uhr</p>
              <p className="font-mono text-white/50 text-xs">Sa: 08:00 – 12:00 Uhr</p>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-amber/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-xs text-white/40">
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Impressum</a>
            <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
            <a href="#" className="hover:text-white transition-colors">AGB</a>
          </div>
          <p>© 2026 Hörburger / Engel Installationen GmbH. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
};
