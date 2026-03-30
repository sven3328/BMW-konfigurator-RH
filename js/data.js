// ===== Helpers =====
function eur(n){
  return new Intl.NumberFormat("hr-HR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(n);
}

function makeSvgPlaceholder(title, subtitle){
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#0b1f3f"/>
        <stop offset="1" stop-color="#071a33"/>
      </linearGradient>
      <radialGradient id="r" cx="70%" cy="30%" r="60%">
        <stop offset="0" stop-color="rgba(77,163,255,0.35)"/>
        <stop offset="1" stop-color="rgba(77,163,255,0)"/>
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect width="100%" height="100%" fill="url(#r)"/>
    <path d="M0 520 C 250 420 420 620 740 520 C 980 450 1080 560 1200 480 L1200 700 L0 700 Z"
          fill="rgba(123,97,255,0.18)"/>
    <text x="60" y="120" font-size="64" fill="rgba(234,241,255,0.92)" font-family="system-ui,Segoe UI,Roboto,Arial" font-weight="800">
      ${escapeXml(title)}
    </text>
    <text x="60" y="190" font-size="30" fill="rgba(169,184,214,0.92)" font-family="system-ui,Segoe UI,Roboto,Arial">
      ${escapeXml(subtitle)}
    </text>
    <text x="60" y="640" font-size="26" fill="rgba(169,184,214,0.92)" font-family="system-ui,Segoe UI,Roboto,Arial">
      BMW Konfigurator • Demo
    </text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg.trim());
}

function escapeXml(s){
  return String(s)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&apos;");
}

// ===== Konfiguracijske opcije =====
const CONFIG_OPTIONS = {
  colors: [
    { id:"alpine-white", name:"Alpine White (standard)", add:0 },
    { id:"black-sapphire", name:"Black Sapphire Metallic", add:1100 },
    { id:"mineral-grey", name:"Mineral Grey Metallic", add:1100 },
    { id:"portimao-blue", name:"Portimao Blue Metallic", add:1300 },
    { id:"tanzanite", name:"Tanzanite Blue (Individual)", add:3200 },
  ],
  wheels: [
    { id:"std-17", name:"Standard 17\"", add:0 },
    { id:"m-18", name:"M 18\" (Style)", add:1400 },
    { id:"m-19", name:"M 19\" (Sport)", add:2400 },
  ],
  packs: [
    { id:"sport", name:"Sport paket", add:1800, desc:"Sportska sjedala + detalji eksterijera/interijera" },
    { id:"m-sport", name:"M Sport paket", add:3200, desc:"M detalji + sportski izgled i ovjes (ovisno o modelu)" },
    { id:"comfort", name:"Comfort paket", add:1500, desc:"Grijanje sjedala + komforne opcije" },
    { id:"tech", name:"Tech paket", add:2600, desc:"Veći infotainment + napredne asistencije (demo)" },
  ],
  extras: [
    { id:"adaptive-susp", name:"Adaptivni ovjes", add:1600, desc:"Tvrđe/mekše postavke ovjesa" },
    { id:"hud", name:"Head-Up Display", add:1200, desc:"Projekcija podataka na staklo" },
    { id:"harman", name:"Harman/Kardon audio", add:900, desc:"Jači premium audio" },
    { id:"sunroof", name:"Panorama krov", add:1400, desc:"Stakleni krov (ovisno o karoseriji)" },
    { id:"assistant-pro", name:"Driving Assistant (Pro)", add:1900, desc:"Napredne asistencije (demo)" },
  ],
};

// ===== Modeli =====
// SLIKE DODAJEŠ OVDJE:
// Za svaki model imaš image:"assets/ime-slike.jpg"
// Ako slika ne postoji, prikazat će se placeholder automatski.

