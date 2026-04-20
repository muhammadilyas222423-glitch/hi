import React from 'react';
import { Flame, Droplets, Home, Clock, Award, Users, ShieldCheck, MapPin } from 'lucide-react';

export const ProblemSolution = () => {
  return (
    <section className="bg-brand-cream py-[72px] md:py-[120px]">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Problem Column */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_2px_40px_rgba(26,43,60,0.06)]">
            <p className="font-outfit text-brand-amber text-xs tracking-widest uppercase mb-4">Das Problem</p>
            <h2 className="font-outfit text-brand-charcoal text-3xl md:text-4xl mb-6 leading-tight">
              Alte Heizung. Veraltetes Bad.<br/>Steigende Kosten.
            </h2>
            <p className="font-sans text-brand-charcoal/70 mb-8 leading-relaxed text-balance">
              Veraltete Heizungsanlagen verbrauchen bis zu 40% mehr Energie. Renovierungsstaus kosten österreichische Hausbesitzer jährlich Tausende Euro — und mindern den Wert Ihrer Immobilie.
            </p>
            <div className="flex flex-col gap-4">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-xl">🔥</span>
                <p className="font-sans text-red-800 text-sm md:text-base">Alte Heizung: bis zu 40% Energieverlust</p>
              </div>
              <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-xl">💧</span>
                <p className="font-sans text-red-800 text-sm md:text-base">Sanitärprobleme: Wasserschäden und Schimmelgefahr</p>
              </div>
              <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-xl">🏚️</span>
                <p className="font-sans text-red-800 text-sm md:text-base">Veraltete Räume senken den Immobilienwert</p>
              </div>
            </div>
          </div>

          {/* Solution Column */}
          <div className="bg-brand-navy rounded-[2.5rem] p-8 md:p-12 shadow-[0_2px_40px_rgba(26,43,60,0.12)]">
            <p className="font-outfit text-brand-amber text-xs tracking-widest uppercase mb-4">Die Lösung</p>
            <h2 className="font-serif italic text-brand-cream text-4xl md:text-5xl mb-6">
              Ihr Zuhause verdient<br/>das Beste.
            </h2>
            <p className="font-sans text-brand-cream/70 mb-8 leading-relaxed text-balance">
              Mit Hörburger / Engel erhalten Sie alles aus einer Hand — von der Erstberatung bis zur schlüsselfertigen Übergabe. Heizung, Sanitär, Renovierung: sauber, pünktlich, garantiert.
            </p>
            <div className="flex flex-col gap-4">
              <div className="bg-brand-trust/20 border border-brand-trust/30 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-brand-trust">✅</span>
                <p className="font-sans text-brand-trust text-sm md:text-base">Neue Heizung: bis zu 40% Energiekosten sparen</p>
              </div>
              <div className="bg-brand-trust/20 border border-brand-trust/30 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-brand-trust">🛁</span>
                <p className="font-sans text-brand-trust text-sm md:text-base">Traumbad: fertig in vereinbarter Zeit</p>
              </div>
              <div className="bg-brand-trust/20 border border-brand-trust/30 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-brand-trust">🏠</span>
                <p className="font-sans text-brand-trust text-sm md:text-base">Wertsteigerung durch professionelle Renovierung</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Services = () => {
  return (
    <section id="leistungen" className="bg-brand-cream pb-[72px] md:pb-[120px]">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <p className="font-mono text-brand-amber text-xs uppercase tracking-widest mb-4">Unsere Leistungen</p>
          <h2 className="font-outfit text-brand-charcoal text-[clamp(2rem,4vw,3rem)] leading-tight mb-2">Drei Versprechen.</h2>
          <h3 className="font-serif italic text-brand-steel text-[clamp(1.8rem,3.5vw,2.7rem)]">Ein verlässlicher Partner.</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <div className="bg-white rounded-[1.5rem] p-8 shadow-[0_2px_40px_rgba(26,43,60,0.06)] hover-lift">
            <div className="bg-brand-amber/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Flame className="text-brand-amber" size={32} />
            </div>
            <h4 className="font-outfit text-brand-charcoal text-2xl mb-4">Heizung & Wärmepumpe</h4>
            <p className="font-sans text-brand-charcoal/70 mb-6 min-h-[100px]">
              Wir installieren moderne Heizungssysteme — Wärmepumpen, Gas- und Pelletheizungen — die Ihren Verbrauch bis zu 40% senken. Inklusive Förderberatung und Vollgarantie.
            </p>
            <div className="bg-brand-amber/10 text-brand-amber text-sm font-medium px-4 py-2 rounded-full inline-block mb-8">
              Förderung bis zu €4.000 möglich
            </div>
            <a href="#kontakt" className="flex items-center gap-2 font-outfit text-brand-amber hover:text-brand-charcoal transition-colors">
              Heizung anfragen &rarr;
            </a>
          </div>

          {/* Service 2 */}
          <div className="bg-white rounded-[1.5rem] p-8 shadow-[0_2px_40px_rgba(26,43,60,0.06)] hover-lift">
            <div className="bg-brand-amber/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Droplets className="text-brand-amber" size={32} />
            </div>
            <h4 className="font-outfit text-brand-charcoal text-2xl mb-4">Sanitär & Badgestaltung</h4>
            <p className="font-sans text-brand-charcoal/70 mb-6 min-h-[100px]">
              Vom Leckschutz bis zur kompletten Badrenovierung. Wir planen Ihr Traumbad, liefern Markenprodukte und installieren alles — termingerecht und sauber.
            </p>
            <div className="bg-brand-amber/10 text-brand-amber text-sm font-medium px-4 py-2 rounded-full inline-block mb-8">
              Fertigstellung in vereinbarter Zeit
            </div>
            <a href="#kontakt" className="flex items-center gap-2 font-outfit text-brand-amber hover:text-brand-charcoal transition-colors">
              Bad planen &rarr;
            </a>
          </div>

          {/* Service 3 */}
          <div className="bg-white rounded-[1.5rem] p-8 shadow-[0_2px_40px_rgba(26,43,60,0.06)] hover-lift">
            <div className="bg-brand-amber/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Home className="text-brand-amber" size={32} />
            </div>
            <h4 className="font-outfit text-brand-charcoal text-2xl mb-4">Renovierung & Sanierung</h4>
            <p className="font-sans text-brand-charcoal/70 mb-6 min-h-[100px]">
              Gesamtkonzepte für Ihre Immobilie: Dämmung, Rohrleitungen, Böden, Verkleidungen. Alles aus einer Hand — eine Baustelle, ein Ansprechpartner, keine Überraschungen.
            </p>
            <div className="bg-brand-amber/10 text-brand-amber text-sm font-medium px-4 py-2 rounded-full inline-block mb-8">
              Schlüsselfertige Übergabe
            </div>
            <a href="#kontakt" className="flex items-center gap-2 font-outfit text-brand-amber hover:text-brand-charcoal transition-colors">
              Renovierung planen &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export const WhyChooseUs = () => {
  const features = [
    { icon: <Clock size={24} />, title: 'Schnelle Reaktionszeit', desc: 'Antwort innerhalb von 4 Stunden. Notdienst 24/7 verfügbar — auch am Wochenende.' },
    { icon: <Award size={24} />, title: '85 Jahre Erfahrung', desc: 'Drei Generationen Handwerkskunst. Über 10.000 erfolgreich abgeschlossene Projekte in Österreich.' },
    { icon: <Users size={24} />, title: 'Eigene Fachteams', desc: 'Keine Subunternehmer. Unsere eigenen, zertifizierten Monteure — jederzeit verantwortlich und erreichbar.' },
    { icon: <ShieldCheck size={24} />, title: 'Markenqualität garantiert', desc: 'Wir arbeiten nur mit geprüften Marken: Viessmann, Vaillant, Grohe, Hansgrohe — mit Herstellergarantie.' },
    { icon: <MapPin size={24} />, title: 'Lokale Expertise', desc: 'Wir kennen die regionalen Bauvorschriften, Förderungen und Gegebenheiten — Ihr Vorteil als österreichischer Familienbetrieb.' },
  ];

  return (
    <section className="bg-brand-navy py-[72px] md:py-[120px]">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center md:text-left">
          <p className="font-mono text-brand-amber text-xs uppercase tracking-widest mb-4">Warum Wir</p>
          <h2 className="font-outfit text-brand-cream text-[clamp(2rem,4vw,3rem)] leading-tight mb-2">5 Gründe, die</h2>
          <h3 className="font-serif italic text-brand-cream/70 text-[clamp(1.8rem,3.5vw,2.7rem)]">unsere Kunden überzeugen.</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="text-brand-amber shrink-0 mt-1">{f.icon}</div>
              <div>
                <h4 className="font-outfit text-brand-cream text-xl mb-2">{f.title}</h4>
                <p className="font-sans text-brand-cream/70 leading-relaxed text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Process = () => {
  return (
    <section className="bg-brand-cream py-[72px] md:py-[120px]">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16 text-center">
          <p className="font-mono text-brand-amber text-xs uppercase tracking-widest mb-4">Der Ablauf</p>
          <h2 className="font-outfit text-brand-charcoal text-[clamp(2rem,4vw,3rem)] leading-tight mb-2">Einfach. Klar.</h2>
          <h3 className="font-serif italic text-brand-steel text-[clamp(1.8rem,3.5vw,2.7rem)]">Ohne böse Überraschungen.</h3>
        </div>

        <div className="flex flex-col gap-8">
          {/* Step 1 */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_2px_40px_rgba(26,43,60,0.06)] relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 font-mono text-brand-amber/10 text-9xl font-bold select-none transition-transform group-hover:scale-110">01</div>
            <div className="relative z-10">
              <p className="font-mono text-brand-amber text-xs uppercase mb-2">Schritt 1</p>
              <h4 className="font-outfit text-brand-charcoal text-2xl mb-4">Kontakt aufnehmen</h4>
              <p className="font-sans text-brand-charcoal/70 mb-6 max-w-md">
                Rufen Sie an oder füllen Sie das Formular aus. Wir melden uns innerhalb von 4 Stunden.
              </p>
              <div className="bg-brand-amber/10 text-brand-amber text-sm font-medium px-4 py-2 rounded-full inline-block">
                Kostenlos & unverbindlich
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_2px_40px_rgba(26,43,60,0.06)] relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 font-mono text-brand-amber/10 text-9xl font-bold select-none transition-transform group-hover:scale-110">02</div>
            <div className="relative z-10">
              <p className="font-mono text-brand-amber text-xs uppercase mb-2">Schritt 2</p>
              <h4 className="font-outfit text-brand-charcoal text-2xl mb-4">Kostenlose Vor-Ort-Beratung</h4>
              <p className="font-sans text-brand-charcoal/70 mb-6 max-w-md">
                Ein Experte kommt zu Ihnen — begutachtet, berät und erstellt ein transparentes Angebot ohne versteckte Kosten.
              </p>
              <div className="bg-brand-amber/10 text-brand-amber text-sm font-medium px-4 py-2 rounded-full inline-block">
                Fixpreisgarantie auf Anfrage
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_2px_40px_rgba(26,43,60,0.06)] relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 font-mono text-brand-amber/10 text-9xl font-bold select-none transition-transform group-hover:scale-110">03</div>
            <div className="relative z-10">
              <p className="font-mono text-brand-amber text-xs uppercase mb-2">Schritt 3</p>
              <h4 className="font-outfit text-brand-charcoal text-2xl mb-4">Installation & Übergabe</h4>
              <p className="font-sans text-brand-charcoal/70 mb-6 max-w-md">
                Unser Team installiert termingerecht, hält Ihren Haushalt sauber und übergibt schlüsselfertig mit Garantie.
              </p>
              <div className="bg-brand-amber/10 text-brand-amber text-sm font-medium px-4 py-2 rounded-full inline-block">
                Schlüsselfertig übergeben
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
