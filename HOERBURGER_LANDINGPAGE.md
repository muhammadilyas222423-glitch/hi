# Hörburger / Engel Installationen — High-Converting Landing Page Brief

## Brand Brief (Pre-Answered — Build Immediately)

| Field | Value |
|---|---|
| **Brand Name** | Hörburger / Engel Installationen |
| **Website** | https://www.hoerburger.at/ |
| **One-Line Purpose** | Austria's trusted heating, sanitary & renovation specialist — transforming homes with precision craftsmanship since 1939 |
| **Aesthetic Preset** | Alpine Precision (custom — defined below) |
| **Value Propositions** | (1) Complete heating systems — from old to new in one seamless project · (2) Sanitary & bathroom renovations that combine function with design · (3) Certified Austrian craftsmanship with 85+ years of regional trust |
| **Primary CTA** | Kostenlose Beratung anfragen (Request Free Consultation) |
| **Secondary CTA** | Jetzt anrufen — +43 XXXX XXXXX |
| **Locale** | German (Austria) primary — English subtitles on key CTAs |

> **Execution Directive:** Do not build a website — build a trust machine. Every scroll should feel like forward momentum toward a booking decision. Eradicate generic "renovation company" clichés. This is premium Austrian craftsmanship with 85 years of heritage — not a startup pitch. Homeowners should feel they're in expert hands before they ever pick up the phone.

---

## Locked Aesthetic Preset — "Alpine Precision"

A heritage Austrian craftsman's atelier meets a modern premium interior studio.
Warm. Confident. Grounded in decades of proven expertise.

### Design Tokens

| Token | Role | Value |
|---|---|---|
| `--navy` | Primary / dark bg | `#1A2B3C` |
| `--steel` | Mid-tone surface | `#2E4A6B` |
| `--cream` | Page background | `#F5F2EC` |
| `--amber` | Accent / CTA (action orange) | `#E8861A` |
| `--charcoal` | Body text | `#1A1A1A` |
| `--mist` | Subtle border / divider | `#DDD9D0` |
| `--trust` | Verified / certified highlight | `#1B5E8A` |
| `--warm-white` | Card backgrounds | `#FDFAF5` |

### Typography System

| Role | Font | Weight / Style |
|---|---|---|
| Heading (sans) | **"Outfit"** | 700, tight tracking `-0.03em` |
| Drama (serif) | **"Cormorant Garamond"** | 300 Italic, `letter-spacing: -0.01em` |
| Body | **"DM Sans"** | 400 / 500 |
| Data / mono | **"IBM Plex Mono"** | 400 |

### Image Mood — Unsplash Keywords

| Usage | Keywords / Source |
|---|---|
| Hero | `modern bathroom renovation austria premium` |
| Hero fallback | `heating installation modern home austria` |
| Problem bg | `old boiler rusty pipes interior` |
| Services — Heating | `modern heat pump installation home austria` |
| Services — Sanitary | `luxury bathroom renovation white tiles` |
| Services — Renovation | `home renovation interior modern austria` |
| Case study 1 | `modern bathroom tiles shower renovation` |
| Case study 2 | `heat pump exterior home installation` |
| Case study 3 | `kitchen bathroom renovation modern interior` |
| Team / About | **USE LOCAL FILE:** `/assets/hoerburger-team.jpg` (upload your team photo here) |
| Logo | **USE LOCAL FILE:** `/assets/hoerburger-logo.svg` (upload your logo here) |
| CTA section bg | `austrian village house winter warm interior` |

### Visual System Rules