const BMW_MODELS = [
  // ===== Serija 1 (F70) =====
  { id:"f70-116i",  series:"Serija 1", gen:"F70", name:"116i",          fuel:"Benzin",         body:"Hatchback", base:33000,  image:"slike/f70-116i.jpg" },   // DODAJ SLIKU OVDJE
  { id:"f70-120i",  series:"Serija 1", gen:"F70", name:"120i",          fuel:"Benzin",         body:"Hatchback", base:38000,  image:"slike/f70-120i.jpg" },   // DODAJ SLIKU OVDJE
  { id:"f70-118d",  series:"Serija 1", gen:"F70", name:"118d",          fuel:"Dizel",          body:"Hatchback", base:38500,  image:"slike/f70-118d.jpg" },   // DODAJ SLIKU OVDJE
  { id:"f70-120d",  series:"Serija 1", gen:"F70", name:"120d",          fuel:"Dizel",          body:"Hatchback", base:40500,  image:"slike/f70-120d.jpg" },   // DODAJ SLIKU OVDJE
  { id:"f70-m135",  series:"Serija 1", gen:"F70", name:"M135 xDrive",   fuel:"Benzin",         body:"Hatchback", base:55000,  tag:"Sport", image:"slike/f70-m135.jpg" }, // DODAJ SLIKU OVDJE

  // ===== Serija 2 Gran Coupe / Coupe =====
  { id:"f74-220",   series:"Serija 2 Gran Coupe", gen:"F74", name:"220",           fuel:"Benzin", body:"Gran Coupe", base:41000, image:"slike/f74-220.jpg" },       // DODAJ SLIKU OVDJE
  { id:"f74-218d",  series:"Serija 2 Gran Coupe", gen:"F74", name:"218d",          fuel:"Dizel",  body:"Gran Coupe", base:42500, image:"slike/f74-218d.jpg" },      // DODAJ SLIKU OVDJE
  { id:"f74-220d",  series:"Serija 2 Gran Coupe", gen:"F74", name:"220d",          fuel:"Dizel",  body:"Gran Coupe", base:44000, image:"slike/f74-220d.jpg" },      // DODAJ SLIKU OVDJE
  { id:"f74-m235",  series:"Serija 2 Gran Coupe", gen:"F74", name:"M235 xDrive",   fuel:"Benzin", body:"Gran Coupe", base:59000, tag:"Sport", image:"slike/f74-m235.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g87-m2",    series:"Serija 2 Coupe",      gen:"G87", name:"M2",            fuel:"Benzin", body:"Coupe",      base:75000, tag:"480 KS", image:"slike/g87-m2.jpg" }, // DODAJ SLIKU OVDJE

  // ===== Serija 3 =====
  { id:"g20-318i",    series:"Serija 3", gen:"G20/G50", name:"318i",             fuel:"Benzin",         body:"Sedan", base:46000,  image:"slike/g20-318i.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g20-320i",    series:"Serija 3", gen:"G20/G50", name:"320i",             fuel:"Benzin",         body:"Sedan", base:51000,  image:"slike/g20-320i.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g20-330i-xd", series:"Serija 3", gen:"G20/G50", name:"330i xDrive",      fuel:"Benzin",         body:"Sedan", base:58000,  image:"slike/g20-330i-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g20-318d",    series:"Serija 3", gen:"G20/G50", name:"318d",             fuel:"Dizel",          body:"Sedan", base:48000,  image:"slike/g20-318d.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g20-320d",    series:"Serija 3", gen:"G20/G50", name:"320d",             fuel:"Dizel",          body:"Sedan", base:54000,  image:"slike/g20-320d.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g20-330d-xd", series:"Serija 3", gen:"G20/G50", name:"330d xDrive",      fuel:"Dizel",          body:"Sedan", base:62000,  image:"slike/g20-330d-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g20-330e",    series:"Serija 3", gen:"G20/G50", name:"330e",             fuel:"Plug-in Hybrid", body:"Sedan", base:60000,  image:"slike/g20-330e.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g20-330e-xd", series:"Serija 3", gen:"G20/G50", name:"330e xDrive",      fuel:"Plug-in Hybrid", body:"Sedan", base:62000,  image:"slike/g20-330e-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g20-m340i",   series:"Serija 3", gen:"G20/G50", name:"M340i xDrive",     fuel:"Benzin",         body:"Sedan", base:74000,  tag:"Sport", image:"slike/g20-m340i.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g20-m340d",   series:"Serija 3", gen:"G20/G50", name:"M340d xDrive",     fuel:"Dizel",          body:"Sedan", base:74000,  tag:"Sport", image:"slike/g20-m340d.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g80-m3",      series:"Serija 3", gen:"G8₀",     name:"M3 Competition",   fuel:"Benzin",         body:"Sedan", base:105000, tag:"530 KS", image:"slike/g80-m3.jpg" }, // DODAJ SLIKU OVDJE

  // ===== Serija 4 + i4 =====
  { id:"g22-420i",    series:"Serija 4", gen:"G22/G26", name:"420i",           fuel:"Benzin",     body:"Coupe",      base:54000,  image:"slike/g22-420i.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g22-430i-xd", series:"Serija 4", gen:"G22/G26", name:"430i xDrive",    fuel:"Benzin",     body:"Coupe",      base:58000,  image:"slike/g22-430i-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g22-420d",    series:"Serija 4", gen:"G22/G26", name:"420d",           fuel:"Dizel",      body:"Coupe",      base:56000,  image:"slike/g22-420d.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g22-430d-xd", series:"Serija 4", gen:"G22/G26", name:"430d xDrive",    fuel:"Dizel",      body:"Coupe",      base:60000,  image:"slike/g22-430d-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g22-m440i",   series:"Serija 4", gen:"G22/G26", name:"M440i xDrive",   fuel:"Benzin",     body:"Coupe",      base:78000,  tag:"Sport", image:"slike/g22-m440i.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g82-m4",      series:"Serija 4", gen:"G82",     name:"M4 Competition", fuel:"Benzin",     body:"Coupe",      base:108000, tag:"530 KS", image:"slike/g82-m4.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g26-i4-35",   series:"i4",       gen:"G26",     name:"i4 eDrive35",    fuel:"Električni", body:"Gran Coupe", base:58000,  image:"slike/g26-i4-35.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g26-i4-40",   series:"i4",       gen:"G26",     name:"i4 eDrive40",    fuel:"Električni", body:"Gran Coupe", base:65000,  image:"slike/g26-i4-40.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g26-i4-m50",  series:"i4",       gen:"G26",     name:"i4 M50",         fuel:"Električni", body:"Gran Coupe", base:85000,  tag:"Sport", image:"slike/g26-i4-m50.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g26-i4-m60",  series:"i4",       gen:"G26",     name:"i4 M60",         fuel:"Električni", body:"Gran Coupe", base:85000,  tag:"Sport", image:"slike/g26-i4-m60.jpg" }, // DODAJ SLIKU OVDJE

  // ===== Serija 5 + i5 =====
  { id:"g60-520i",    series:"Serija 5", gen:"G60/G61", name:"520i",            fuel:"Benzin",         body:"Sedan", base:60000,  image:"slike/g60-520i.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g60-520d",    series:"Serija 5", gen:"G60/G61", name:"520d",            fuel:"Dizel",          body:"Sedan", base:62000,  image:"slike/g60-520d.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g60-520d-xd", series:"Serija 5", gen:"G60/G61", name:"520d xDrive",     fuel:"Dizel",          body:"Sedan", base:64000,  image:"slike/g60-520d-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g60-540i-xd", series:"Serija 5", gen:"G60/G61", name:"540i xDrive",     fuel:"Benzin",         body:"Sedan", base:75000,  image:"slike/g60-540i-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g60-530e",    series:"Serija 5", gen:"G60/G61", name:"530e",            fuel:"Plug-in Hybrid", body:"Sedan", base:65000,  image:"slike/g60-530e.jpg" },      // DODAJ SLIKU OVDJE
  { id:"g60-550e-xd", series:"Serija 5", gen:"G60/G61", name:"550e xDrive",     fuel:"Plug-in Hybrid", body:"Sedan", base:80000,  image:"slike/g60-550e-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g60-i5-40",   series:"i5",       gen:"G60/G61", name:"i5 eDrive40",     fuel:"Električni",     body:"Sedan", base:70000,  image:"slike/g60-i5-40.jpg" },     // DODAJ SLIKU OVDJE
  { id:"g60-i5-x40",  series:"i5",       gen:"G60/G61", name:"i5 xDrive40",     fuel:"Električni",     body:"Sedan", base:78000,  image:"slike/g60-i5-x40.jpg" },    // DODAJ SLIKU OVDJE
  { id:"g60-i5-m60",  series:"i5",       gen:"G60/G61", name:"i5 M60",          fuel:"Električni",     body:"Sedan", base:100000, tag:"Sport", image:"slike/g60-i5-m60.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g90-m5",      series:"Serija 5", gen:"G90",     name:"M5 (V8 Hybrid)",  fuel:"Hybrid",         body:"Sedan", base:135000, tag:"727 KS", image:"slike/g90-m5.jpg" }, // DODAJ SLIKU OVDJE

  // ===== Serija 7 + i7 =====
  { id:"g70-740d",    series:"Serija 7", gen:"G70", name:"740d xDrive", fuel:"Dizel",      body:"Sedan", base:115000, image:"slike/g70-740d.jpg" },     // DODAJ SLIKU OVDJE
  { id:"g70-750e",    series:"Serija 7", gen:"G70", name:"750e",        fuel:"Hybrid",     body:"Sedan", base:125000, image:"slike/g70-750e.jpg" },     // DODAJ SLIKU OVDJE
  { id:"g70-760e-xd", series:"Serija 7", gen:"G70", name:"760e xDrive", fuel:"Hybrid",     body:"Sedan", base:135000, image:"slike/g70-760e-xd.jpg" },  // DODAJ SLIKU OVDJE
  { id:"g70-i7-50",   series:"i7",       gen:"G70", name:"i7 eDrive50", fuel:"Električni", body:"Sedan", base:115000, image:"slike/g70-i7-50.jpg" },    // DODAJ SLIKU OVDJE
  { id:"g70-i7-60",   series:"i7",       gen:"G70", name:"i7 xDrive60", fuel:"Električni", body:"Sedan", base:140000, image:"slike/g70-i7-60.jpg" },    // DODAJ SLIKU OVDJE
  { id:"g70-i7-m70",  series:"i7",       gen:"G70", name:"i7 M70",      fuel:"Električni", body:"Sedan", base:170000, tag:"Sport", image:"slike/g70-i7-m70.jpg" }, // DODAJ SLIKU OVDJE

  // ===== X Serija =====
  { id:"u11-x1-18i",  series:"X Serija", gen:"U11", name:"X1 sDrive18i", fuel:"Benzin",         body:"SUV", base:43000,  image:"slike/u11-x1-18i.jpg" },   // DODAJ SLIKU OVDJE
  { id:"u11-x1-20i",  series:"X Serija", gen:"U11", name:"X1 sDrive20i", fuel:"Benzin",         body:"SUV", base:45500,  image:"slike/u11-x1-20i.jpg" },   // DODAJ SLIKU OVDJE
  { id:"u11-x1-23i",  series:"X Serija", gen:"U11", name:"X1 xDrive23i", fuel:"Benzin",         body:"SUV", base:48000,  image:"slike/u11-x1-23i.jpg" },   // DODAJ SLIKU OVDJE
  { id:"u11-x1-m35i", series:"X Serija", gen:"U11", name:"X1 M35i",      fuel:"Benzin",         body:"SUV", base:52000,  tag:"Sport", image:"slike/u11-x1-m35i.jpg" }, // DODAJ SLIKU OVDJE
  { id:"u11-x1-18d",  series:"X Serija", gen:"U11", name:"X1 18d",       fuel:"Dizel",          body:"SUV", base:45000,  image:"slike/u11-x1-18d.jpg" },   // DODAJ SLIKU OVDJE
  { id:"u11-x1-20d",  series:"X Serija", gen:"U11", name:"X1 20d",       fuel:"Dizel",          body:"SUV", base:47000,  image:"slike/u11-x1-20d.jpg" },   // DODAJ SLIKU OVDJE
  { id:"u11-x1-23d",  series:"X Serija", gen:"U11", name:"X1 23d",       fuel:"Dizel",          body:"SUV", base:49000,  image:"slike/u11-x1-23d.jpg" },   // DODAJ SLIKU OVDJE
  { id:"u11-ix1",     series:"X Serija", gen:"U11", name:"iX1",          fuel:"Električni",     body:"SUV", base:47000,  image:"slike/u11-ix1.jpg" },      // DODAJ SLIKU OVDJE

  { id:"u10-x2-20i",   series:"X Serija", gen:"U10", name:"X2 sDrive20i", fuel:"Benzin",     body:"SUV", base:45000, image:"slike/u10-x2-20i.jpg" },      // DODAJ SLIKU OVDJE
  { id:"u10-x2-m35i",  series:"X Serija", gen:"U10", name:"X2 M35i",      fuel:"Benzin",     body:"SUV", base:54000, tag:"Sport", image:"slike/u10-x2-m35i.jpg" }, // DODAJ SLIKU OVDJE
  { id:"u10-x2-18d",   series:"X Serija", gen:"U10", name:"X2 sDrive18d", fuel:"Dizel",      body:"SUV", base:46000, image:"slike/u10-x2-18d.jpg" },      // DODAJ SLIKU OVDJE
  { id:"u10-x2-20d-xd",series:"X Serija", gen:"U10", name:"X2 xDrive20d", fuel:"Dizel",      body:"SUV", base:49000, image:"slike/u10-x2-20d-xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"u10-ix2",      series:"X Serija", gen:"U10", name:"iX2",          fuel:"Električni", body:"SUV", base:49000, image:"slike/u10-ix2.jpg" },         // DODAJ SLIKU OVDJE

  { id:"g45-x3-20xd", series:"X Serija", gen:"G45", name:"X3 20 xDrive",    fuel:"Benzin",         body:"SUV", base:58000, image:"slike/g45-x3-20xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g45-x3-30xd", series:"X Serija", gen:"G45", name:"X3 30 xDrive",    fuel:"Benzin",         body:"SUV", base:65000, image:"slike/g45-x3-30xd.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g45-x3-m50",  series:"X Serija", gen:"G45", name:"X3 M50 xDrive",   fuel:"Benzin",         body:"SUV", base:75000, tag:"Sport", image:"slike/g45-x3-m50.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g45-x3-20d",  series:"X Serija", gen:"G45", name:"X3 20d",          fuel:"Dizel",          body:"SUV", base:61000, image:"slike/g45-x3-20d.jpg" },    // DODAJ SLIKU OVDJE
  { id:"g45-x3-30e",  series:"X Serija", gen:"G45", name:"X3 30e",          fuel:"Plug-in Hybrid", body:"SUV", base:70000, image:"slike/g45-x3-30e.jpg" },    // DODAJ SLIKU OVDJE

  { id:"g05-x5-40i",  series:"X Serija", gen:"G05", name:"X5 40i",   fuel:"Benzin",         body:"SUV", base:90000,  image:"slike/g05-x5-40i.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g05-x5-m60i", series:"X Serija", gen:"G05", name:"X5 M60i",  fuel:"Benzin",         body:"SUV", base:115000, tag:"Sport", image:"slike/g05-x5-m60i.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g05-x5-30d",  series:"X Serija", gen:"G05", name:"X5 30d",   fuel:"Dizel",          body:"SUV", base:95000,  image:"slike/g05-x5-30d.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g05-x5-40d",  series:"X Serija", gen:"G05", name:"X5 40d",   fuel:"Dizel",          body:"SUV", base:102000, image:"slike/g05-x5-40d.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g05-x5-50e",  series:"X Serija", gen:"G05", name:"X5 50e",   fuel:"Plug-in Hybrid", body:"SUV", base:110000, image:"slike/g05-x5-50e.jpg" },   // DODAJ SLIKU OVDJE
  { id:"g05-x5m",     series:"X Serija", gen:"G05", name:"X5 M",     fuel:"Benzin",         body:"SUV", base:160000, tag:"Sport", image:"slike/g05-x5m.jpg" }, // DODAJ SLIKU OVDJE

  { id:"g06-x6-40i",  series:"X Serija", gen:"G06", name:"X6 40i",   fuel:"Benzin", body:"SUV", base:100000, image:"slike/g06-x6-40i.jpg" },    // DODAJ SLIKU OVDJE
  { id:"g06-x6-m60i", series:"X Serija", gen:"G06", name:"X6 M60i",  fuel:"Benzin", body:"SUV", base:125000, tag:"Sport", image:"slike/g06-x6-m60i.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g06-x6-30d",  series:"X Serija", gen:"G06", name:"X6 30d",   fuel:"Dizel",  body:"SUV", base:105000, image:"slike/g06-x6-30d.jpg" },    // DODAJ SLIKU OVDJE
  { id:"g06-x6-40d",  series:"X Serija", gen:"G06", name:"X6 40d",   fuel:"Dizel",  body:"SUV", base:112000, image:"slike/g06-x6-40d.jpg" },    // DODAJ SLIKU OVDJE
  { id:"g06-x6m",     series:"X Serija", gen:"G06", name:"X6 M",     fuel:"Benzin", body:"SUV", base:170000, tag:"Sport", image:"slike/g06-x6m.jpg" }, // DODAJ SLIKU OVDJE

  { id:"g07-x7-40i",  series:"X Serija", gen:"G07", name:"X7 40i",   fuel:"Benzin", body:"SUV", base:110000, image:"slike/g07-x7-40i.jpg" },    // DODAJ SLIKU OVDJE
  { id:"g07-x7-m60i", series:"X Serija", gen:"G07", name:"X7 M60i",  fuel:"Benzin", body:"SUV", base:145000, tag:"Sport", image:"slike/g07-x7-m60i.jpg" }, // DODAJ SLIKU OVDJE
  { id:"g07-x7-40d",  series:"X Serija", gen:"G07", name:"X7 40d",   fuel:"Dizel",  body:"SUV", base:120000, image:"slike/g07-x7-40d.jpg" },    // DODAJ SLIKU OVDJE

  { id:"xm-label-red", series:"X Serija", gen:"XM", name:"XM Label Red", fuel:"Hybrid", body:"SUV", base:180000, tag:"748 KS", image:"slike/xm-label-red.jpg" } // DODAJ SLIKU OVDJE
];

// Ako neka slika ne postoji, automatski će staviti placeholder
BMW_MODELS.forEach(m => {
  if(!m.image){
    const subtitle = `${m.series} (${m.gen}) ${m.fuel} ${m.body}`;
    m.image = makeSvgPlaceholder(m.name, subtitle);
  }
});

// Dropdown serije
const BMW_SERIES = [...new Set(BMW_MODELS.map(m => m.series))].sort();

// ===== Ponude u poslovnici =====
const BRANCH_OFFERS = [
  { modelId:"f70-120i",   price:37900,  note:"Dostupno odmah" },
  { modelId:"f70-120d",   price:40500,  note:"Dostupno odmah" },
  { modelId:"f70-m135",   price:54500,  note:"Dostupno odmah" },
  { modelId:"f74-220",    price:40900,  note:"Dostupno odmah" },
  { modelId:"f74-220d",   price:43900,  note:"Dostupno odmah" },
  { modelId:"g20-320d",   price:53900,  note:"Dostupno odmah" },
  { modelId:"g20-330e",   price:59900,  note:"Dostupno odmah" },
  { modelId:"g20-m340i",  price:73900,  note:"Dostupno odmah" },
  { modelId:"g22-420i",   price:53900,  note:"Dostupno odmah" },
  { modelId:"g22-m440i",  price:77500,  note:"Dostupno odmah" },
  { modelId:"g26-i4-40",  price:64900,  note:"Dostupno odmah" },
  { modelId:"g60-520d",   price:61900,  note:"Dostupno odmah" },
  { modelId:"g60-530e",   price:64900,  note:"Dostupno odmah" },
  { modelId:"g60-i5-40",  price:69900,  note:"Dostupno odmah" },
  { modelId:"g70-740d",   price:114900, note:"Dostupno odmah" },
  { modelId:"g70-i7-50",  price:114900, note:"Dostupno odmah" },
  { modelId:"u11-x1-18d", price:44900,  note:"Dostupno odmah" },
  { modelId:"u10-x2-m35i",price:53900,  note:"Dostupno odmah" },
  { modelId:"g05-x5-30d", price:94900,  note:"Dostupno odmah" },
  { modelId:"g07-x7-40d", price:119900, note:"Dostupno odmah" },
];