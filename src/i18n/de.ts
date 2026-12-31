import { legalDe } from "./legal.de";

/** German is the source language; the English dictionary has to match this shape. */
export const de = {
  meta: {
    description: "Schneiderei in Hamburg. Portfolio-Version der Website.",
    titles: {
      home: "HAKAN Atelier | Schneiderei in Hamburg",
      services: "Leistungen | HAKAN Atelier",
      contact: "Kontakt | HAKAN Atelier",
      imprint: "Impressum | HAKAN Atelier",
      privacy: "Datenschutz | HAKAN Atelier",
    },
  },
  nav: {
    label: "Hauptnavigation",
    about: "Über uns",
    services: "Leistungen",
    contact: "Kontakt",
    imprint: "Impressum",
    privacy: "Datenschutz",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    skip: "Zum Inhalt springen",
    logoAlt: "HAKAN Atelier, zur Startseite",
  },
  language: {
    label: "Sprache wählen",
    de: "Deutsch",
    en: "Englisch",
  },
  hero: {
    region: "Bilder aus Stoff und Handwerk",
    roledescription: "Slideshow",
    titleLines: ["Genäht in Hamburg,", "seit 1991."],
    intro: "Produktion und Reparatur hochwertiger Textil- und Lederwaren.",
    ctaContact: "Kontakt aufnehmen",
    ctaServices: "Alle Leistungen",
    prev: "Vorheriges Bild",
    next: "Nächstes Bild",
    pause: "Slideshow anhalten",
    play: "Slideshow abspielen",
    goTo: "Bild {n} von {total}: {name}",
    slides: {
      needle: {
        name: "Nadel und Garn",
        alt: "Nähmaschinennadel über leuchtend blauem Stoff, daneben Garnrollen in Grün, Grau und Petrol",
        swatch: "Stoffrollen, von der Schnittkante gesehen",
      },
      shirts: {
        name: "Hemden",
        alt: "Hemden in Weiß, Blau und Karo auf einer Kleiderstange, daneben ein halbfertiges Jackett auf einer Schneiderpuppe",
        swatch: "Gestapelte Stoffbahnen in Dunkelblau und Creme",
      },
      pins: {
        name: "Stecken und Nähen",
        alt: "Hände stecken ein Schnittteil auf blauem Stoff fest, daneben wird dunkler Stoff unter der Maschine geführt",
        swatch: "Dunkelblaue Tasche mit Messingreißverschluss",
      },
      cloth: {
        name: "Unter der Maschine",
        alt: "Blauer Stoff läuft durch eine Nähmaschine, daneben führen Hände beigen Stoff unter die Nadel",
        swatch: "Maßband an einer Taille",
      },
    },
  },
  about: {
    title: "Qualität, die überzeugt",
    lead: "Seit 1991 sind wir im Textilverkauf sowie in der Textilverarbeitung tätig.",
    body: [
      "Unsere jahrzehntelange Erfahrung, kontinuierliche Investitionen in moderne Textilmaschinen und hochwertige Materialien haben uns zu einem Partner für zahlreiche Unternehmen gemacht.",
      "Durch enge Zusammenarbeit mit großen Firmen und erfolgreichen Projekten, darunter unser erster Partner Souleway, konnten wir unsere Produktion stetig ausbauen und optimieren.",
    ],
    imageAlt: "Schneider mit Maßband um den Hals zeichnet an einem Zuschneidetisch",
  },
  gallery: {
    title: "Aus der Werkstatt",
    region: "Bildergalerie",
    roledescription: "Karussell",
    prev: "Zurück blättern",
    next: "Weiter blättern",
    hint: "Ziehen, wischen oder mit den Pfeiltasten blättern.",
    items: {
      backpack: { caption: "Rucksack aus hellem Canvas", alt: "Heller Rolltop-Rucksack mit Lederriemen" },
      bolts: { caption: "Stoffbahnen", alt: "Gestapelte Stoffbahnen in Dunkelblau und Creme" },
      beige: { caption: "Beiger Stoff an der Nähmaschine", alt: "Hände führen beigen Stoff unter die Nadel einer Nähmaschine" },
      pouch: { caption: "Blaue Tasche mit Reißverschluss", alt: "Dunkelblaue Tasche mit Messingreißverschluss, Nahaufnahme" },
      dark: { caption: "Dunkler Stoff an der Nähmaschine", alt: "Hände nähen dunklen Stoff an einer Industrienähmaschine" },
      leather: { caption: "Schwarze Ledertasche", alt: "Schwarze Ledertasche mit breitem Riemen" },
      pins: { caption: "Von Hand gesteckt", alt: "Hände stecken ein Schnittteil mit Nadeln auf blauem Stoff fest" },
      duffel: { caption: "Sporttasche in Oliv", alt: "Olivgrüne Sporttasche mit langen Henkeln" },
      brown: { caption: "Brauner Stoff an der Nähmaschine", alt: "Hände führen braunen Stoff unter die Nadel, daneben liegt eine Schere" },
    },
  },
  statement: "Es gibt nichts, das wir nicht ausführen können!",
  offer: {
    title: "Unsere Leistungen",
    intro:
      "Wir bieten umfassende Dienstleistungen in der Produktion und Reparatur hochwertiger Textil- und Lederwaren an.",
    items: [
      { title: "Kleine und große Stückzahlen", text: "Wir produzieren vom kleinen Posten bis zum Großauftrag." },
      { title: "Maßgeschneiderte Fertigung", text: "Nach individuellen Kundenwünschen." },
      { title: "Reparaturen aller Art", text: "Auch in hoher Stückzahl." },
      { title: "Viele Materialien", text: "Leder, Baumwolle, Canvas und vieles mehr." },
      { title: "Taschen, Hosen, Jacken, Kleider", text: "Und was sonst noch genäht werden will." },
    ],
    capacity:
      "Auf unserer 550 Quadratmeter großen Produktionsfläche in Hamburg fertigen wir mit 25 Mitarbeitenden auch Großaufträge termingerecht.",
    capacityNote:
      "Dank unserer kontinuierlichen Investitionen in moderne Technik und unser erfahrenes Team können wir eine hohe Qualität und schnelle Umsetzung garantieren.",
    cta: "Alle Leistungen ansehen",
    imageAlt: "Hemden in Weiß, Blau und Karo auf einer Kleiderstange",
  },
  why: {
    title: "Warum HAKAN Atelier?",
    items: [
      { title: "Qualität „Made in Hamburg“", text: "Nachhaltige und hochwertige Produktion" },
      { title: "Erfahrung und Kompetenz", text: "Über 30 Jahre Expertise in der Textilverarbeitung" },
      { title: "Flexibilität und Innovation", text: "Individuelle Lösungen für jede Anforderung" },
      { title: "Zuverlässigkeit und Partnerschaft", text: "Enge Zusammenarbeit mit unseren Kunden" },
    ],
  },
  cta: {
    title: "Bereit für hochwertige Textilproduktion?",
    text: "Möchten Sie Ihre Produkte „Made in Hamburg“ fertigen lassen? Dann kontaktieren Sie uns gerne für ein unverbindliches Gespräch oder ein individuelles Angebot.",
    button: "Jetzt Kontakt aufnehmen",
    imageAlt: "Hände nähen ein blaues Arbeitskleidungsstück an einer Industrienähmaschine",
  },
  services: {
    title: "Unsere Leistungen",
    intro: "Von der Hose bis zum Taucheranzug: Das reparieren, ändern und erneuern wir.",
    imageAlt: "Blauer Stoff läuft durch eine Nähmaschine",
    groups: [
      {
        title: "Kleidung",
        items: [
          { title: "Textilreparaturen", text: "Ob Risse, Löcher oder abgenutzte Stellen: Wir bringen Ihre Kleidung wieder in Form." },
          { title: "Reißverschlüsse", text: "Defekter Reißverschluss? Kein Problem! Wir ersetzen und reparieren schnell und zuverlässig." },
          { title: "Druckknöpfe und Ösen", text: "Wir befestigen oder ersetzen Druckknöpfe, Ösen und andere Verschlüsse fachgerecht." },
          { title: "Neues Futter", text: "Ein neuer Look von innen: Wir erneuern das Innenfutter Ihrer Jacken, Mäntel und Taschen." },
          { title: "Bügelarbeiten", text: "Perfekt gebügelt und knitterfrei: Wir bringen Ihre Kleidung in Bestform." },
        ],
      },
      {
        title: "Leder, Pelz und Taschen",
        items: [
          { title: "Lederreparaturen", text: "Professionelle Reparatur und Pflege für Ihre Lederjacken, Hosen oder Accessoires." },
          { title: "Taschenreparaturen", text: "Vom kaputten Reißverschluss bis zum defekten Henkel: Wir machen Ihre Lieblingstasche wieder einsatzbereit." },
          { title: "Pelzarbeiten", text: "Ob Umarbeitung oder Reparatur: Wir kümmern uns mit Sorgfalt um Ihre Pelzteile." },
          { title: "Motorradkombis", text: "Reparatur und Anpassung von Lederkombis für maximale Sicherheit und Komfort." },
          { title: "Schuhbearbeitung", text: "Kleine Reparaturen für Ihre Schuhe, damit sie wieder wie neu aussehen." },
        ],
      },
      {
        title: "Haus, Wasser und Sonderfälle",
        items: [
          { title: "Gardinenbearbeitung", text: "Maßgeschneiderte Anpassungen und Reparaturen für Ihre Gardinen und Vorhänge." },
          { title: "Markisen", text: "Wir reparieren und erneuern Markisenstoffe, damit Sie wieder optimalen Sonnenschutz genießen." },
          { title: "Taucheranzüge", text: "Dicht und einsatzbereit: Wir reparieren Neoprenanzüge für Hobby- und Profitaucher." },
          { title: "Und vieles mehr!", text: "Haben Sie eine besondere Anfrage? Sprechen Sie uns an, wir finden eine Lösung!" },
        ],
      },
    ],
    machinesTitle: "Unsere Maschinen",
    machinesQuantity: "Anzahl",
    machines: [
      { count: 6, title: "Einnadel-Nähmaschinen", text: "Präzise und vielseitig, ideal für verschiedenste Näharbeiten an Stoffen aller Art." },
      { count: 3, title: "Leder-Nähmaschinen", text: "Speziell für robuste Materialien wie Leder und dicke Textilien konzipiert." },
      { count: 1, title: "Freihand-Nähmaschine", text: "Perfekt für kreative, individuelle Arbeiten und komplizierte Stickereien." },
      { count: 2, title: "Doppelnadel-Nähmaschinen", text: "Zwei Nadeln für besonders stabile und gleichmäßige Nähte bei dicken Stoffen." },
      { count: 3, title: "Overlocks", text: "Saubere Kanten und elastische Nähte für professionell verarbeitete Kleidung." },
      { count: 1, title: "Überdeck-Nähmaschine", text: "Die beste Wahl für professionelle Säume und elastische Stoffe wie Jersey." },
      { count: 1, title: "Riegel-Automat", text: "Automatisches Verstärken von Belastungspunkten für langlebige Nähte." },
      { count: 1, title: "Pelz-Nähmaschine", text: "Spezialmaschine für feine und präzise Pelzverarbeitung." },
      { count: 1, title: "Stickerei-Automat", text: "Hochwertige Stickereien für Veredelungen und individuelle Designs." },
      { count: 1, title: "Knopf-Nähmaschine", text: "Schnelle und zuverlässige Befestigung von Knöpfen aller Art." },
      { count: 1, title: "Knopfloch-Nähmaschine", text: "Exakte Knopflöcher für professionelle und haltbare Ergebnisse." },
      { count: 2, title: "Saumnadel-Nähmaschinen", text: "Perfekt für saubere und haltbare Säume an Hosen, Röcken und Jacken." },
      { count: 3, title: "Hochdruckbügeleisen", text: "Für glatte und faltenfreie Ergebnisse auf jedem Stoff." },
      { count: 1, title: "Bügelpresse", text: "Professionelles Bügeln für perfekte Kanten und knitterfreie Textilien." },
    ],
  },
  contact: {
    title: "Was dürfen wir für Sie nähen?",
    intro: "Beschreiben Sie kurz, worum es geht: Stück, Material und Anzahl helfen uns weiter.",
    demoNote: "Demo: Dieses Formular prüft Ihre Eingaben, verschickt aber nichts.",
    form: {
      name: "Name",
      email: "E-Mail",
      subject: "Betreff",
      message: "Nachricht",
      submit: "Absenden",
      errors: {
        name: "Bitte tragen Sie Ihren Namen ein.",
        email: "Bitte tragen Sie Ihre E-Mail-Adresse ein.",
        emailFormat: "Die Adresse sieht unvollständig aus, zum Beispiel name@example.com.",
        subject: "Bitte nennen Sie einen Betreff.",
        message: "Bitte schreiben Sie eine kurze Nachricht.",
      },
    },
    success: {
      title: "Alles ausgefüllt, nichts verschickt",
      text: "Ihre Eingaben sind vollständig. Weil dies eine Portfolio-Kopie ist, wurde keine Nachricht gesendet und nichts gespeichert.",
      again: "Formular erneut ausfüllen",
    },
    details: "Atelier",
    placeholderNote: "Adresse, Telefon und E-Mail sind Platzhalter.",
    mapNote: "Karte in der Portfolio-Version entfernt.",
  },
  hours: {
    title: "Öffnungszeiten",
    today: "heute",
    rows: [
      { days: [1, 2, 3, 4, 5], label: "Montag bis Freitag", time: "09:00 – 19:00 Uhr" },
      { days: [6], label: "Samstag", time: "09:00 – 16:00 Uhr" },
      { days: [0], label: "Sonntag", time: "geschlossen" },
    ],
  },
  address: {
    lines: ["Musterstraße 1", "20000 Hamburg", "Deutschland"],
    phone: "Telefon",
    email: "E-Mail",
  },
  footer: {
    note: "Portfolio-Kopie, nicht die offizielle Website des Ateliers.",
    legal: "Rechtliches",
    top: "Nach oben",
  },
  notFound: {
    title: "Hier ist der Faden gerissen",
    text: "Diese Seite gibt es nicht.",
    back: "Zur Startseite",
  },
  legal: legalDe,
};

export type Dictionary = typeof de;