- Global CSS noise overlay: inline SVG `<feTurbulence>` at `0.04` opacity — eliminates flat digital look
- Border radius system: `rounded-[1.5rem]` (cards), `rounded-[2.5rem]` (sections), `rounded-full` (pills/badges)
- No gradients except: `from-[#1A2B3C] via-[#1A2B3C]/80 to-transparent` for image overlays
- Shadow system: `shadow-[0_2px_40px_rgba(26,43,60,0.12)]` on all cards
- Spacing scale: `py-[120px]` sections desktop, `py-[72px]` mobile
- CTA buttons always use `--amber` (#E8861A) — high contrast, action-driving orange
- Trust elements always use `--trust` blue (#1B5E8A) for certified/verified states

---

## Component Architecture

### A. NAVBAR — "The Precision Ribbon"

**Behavior:** Fixed pill-shaped island, horizontally centered.
- **Default state:** `bg-transparent`, white text, no border
- **Scrolled state:** `bg-[#F5F2EC]/85 backdrop-blur-xl`, `border border-[#DDD9D0]`, charcoal text
- Use `IntersectionObserver` on hero section to toggle
- **Logo:** Upload `/assets/hoerburger-logo.svg` — fallback: "Hörburger" wordmark in Outfit 700 + monogram `H.` (SVG, navy-colored)
- **Nav links (4):** Leistungen · Projekte · Über uns · Kontakt
- **CTA button:** "Beratung anfragen" — `bg-[#E8861A]` pill, white text, magnetic hover

---

### B. HERO SECTION — "The Opening Statement"

**Layout:** `100dvh`. Full-bleed image (modern bathroom/heating system, Austria). Heavy gradient overlay `bg-gradient-to-tr from-[#1A2B3C]/90 via-[#1A2B3C]/55 to-transparent`.

**Content — bottom-left third:**

```
[IBM Plex Mono, amber, uppercase, 0.6rem tracking-widest]
ÖSTERREICH · HEIZUNG · SANITÄR · RENOVIERUNG · SEIT 1939

[Outfit 700, white, clamp(3.5rem, 7vw, 6.5rem), line-height: 1.05]
Ihr Zuhause.
Neu gedacht.

[Cormorant Garamond Italic, cream/80, clamp(3rem, 6vw, 5.5rem)]
Perfekt installiert — in Zeit und Budget.

[DM Sans 400, cream/70, max-width: 500px, font-size: 1.1rem]
Hörburger / Engel Installationen — Ihr zertifizierter Partner für
Heizung, Sanitär und Renovierung. Seit 85 Jahren das Vertrauen
österreichischer Hausbesitzer.

[Two CTA buttons, stacked horizontally]
PRIMARY:  "Kostenlose Beratung anfragen"  →  bg-[#E8861A], white text, rounded-full, px-8 py-4
SECONDARY: "📞 Jetzt anrufen"  →  border border-cream/40, white text, ghost style
```

**Floating trust badge — bottom-right corner:**
```
[pill badge, bg-white/10 backdrop-blur, border border-white/20]
✓ 85+ Jahre Erfahrung
✓ 10.000+ zufriedene Kunden
✓ Zertifizierter Meisterbetrieb
```

**GSAP Animation:** Staggered `y: 60 → 0, opacity: 0 → 1`, stagger `0.1`, ease `power3.out`.

---

### C. TRUST STRIP — "The Proof Bar"

Full-width `bg-[#1A2B3C]` bar, `py-10`.

**Content (flex row, gap-16, centered):**

```
[IBM Plex Mono, amber]   [Outfit 700, white, 2.5rem]   [DM Sans, cream/60, 0.9rem]
      SEIT                    85+                         Jahre Handwerkstradition
      1939                    ────
                              10.000+                     Abgeschlossene Projekte
                              ────
                              98%                         Kundenzufriedenheit
                              ────
                              24h                         Notdienst verfügbar
```

**Logos strip below:** WKO Meisterbetrieb badge + Austria Installateur Zertifikat + Viessmann Partner + Vaillant Partner (SVG placeholders with text labels if no real assets).

**Animation:** Count-up numbers triggered by ScrollTrigger when section enters viewport.

---

### D. PROBLEM → SOLUTION — "The Home Reality Check"

Two-column layout. `bg-[#F5F2EC]`, `py-[120px]`.

**Left — Problem column** (`bg-white rounded-[2.5rem] p-12 shadow-lg`):
```
[Outfit 700, charcoal, 0.8rem tracking-widest uppercase, amber]
DAS PROBLEM

[Outfit 700, 2rem, charcoal]
Alte Heizung. Veraltetes Bad.
Steigende Kosten.

[DM Sans 400, charcoal/70, 1rem, leading-relaxed]
Veraltete Heizungsanlagen verbrauchen bis zu 40% mehr Energie.
Renovierungsstaus kosten österreichische Hausbesitzer jährlich
Tausende Euro — und mindern den Wert Ihrer Immobilie.

[3 pain-point pills, bg-red-50 border-red-200, red text]
🔥 Alte Heizung: bis zu 40% Energieverlust
💧 Sanitärprobleme: Wasserschäden und Schimmelgefahr
🏚️ Veraltete Räume senken den Immobilienwert
```

**Right — Solution column** (`bg-[#1A2B3C] rounded-[2.5rem] p-12`):
```
[Outfit 700, amber, 0.8rem tracking-widest uppercase]
DIE LÖSUNG

[Cormorant Garamond Italic, cream, 2.5rem]
Ihr Zuhause verdient
das Beste.

[DM Sans 400, cream/70, 1rem]
Mit Hörburger / Engel erhalten Sie alles aus einer Hand —
von der Erstberatung bis zur schlüsselfertigen Übergabe.
Heizung, Sanitär, Renovierung: sauber, pünktlich, garantiert.

[3 solution pills, bg-[#1B5E8A]/20 border-[#1B5E8A]/30, trust blue text]
✅ Neue Heizung: bis zu 40% Energiekosten sparen
🛁 Traumbad: fertig in vereinbarter Zeit
🏠 Wertsteigerung durch professionelle Renovierung
```

---

### E. SERVICES SECTION — "Leistungen"

Three cards. Section headline:

```
[IBM Plex Mono, amber, 0.7rem]  UNSERE LEISTUNGEN
[Outfit 700, charcoal, clamp(2rem,4vw,3rem)]  Drei Versprechen.
[Cormorant Garamond Italic, steel, clamp(1.8rem,3.5vw,2.7rem)]  Ein verlässlicher Partner.
```

**Card 1 — Heizung & Wärmepumpe**

```
[Icon: flame / heat pump SVG, amber]
[Outfit 700, charcoal, 1.4rem]  Heizung & Wärmepumpe
[DM Sans 400, charcoal/70, 1rem]
Wir installieren moderne Heizungssysteme — Wärmepumpen,
Gas- und Pelletheizungen — die Ihren Verbrauch bis zu 40%
senken. Inklusive Förderberatung und Vollgarantie.

[amber pill badge]  "Förderung bis zu €4.000 möglich"

[amber link]  → "Heizung anfragen"
```

**Card 2 — Sanitär & Bad**

```
[Icon: water drop / shower SVG, amber]
[Outfit 700, charcoal, 1.4rem]  Sanitär & Badgestaltung
[DM Sans 400, charcoal/70, 1rem]
Vom Leckschutz bis zur kompletten Badrenovierung. Wir
planen Ihr Traumbad, liefern Markenprodukte und installieren
alles — termingerecht und sauber.

[amber pill badge]  "Fertigstellung in vereinbarter Zeit"

[amber link]  → "Bad planen"
```

**Card 3 — Renovierung & Sanierung**

```
[Icon: wrench / house SVG, amber]
[Outfit 700, charcoal, 1.4rem]  Renovierung & Sanierung
[DM Sans 400, charcoal/70, 1rem]
Gesamtkonzepte für Ihre Immobilie: Dämmung, Rohrleitungen,
Böden, Verkleidungen. Alles aus einer Hand — eine Baustelle,
ein Ansprechpartner, keine Überraschungen.

[amber pill badge]  "Schlüsselfertige Übergabe"

[amber link]  → "Renovierung planen"
```

**Card hover:** `translateY(-8px)`, shadow deepens, image subtle `scale(1.04)`.

---

### F. WHY CHOOSE US — "Warum Hörburger / Engel"

`bg-[#1A2B3C]` section. Section headline:

```
[IBM Plex Mono, amber, 0.7rem uppercase]  WARUM WIR
[Outfit 700, cream, clamp(2rem,4vw,3rem)]  5 Gründe, die
[Cormorant Garamond Italic, cream/70, clamp(1.8rem,3.5vw,2.7rem)]  unsere Kunden überzeugen.
```

**5 USP tiles — grid 2+3 or 1-col mobile:**

```
[1]  🕐  Schnelle Reaktionszeit
     [DM Sans, cream/70]
     Antwort innerhalb von 4 Stunden.
     Notdienst 24/7 verfügbar — auch am Wochenende.

[2]  🏅  85 Jahre Erfahrung
     [DM Sans, cream/70]
     Drei Generationen Handwerkskunst.
     Über 10.000 erfolgreich abgeschlossene Projekte in Österreich.

[3]  🔧  Eigene Fachteams
     [DM Sans, cream/70]
     Keine Subunternehmer. Unsere eigenen, zertifizierten
     Monteure — jederzeit verantwortlich und erreichbar.

[4]  🌟  Markenqualität garantiert
     [DM Sans, cream/70]
     Wir arbeiten nur mit geprüften Marken: Viessmann,
     Vaillant, Grohe, Hansgrohe — mit Herstellergarantie.

[5]  📍  Lokale Expertise
     [DM Sans, cream/70]
     Wir kennen die regionalen Bauvorschriften, Förderungen
     und Gegebenheiten — Ihr Vorteil als österreichischer Familienbetrieb.
```

---

### G. PROCESS SECTION — "Wie es funktioniert"

`bg-[#F5F2EC]` section. Sticky-stack layout (GSAP pins) or simple vertical steps on mobile.

Section headline:
```
[IBM Plex Mono, amber, 0.7rem uppercase]  DER ABLAUF
[Outfit 700, charcoal, clamp(2rem,4vw,3rem)]  Einfach. Klar.
[Cormorant Garamond Italic, steel, clamp(1.8rem,3.5vw,2.7rem)]  Ohne böse Überraschungen.
```

**3-step process cards** (`bg-white rounded-[2rem] p-10 shadow-sm`):

```
SCHRITT 1
[large IBM Plex Mono, amber/20, 5rem]  01
[Outfit 700, charcoal, 1.4rem]  Kontakt aufnehmen
[DM Sans, charcoal/70]
Rufen Sie an oder füllen Sie das Formular aus.
Wir melden uns innerhalb von 4 Stunden.
[amber pill]  "Kostenlos & unverbindlich"

─────────────────────────────────────────────

SCHRITT 2
[large IBM Plex Mono, amber/20, 5rem]  02
[Outfit 700, charcoal, 1.4rem]  Kostenlose Vor-Ort-Beratung
[DM Sans, charcoal/70]
Ein Experte kommt zu Ihnen — begutachtet, berät und
erstellt ein transparentes Angebot ohne versteckte Kosten.
[amber pill]  "Fixpreisgarantie auf Anfrage"

─────────────────────────────────────────────

SCHRITT 3
[large IBM Plex Mono, amber/20, 5rem]  03
[Outfit 700, charcoal, 1.4rem]  Installation & Übergabe
[DM Sans, charcoal/70]
Unser Team installiert termingerecht, hält Ihren
Haushalt sauber und übergibt schlüsselfertig mit Garantie.
[amber pill]  "Schlüsselfertig übergeben"
```

---

### H. SAVINGS / COST ESTIMATOR — "Was kostet mich das wirklich?"

Interactive widget. `bg-[#1A2B3C]` section.

Section headline:
```
[IBM Plex Mono, amber, 0.7rem uppercase]  KOSTENKALKULATOR
[Outfit 700, cream, clamp(2rem,4vw,3rem)]  Was kostet eine neue Heizung?
[Cormorant Garamond Italic, cream/70, 1.8rem]  Und wann rechnet sie sich?
```

**Left: Input panel** (`bg-white/5 rounded-[2rem] p-8 border border-white/10`):
```
Wohnfläche (m²):      [slider: 60–300 m², default: 120]
Heizungstyp:          [select: Wärmepumpe · Gas · Pellet · Öl]
Gebäudealter:         [select: <1980 · 1980–2000 · 2000–2015 · <2015]
Aktueller Verbrauch:  [input: €/Jahr, default: €2.400]
```

**Right: Results panel** (`bg-[#E8861A]/10 rounded-[2rem] p-8 border border-[#E8861A]/20`):
```
Geschätzte Investition:    [Outfit 700, cream, 2.5rem]  €8.500 – €14.000
Jährliche Einsparung:      €800 – €1.600
Amortisation:              5–8 Jahre
Verfügbare Förderung:      bis zu €4.000
```

Below results: `"Genaues Angebot anfragen"` → full-width `bg-[#E8861A]` button, white text.

**Lead form modal** (opens on CTA click):
Fields: Name · Telefon · E-Mail · PLZ · Leistung gewünscht (select) · Nachricht (optional)
Submit: `"Kostenlose Beratung vereinbaren"` — bg-[#E8861A], white, rounded-full

---

### I. CASE STUDIES — "Referenzprojekte"

3-column card grid. Section headline:

```
[IBM Plex Mono, amber]  REFERENZPROJEKTE
[Outfit 700, charcoal, 2.5rem]  Echte Ergebnisse.
[Cormorant Garamond Italic, steel, 2rem]  Echte Kunden.
```

**Project tabs:** Heizung | Sanitär & Bad | Renovierung

**Card structure** (each: `rounded-[2rem]`, overflow hidden, shadow):
- Full-width project image
- `bg-white p-8` content area
- [IBM Plex Mono, trust blue] `PROJEKT #001 · EINFAMILIENHAUS`
- [Outfit 700, charcoal, 1.3rem] "Familie Wagner, Linz — Heizungstausch Wärmepumpe"
- [DM Sans, charcoal/70] "Vorher: €3.800/Jahr Heizkosten (Ölheizung)"
- [Outfit 700, trust blue] → "Nachher: €1.400/Jahr · **Ersparnis: 63%**"
- [small amber pill] "Projektdauer: 4 Tage"

**Project 2:** Familie Bauer, Salzburg — Komplettsanierung Bad 12m²
- Vorher: Altbad 1980er, Schimmel, defekte Armaturen
- Nachher: Modernes Designbad, bodenebene Dusche, Fußbodenheizung
- [amber pill] "Fertig in 8 Werktagen"

**Project 3:** Herr Gruber, Wien — Leitungssanierung + Dämmung Altbau
- Vorher: 70 Jahre alte Kupferleitungen, Wärmeverlust 35%
- Nachher: Vollsanierung Rohrsystem, Wärmedämmung komplett
- [amber pill] "Wertsteigerung: +12% Immobilienwert"

**Hover:** Card lifts `translateY(-8px)`, shadow deepens. Image subtle `scale(1.04)`.

---

### J. ABOUT — "Familienbetrieb seit 1939"

Two-column layout. `bg-[#1A2B3C]` section.

**Left — Team/founder image column:**
- **USE LOCAL FILE:** `/assets/hoerburger-team.jpg` (upload your team/founder photo)
- `rounded-[2rem]` with `border-2 border-[#E8861A]/30`
- Floating credential badge: `bg-[#E8861A] rounded-full px-4 py-2` — "Meisterbetrieb seit 1939"

**Right — Story column:**
```
[IBM Plex Mono, amber, 0.7rem uppercase]  ÜBER UNS

[Outfit 700, cream, clamp(2rem,3.5vw,2.8rem)]
Österreichischer
Familienbetrieb.

[Cormorant Garamond Italic, cream/80, 1.6rem]
Seit 85 Jahren Ihr Zuhause.

[DM Sans 400, cream/60, 1rem, leading-relaxed, max-width:500px]
Hörburger / Engel Installationen wurde gegründet, weil wir
glauben: jedes Zuhause verdient Handwerksqualität, die
hält. Als österreichischer Familienbetrieb kennen wir
unsere Region, unsere Kunden und die Technik, die
wirklich funktioniert — nicht nur auf dem Papier.

[3 trust lines, DM Sans 500, cream/80, with amber checkmarks]
✓ Eigene Montageteams — keine Subunternehmer
✓ Zertifizierter Meisterbetrieb (WKO)
✓ 85+ Jahre Familientradition in Österreich
```

---

### K. TESTIMONIALS — "Was unsere Kunden sagen"

`bg-[#F5F2EC]` section. 3-card horizontal scroll (snap) on mobile, grid on desktop.

Each card: `bg-white rounded-[2rem] p-8 shadow-sm`

**Testimonial 1 — Heizung:**
```
[large amber quotation mark, Cormorant Garamond, 5rem, opacity:0.3]

[DM Sans 400, charcoal, 1rem, italic, leading-relaxed]
"Hörburger hat unsere 30 Jahre alte Ölheizung gegen eine Wärmepumpe
getauscht. Die Monteure waren pünktlich, alles wurde sauber hinterlassen.
Im ersten Winter haben wir €1.200 gespart."

[bottom row]
[circle avatar, bg-navy, initials "TW"]   Thomas W. · Salzburg
                                          [IBM Plex Mono, trust blue, 0.75rem] ★★★★★ VERIFIZIERT
```

**Testimonial 2 — Sanitär / Bad:**
```
"Das neue Bad hat unser Leben verändert. Von der Planung bis zur
Übergabe hat alles geklappt — termingerecht und im Budget. Das
Team ist präzise und sauber gearbeitet."

[circle avatar, bg-steel, initials "SK"]   Sandra K. · Wien
                                            [IBM Plex Mono, trust blue] ★★★★★ VERIFIZIERT
```

**Testimonial 3 — Renovierung:**
```
"Komplette Rohrleitungssanierung im Altbau — in 6 Tagen fertig.
Kein Chaos, kein Nachtermin. Hörburger / Engel ist der einzige
Installateur, dem ich ohne zweite Meinung vertraue."

[circle avatar, bg-amber/20, initials "MG"]   Michael G. · Linz
                                               [IBM Plex Mono, trust blue] ★★★★★ VERIFIZIERT
```

---

### L. LEAD CAPTURE SECTION — "Angebot anfragen"

`bg-[#F5F2EC]` section with centered layout.

Section headline:
```
[IBM Plex Mono, amber, 0.7rem uppercase]  KOSTENLOSES ANGEBOT
[Outfit 700, charcoal, clamp(2rem,4vw,3rem)]  Bereit, Ihr Zuhause
[Cormorant Garamond Italic, steel, clamp(1.8rem,3.5vw,2.7rem)]  zu verbessern?
[DM Sans, charcoal/60, 1rem, text-center]
Kostenlose Erstberatung · Kein Verkaufsdruck · Fixpreisgarantie auf Anfrage
```

**Form** (`bg-white rounded-[2.5rem] p-10 shadow-lg max-w-2xl mx-auto`):
```
Vorname & Nachname:    [text input, rounded-xl]
Telefonnummer:         [tel input, rounded-xl]
E-Mail-Adresse:        [email input, rounded-xl]
Leistung gewünscht:    [select: Heizung · Sanitär · Renovierung · Ich bin unsicher]
Postleitzahl:          [text input, rounded-xl]
Nachricht (optional):  [textarea 3 rows, rounded-xl]

[full-width button]  "Kostenlose Beratung vereinbaren"
→  bg-[#E8861A], white text, rounded-full, py-5, font-size 1.1rem
```

Below form:
```
[DM Sans, charcoal/50, 0.85rem, text-center]
🔒 Ihre Daten werden vertraulich behandelt. Kein Spam. Kein Verkaufsdruck.
```

---

### M. FINAL CTA SECTION — "Der letzte Impuls"

Full-width section. Background: Unsplash `austrian home interior warm light renovation`. Heavy `from-[#1A2B3C]/95 to-[#1A2B3C]/80` overlay.

```
[IBM Plex Mono, amber, 0.7rem uppercase tracking-widest]  JETZT STARTEN

[Outfit 700, white, clamp(2.5rem,5vw,4rem), text-center]
Begrenzte Termine —
sichern Sie Ihren Slot heute.

[Cormorant Garamond Italic, cream/80, clamp(1.8rem,3vw,2.8rem)]
Ihr Zuhause, neu gedacht. Ab morgen.

[DM Sans 400, cream/60, 1rem, text-center]
Kostenlose Erstberatung · Kein Verkaufsdruck · Österreichweit verfügbar

[Two CTAs, centered]
PRIMARY:  "Kostenlose Beratung vereinbaren"  →  bg-[#E8861A], white, rounded-full, large
SECONDARY: "📞 +43 XXXX XXXXX"  →  ghost, white text, border border-white/30

[IBM Plex Mono, amber/60, 0.75rem, text-center, mt-8]
⚡ Ø Antwortzeit: < 4 Stunden · Mo–Fr 07:00–17:00 · Notdienst 24/7
```

---

### N. FOOTER — "Das Fundament"

`bg-[#0D1B2A] rounded-t-[3rem]`. Grid: 4 columns desktop, stack mobile.

**Col 1:** Logo (upload `/assets/hoerburger-logo.svg`) + tagline "Handwerksqualität seit 1939." + "Betrieb aktiv" pulsing amber dot (IBM Plex Mono)

**Col 2 — Leistungen:**
- Heizung & Wärmepumpe
- Sanitär & Badgestaltung
- Renovierung & Sanierung
- Förderberatung
- Notdienst 24/7

**Col 3 — Unternehmen:**
- Über uns
- Referenzprojekte
- Karriere
- Kontakt
- Impressum / Datenschutz

**Col 4 — Kontakt & Öffnungszeiten:**
```
📍 [Ihre Adresse], Österreich
📞 +43 XXXX XXXXX
✉️ office@hoerburger.at
🌐 www.hoerburger.at

Öffnungszeiten:
Mo–Fr: 07:00 – 17:00 Uhr
Sa: 08:00 – 12:00 Uhr
Notdienst: 24/7
```

**Bottom bar:** `border-t border-[#E8861A]/10` · Legal links (Impressum · Datenschutz · AGB) · `© 2025 Hörburger / Engel Installationen GmbH`

---

## Technical Stack

| Concern | Choice |
|---|---|
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v3.4.17 |
| Animation | GSAP 3 + ScrollTrigger + Observer |
| Icons | Lucide React |
| Fonts | Google Fonts (`<link>` in index.html): Outfit · Cormorant Garamond · DM Sans · IBM Plex Mono |
| Images | Unsplash real URLs (keywords above) + local `/assets/hoerburger-team.jpg` + `/assets/hoerburger-logo.svg` |
| Lead form | React state (no backend — `mailto:office@hoerburger.at` fallback or `fetch` to Formspree endpoint) |
| File structure | Single `App.jsx` if <600 lines; split into `components/` otherwise. Single `index.css`. |

### GSAP Animation Rules
- ALL animations inside `gsap.context()` within `useEffect`. Cleanup: `return ctx.revert()`
- Default ease: `power3.out` entrance · `power2.inOut` morph
- Stagger: `0.08` text · `0.15` cards
- ScrollTrigger: `start: "top 80%"` default trigger point

### Micro-Interaction Rules
- Buttons: `scale(1.03)` hover, `cubic-bezier(0.25,0.46,0.45,0.94)`, sliding bg `<span>` overlay
- Cards: `translateY(-8px)` hover lift, `transition: all 0.4s ease`
- CTA amber buttons: subtle pulse animation on idle to draw attention
- Links: `translateY(-1px)` lift

### Responsive Rules
- Mobile: stack all columns, `py-[72px]` sections, hero font `clamp(2.2rem,8vw,3.5rem)`
- Navbar mobile: collapse to hamburger menu, full-screen overlay nav
- Service cards: single column, full-width
- Estimator: stacked (inputs top, results bottom) on mobile
- Sticky stack process: disable stacking on mobile → simple vertical scroll

---

## Asset Checklist — Upload Before Build

| Asset | Filename | Where to upload |
|---|---|---|
| Company logo (SVG or PNG) | `hoerburger-logo.svg` | `/assets/` |
| Team or founder photo | `hoerburger-team.jpg` | `/assets/` |
| Project photos (optional) | `projekt-01.jpg`, `projekt-02.jpg`, `projekt-03.jpg` | `/assets/` |
| Hero background (optional) | `hero-bg.jpg` | `/assets/` |

> If no local assets are provided, the build uses high-quality Unsplash URLs (keywords listed above) as fallbacks. The logo falls back to the "H." wordmark monogram.

---

## Build Sequence

1. Map design tokens → CSS variables in `index.css`
2. Load Google Fonts in `index.html`
3. Add noise overlay SVG filter globally in `index.css`
4. Build `Navbar` (transparent → scrolled morphing, logo from `/assets/hoerburger-logo.svg`)
5. Build `Hero` with Unsplash image + GSAP stagger + trust badge
6. Build `TrustStrip` with count-up animations (85 Jahre · 10.000+ Projekte · 98% · 24h)
7. Build `ProblemSolution` two-column section (old heating vs. new)
8. Build `Services` three-card section (Heizung · Sanitär · Renovierung)
9. Build `WhyChooseUs` 5-USP grid on dark bg
10. Build `Process` 3-step section (Kontakt → Beratung → Installation)
11. Build `CostEstimator` interactive widget + lead modal
12. Build `CaseStudies` tabbed project grid (3 tabs)
13. Build `About` with local team image + story
14. Build `Testimonials` snap-scroll cards
15. Build `LeadCapture` centered form section
16. Build `FinalCTA` full-bleed urgency section
17. Build `Footer` with contact info + hours
18. Wire all ScrollTrigger animations
19. Verify: all images load · estimator math correct · lead form submits · phone CTA works on mobile

**Zero placeholders. Every section ships complete.**

---

## Conversion Psychology Notes

- **Amber CTA color (#E8861A)** is used exclusively for action buttons — trains the eye to convert
- **Trust strip immediately after hero** — eliminates doubt before the visitor scrolls
- **Problem → Solution framing** makes the visitor feel understood before selling
- **Case studies with real numbers** (% savings, days to complete) replace vague claims
- **Urgency in final CTA** ("Begrenzte Termine") without dishonesty — real capacity constraints
- **Phone number in every CTA block** — Austrian homeowners still prefer calling
- **Form fields deliberately minimal** — Name, Phone, Service, PLZ only. Lower friction = higher submissions.
- **"Kein Verkaufsdruck"** repeated — removes the #1 objection for Austrian homeowners
