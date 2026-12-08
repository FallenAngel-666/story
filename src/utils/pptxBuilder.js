import PptxGenJS from 'pptxgenjs';

const C = {
  bgDark: '071A26',
  bgDeep: '041018',
  bgPanel: '0B2838',
  bgForest: '13352C',
  teal: '2DD4BF',
  green: '5BB98C',
  cream: 'FAF7F0',
  softCream: 'D8D4C8',
  amber: 'EAB308',
  terracotta: 'D97742',
  coral: 'E05A47',
  border: '1F4959',
};

function addBaseChrome(slide, slideNum, chapter, accent = C.teal, bg = C.bgDark) {
  slide.background = { color: bg };

  // Subtle top accent stripe
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: accent },
    line: { color: accent, width: 0 },
  });

  // Top chapter pill
  slide.addShape('roundRect', {
    x: 0.65,
    y: 0.32,
    w: 2.5,
    h: 0.34,
    rectRadius: 0.17,
    fill: { color: C.bgPanel },
    line: { color: accent, width: 1 },
  });
  slide.addText(chapter, {
    x: 0.65,
    y: 0.32,
    w: 2.5,
    h: 0.34,
    fontFace: 'Calibri',
    fontSize: 9.5,
    bold: true,
    color: accent,
    align: 'center',
    valign: 'middle',
  });

  // Footer
  slide.addText('THE STORY OF STUFF  |  SWATHI NANDHANA M (B.Tech – Biomedical Engineering)', {
    x: 0.65,
    y: 7.05,
    w: 10.2,
    h: 0.3,
    fontFace: 'Calibri',
    fontSize: 9,
    color: '8BA7B3',
  });

  slide.addText(`${String(slideNum).padStart(2, '0')} / 17`, {
    x: 11.4,
    y: 7.05,
    w: 1.28,
    h: 0.3,
    fontFace: 'Calibri',
    fontSize: 10,
    bold: true,
    color: accent,
    align: 'right',
  });
}

function addEarthIllustration(slide, cx, cy, r = 1.35, ringColor = C.teal) {
  // Outer orbital ring
  slide.addShape('ellipse', {
    x: cx - r * 1.24,
    y: cy - r * 1.24,
    w: r * 2.48,
    h: r * 2.48,
    fill: { color: C.bgDark, transparency: 100 },
    line: { color: ringColor, width: 1.25, dashType: 'dash' },
  });
  // Ocean globe
  slide.addShape('ellipse', {
    x: cx - r,
    y: cy - r,
    w: r * 2,
    h: r * 2,
    fill: { color: '0D4F6B' },
    line: { color: ringColor, width: 2.2 },
  });
  // Stylized continents
  slide.addShape('roundRect', {
    x: cx - r * 0.65,
    y: cy - r * 0.55,
    w: r * 0.65,
    h: r * 0.95,
    rectRadius: 0.3,
    fill: { color: '2E7D5B' },
    line: { color: '2E7D5B', width: 0 },
  });
  slide.addShape('roundRect', {
    x: cx + r * 0.08,
    y: cy - r * 0.35,
    w: r * 0.62,
    h: r * 0.78,
    rectRadius: 0.28,
    fill: { color: '3F9B6D' },
    line: { color: '3F9B6D', width: 0 },
  });
}

function addCard(slide, { x, y, w, h, title, body, accent = C.teal, fill = C.bgPanel }) {
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.14,
    fill: { color: fill },
    line: { color: accent, width: 1.2 },
  });
  if (title) {
    slide.addText(title, {
      x: x + 0.22,
      y: y + 0.16,
      w: w - 0.44,
      h: 0.42,
      fontFace: 'Calibri',
      fontSize: 15,
      bold: true,
      color: accent,
    });
  }
  if (body) {
    slide.addText(body, {
      x: x + 0.22,
      y: y + (title ? 0.56 : 0.2),
      w: w - 0.44,
      h: h - (title ? 0.7 : 0.35),
      fontFace: 'Calibri',
      fontSize: 12.5,
      color: C.softCream,
      valign: 'top',
    });
  }
}

export function buildStoryOfStuffPptx() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Swathi Nandhana M';
  pptx.title = 'The Story of Stuff — Interactive Environmental Documentary';
  pptx.subject = 'Materials Economy, Consumerism, and Responsible Consumption';

  // SLIDE 1 — CINEMATIC OPENING
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 1, 'PROLOGUE', C.teal, C.bgDeep);
    addEarthIllustration(s, 6.666, 2.35, 1.25, C.teal);

    // Floating concept pills
    [
      { label: 'RESOURCES', x: 3.1, y: 1.55, c: C.green },
      { label: 'PRODUCTS', x: 8.65, y: 1.55, c: C.teal },
      { label: 'CONSUMPTION', x: 3.1, y: 2.85, c: C.terracotta },
    ].forEach((p) => {
      s.addShape('roundRect', {
        x: p.x,
        y: p.y,
        w: 1.65,
        h: 0.36,
        rectRadius: 0.18,
        fill: { color: C.bgPanel },
        line: { color: p.c, width: 1.2 },
      });
      s.addText(p.label, {
        x: p.x,
        y: p.y,
        w: 1.65,
        h: 0.36,
        fontSize: 9.5,
        bold: true,
        color: C.cream,
        align: 'center',
        valign: 'middle',
      });
    });

    s.addText('THE STORY OF STUFF', {
      x: 0.8,
      y: 4.15,
      w: 11.73,
      h: 1.0,
      fontFace: 'Calibri',
      fontSize: 48,
      bold: true,
      color: C.cream,
      align: 'center',
    });
    s.addText('“The Hidden Journey Behind Everything We Consume”', {
      x: 1.5,
      y: 5.15,
      w: 10.33,
      h: 0.55,
      fontFace: 'Georgia',
      fontSize: 20,
      italic: true,
      color: C.teal,
      align: 'center',
    });
    s.addText('Inspired by Annie Leonard & The Story of Stuff Project', {
      x: 2.5,
      y: 5.85,
      w: 8.33,
      h: 0.4,
      fontSize: 12,
      color: C.softCream,
      align: 'center',
    });
  }

  // SLIDE 2 — PRESENTER INTRODUCTION
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 2, 'PRESENTER', C.green, C.bgDark);
    addEarthIllustration(s, 10.35, 3.65, 1.35, C.green);

    s.addText('Presented by Swathi Nandhana M', {
      x: 0.85,
      y: 1.65,
      w: 7.6,
      h: 0.5,
      fontFace: 'Georgia',
      fontSize: 22,
      italic: true,
      color: C.teal,
    });
    s.addText('SWATHI NANDHANA M', {
      x: 0.85,
      y: 2.25,
      w: 7.8,
      h: 0.95,
      fontFace: 'Calibri',
      fontSize: 44,
      bold: true,
      color: C.cream,
    });
    s.addShape('rect', {
      x: 0.85,
      y: 3.3,
      w: 4.2,
      h: 0.05,
      fill: { color: C.green },
      line: { color: C.green, width: 0 },
    });
    addCard(s, {
      x: 0.85,
      y: 3.65,
      w: 7.3,
      h: 1.85,
      title: 'B.Tech – Biomedical Engineering',
      body: 'Exploring how human health, engineering design, and planetary ecosystems are deeply intertwined in the lifecycle of everyday objects.',
      accent: C.green,
    });
  }

  // SLIDE 3 — THE QUESTION
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 3, 'CHAPTER 01', C.teal, C.bgDark);
    s.addText('HAVE YOU EVER WONDERED...', {
      x: 0.7,
      y: 0.95,
      w: 5.5,
      h: 0.85,
      fontSize: 34,
      bold: true,
      color: C.cream,
    });
    s.addText('“Have you ever wondered where all the stuff in your life comes from?”', {
      x: 0.7,
      y: 1.9,
      w: 5.3,
      h: 1.2,
      fontFace: 'Georgia',
      fontSize: 19,
      italic: true,
      color: C.teal,
    });

    const items = [
      { title: 'Mobile Phone', desc: '30+ minerals, rare earths & global assembly', x: 6.5, y: 1.25, c: C.teal },
      { title: 'Clothes', desc: '2,700L of water per cotton shirt + synthetic dyes', x: 9.65, y: 1.25, c: C.amber },
      { title: 'Furniture', desc: 'Harvested timber, adhesives & varnishes', x: 6.5, y: 3.1, c: C.terracotta },
      { title: 'Packaged Food', desc: 'Agricultural land, plastic packaging & freight', x: 9.65, y: 3.1, c: C.green },
      { title: 'Electronic Devices', desc: 'Plastics, copper wiring, silicon & lithium', x: 8.05, y: 4.95, c: C.teal },
    ];
    items.forEach((it) => {
      addCard(s, { x: it.x, y: it.y, w: 2.95, h: 1.6, title: it.title, body: it.desc, accent: it.c });
    });
    addCard(s, {
      x: 0.7,
      y: 3.45,
      w: 5.3,
      h: 2.8,
      title: 'Everyday Objects, Invisible Origins',
      body: 'Inside every ordinary room sits a global supply chain spanning mines, forests, chemical plants, shipping lanes, and landfills.',
      accent: C.green,
    });
  }

  // SLIDE 4 — THE BIG PICTURE
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 4, 'CHAPTER 02', C.green, C.bgDark);
    s.addText('THE BIG PICTURE: THE MATERIALS ECONOMY', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 34,
      bold: true,
      color: C.cream,
    });
    s.addText('How the things we use affect communities and the environment from extraction to disposal.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.45,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.green,
    });

    const journey = [
      { label: 'EARTH RESOURCES', sub: 'Forests • Mines • Water', c: C.green },
      { label: 'FACTORIES & LABOR', sub: 'Energy • Chemicals • People', c: C.teal },
      { label: 'EVERYDAY STUFF', sub: 'Phones • Clothes • Plastics', c: C.amber },
      { label: 'LASTING IMPACT', sub: 'Communities & Ecosystems', c: C.terracotta },
    ];
    journey.forEach((n, idx) => {
      const x = 0.75 + idx * 3.1;
      addCard(s, { x, y: 2.35, w: 2.7, h: 1.85, title: n.label, body: n.sub, accent: n.c });
      if (idx < 3) {
        s.addShape('rightArrow', {
          x: x + 2.75,
          y: 3.1,
          w: 0.3,
          h: 0.35,
          fill: { color: C.teal },
          line: { color: C.teal, width: 0 },
        });
      }
    });

    addCard(s, {
      x: 0.75,
      y: 4.55,
      w: 3.75,
      h: 2.1,
      title: 'Ecosystems & Forests',
      body: 'Every product begins as timber, minerals, water, and energy drawn from living habitats.',
      accent: C.green,
    });
    addCard(s, {
      x: 4.78,
      y: 4.55,
      w: 3.75,
      h: 2.1,
      title: 'Communities & Workers',
      body: 'Millions of people extract, refine, assemble, and transport our everyday items.',
      accent: C.teal,
    });
    addCard(s, {
      x: 8.81,
      y: 4.55,
      w: 3.75,
      h: 2.1,
      title: 'The Materials Economy',
      body: 'An interconnected global system linking every purchase to planetary and social impact.',
      accent: C.terracotta,
    });
  }

  // SLIDE 5 — THE LINEAR SYSTEM
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 5, 'CORE FRAMEWORK', C.teal, C.bgDark);
    s.addText('THE LINEAR SYSTEM', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 38,
      bold: true,
      color: C.cream,
    });
    s.addText('A linear system cannot run indefinitely on a finite planet.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.4,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.coral,
    });

    const stages = [
      { n: '01', t: 'EXTRACTION', d: 'Harvesting timber, ores, oil & water from Earth.', c: C.green },
      { n: '02', t: 'PRODUCTION', d: 'Transforming raw inputs using energy & chemicals.', c: C.terracotta },
      { n: '03', t: 'DISTRIBUTION', d: 'Global transport while keeping shelf prices low.', c: C.teal },
      { n: '04', t: 'CONSUMPTION', d: 'Rapid buying fueled by ads & short lifespans.', c: C.amber },
      { n: '05', t: 'DISPOSAL', d: 'Landfilling & burning discarded goods.', c: C.coral },
    ];
    stages.forEach((st, i) => {
      const x = 0.65 + i * 2.48;
      addCard(s, { x, y: 2.45, w: 2.15, h: 3.6, title: `${st.n} • ${st.t}`, body: st.d, accent: st.c });
      if (i < 4) {
        s.addShape('rightArrow', {
          x: x + 2.18,
          y: 4.05,
          w: 0.27,
          h: 0.35,
          fill: { color: C.teal },
          line: { color: C.teal, width: 0 },
        });
      }
    });
  }

  // SLIDE 6 — EXTRACTION
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 6, 'STAGE 01', C.green, C.bgForest);
    s.addText('EXTRACTION', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 40,
      bold: true,
      color: C.cream,
    });
    s.addText('Taking natural resources from a finite Earth.', {
      x: 0.7,
      y: 1.68,
      w: 11.9,
      h: 0.4,
      fontFace: 'Georgia',
      fontSize: 17,
      italic: true,
      color: C.green,
    });

    // Visual illustration box (forest & mine diagram)
    s.addShape('roundRect', {
      x: 0.7,
      y: 2.3,
      w: 5.7,
      h: 4.3,
      rectRadius: 0.2,
      fill: { color: '0A2524' },
      line: { color: C.green, width: 1.5 },
    });
    s.addShape('triangle', { x: 1.3, y: 2.9, w: 1.3, h: 1.8, fill: { color: '2E7D5B' }, line: { color: '2E7D5B', width: 0 } });
    s.addShape('triangle', { x: 2.3, y: 2.7, w: 1.4, h: 2.0, fill: { color: '3F9B6D' }, line: { color: '3F9B6D', width: 0 } });
    s.addShape('triangle', { x: 4.2, y: 3.1, w: 1.7, h: 1.6, fill: { color: '6E4E37' }, line: { color: '8C6D4F', width: 1.5 } });
    s.addText('FORESTS  •  MINING  •  OIL EXTRACTION', {
      x: 0.9,
      y: 5.55,
      w: 5.3,
      h: 0.45,
      fontSize: 12,
      bold: true,
      color: C.green,
      align: 'center',
    });

    addCard(s, {
      x: 6.75,
      y: 2.3,
      w: 5.9,
      h: 1.3,
      title: 'Taking Natural Resources from Earth',
      body: 'Trees, water, metals, and fossil fuels are continuously harvested to feed industrial production.',
      accent: C.green,
    });
    addCard(s, {
      x: 6.75,
      y: 3.8,
      w: 5.9,
      h: 1.3,
      title: 'Mining, Logging & Resource Depletion',
      body: 'Clear-cutting forests, open-pit mining, and drilling exhaust finite reserves faster than nature regenerates.',
      accent: C.terracotta,
    });
    addCard(s, {
      x: 6.75,
      y: 5.3,
      w: 5.9,
      h: 1.3,
      title: 'Environmental Damage & Ecosystem Destruction',
      body: 'Habitat loss, soil erosion, and contaminated watersheds disrupt local wildlife and communities.',
      accent: C.coral,
    });
  }

  // SLIDE 7 — PRODUCTION
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 7, 'STAGE 02', C.terracotta, C.bgDark);
    s.addText('PRODUCTION', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 40,
      bold: true,
      color: C.cream,
    });
    s.addText('Raw materials enter factories and transform using energy, water, and synthetic chemicals.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.45,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.terracotta,
    });

    // Factory transformation diagram
    addCard(s, { x: 0.7, y: 2.35, w: 3.1, h: 1.7, title: 'RAW INPUTS', body: 'Timber • Ore • Petroleum • Water', accent: C.green });
    s.addShape('rightArrow', { x: 3.95, y: 3.0, w: 0.6, h: 0.4, fill: { color: C.terracotta }, line: { color: C.terracotta, width: 0 } });
    addCard(s, { x: 4.7, y: 2.35, w: 3.9, h: 1.7, title: 'FACTORY PROCESSING', body: 'High Energy + Synthetic Chemicals + Emissions', accent: C.terracotta });
    s.addShape('rightArrow', { x: 8.75, y: 3.0, w: 0.6, h: 0.4, fill: { color: C.teal }, line: { color: C.teal, width: 0 } });
    addCard(s, { x: 9.5, y: 2.35, w: 3.1, h: 1.7, title: 'FINISHED GOODS', body: 'Electronics • Textiles • Packaging', accent: C.teal });

    addCard(s, {
      x: 0.7,
      y: 4.4,
      w: 2.85,
      h: 2.2,
      title: 'Manufacturing',
      body: 'Industrial processes convert raw resources into standardized consumer items.',
      accent: C.terracotta,
    });
    addCard(s, {
      x: 3.78,
      y: 4.4,
      w: 2.85,
      h: 2.2,
      title: 'Energy & Water Use',
      body: 'Huge electricity and freshwater footprints power every assembly line.',
      accent: C.teal,
    });
    addCard(s, {
      x: 6.86,
      y: 4.4,
      w: 2.85,
      h: 2.2,
      title: 'Chemicals & Pollution',
      body: 'Toxic dyes, solvents, and plastics contaminate air and waterways.',
      accent: C.coral,
    });
    addCard(s, {
      x: 9.94,
      y: 4.4,
      w: 2.7,
      h: 2.2,
      title: 'Worker Health',
      body: 'Factory workers and nearby neighborhoods face direct toxic exposure.',
      accent: C.amber,
    });
  }

  // SLIDE 8 — DISTRIBUTION
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 8, 'STAGE 03', C.teal, C.bgDark);
    s.addText('DISTRIBUTION', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 40,
      bold: true,
      color: C.cream,
    });
    s.addText('Shipping goods globally while externalizing true environmental and social costs.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.45,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.teal,
    });

    const nodes = [
      { t: 'CARGO SHIPS', d: 'Intercontinental ocean freight', c: C.teal },
      { t: 'WAREHOUSES', d: 'Automated storage & sorting', c: C.green },
      { t: 'FREIGHT TRUCKS', d: 'Highway fossil-fuel delivery', c: C.terracotta },
      { t: 'SHOPPING CENTERS', d: 'Competitive low-price retail', c: C.amber },
    ];
    nodes.forEach((n, i) => {
      const x = 0.7 + i * 3.08;
      addCard(s, { x, y: 2.4, w: 2.65, h: 1.75, title: n.t, body: n.d, accent: n.c });
      if (i < 3) {
        s.addShape('rightArrow', { x: x + 2.72, y: 3.1, w: 0.3, h: 0.35, fill: { color: C.teal }, line: { color: C.teal, width: 0 } });
      }
    });

    addCard(s, {
      x: 0.7,
      y: 4.5,
      w: 3.8,
      h: 2.1,
      title: 'Transportation & Logistics',
      body: 'Products travel thousands of miles via ships, planes, and diesel trucks before reaching shelves.',
      accent: C.teal,
    });
    addCard(s, {
      x: 4.75,
      y: 4.5,
      w: 3.8,
      h: 2.1,
      title: 'Competitive Shelf Pricing',
      body: 'Keeping retail prices low depends on rapid turnover and cost-cutting along the supply chain.',
      accent: C.amber,
    });
    addCard(s, {
      x: 8.8,
      y: 4.5,
      w: 3.8,
      h: 2.1,
      title: 'Hidden Externalized Costs',
      body: 'Fuel emissions, low wages, and packaging waste are excluded from the checkout price tag.',
      accent: C.coral,
    });
  }

  // SLIDE 9 — CONSUMPTION
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 9, 'STAGE 04', C.amber, C.bgDark);
    s.addText('CONSUMPTION', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 40,
      bold: true,
      color: C.cream,
    });
    s.addText('The engine of the materials economy — driven by advertising and excessive purchasing.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.45,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.amber,
    });

    addCard(s, {
      x: 0.7,
      y: 2.35,
      w: 3.8,
      h: 4.15,
      title: '3,000+ Daily Ads',
      body: 'Digital feeds, billboards, and flash sales manufacture constant urgency and equate shopping with happiness.',
      accent: C.amber,
    });
    addCard(s, {
      x: 4.75,
      y: 2.35,
      w: 3.8,
      h: 4.15,
      title: 'The Shopping Treadmill',
      body: 'Work → Watch → Spend → Repeat keeps material throughput accelerating far beyond real human needs.',
      accent: C.teal,
    });
    addCard(s, {
      x: 8.8,
      y: 2.35,
      w: 3.8,
      h: 4.15,
      title: 'Fast Gadgets & Fashion',
      body: 'Micro-seasons and annual device launches turn durable goods into disposable impulse purchases.',
      accent: C.terracotta,
    });
  }

  // SLIDE 10 — PLANNED OBSOLESCENCE
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 10, 'THE DESIGN TRAP', C.coral, C.bgDark);
    s.addText('PLANNED OBSOLESCENCE', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 38,
      bold: true,
      color: C.cream,
    });
    s.addText('“Designed for the dump” — engineering limited useful lifespans into products.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.45,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.coral,
    });

    addCard(s, {
      x: 0.7,
      y: 2.35,
      w: 3.6,
      h: 4.15,
      title: 'BEFORE: DAY 1',
      body: '• Peak performance out of the box\n• Crisp display and strong battery\n• Promised reliability',
      accent: C.teal,
    });
    s.addShape('rightArrow', { x: 4.45, y: 4.2, w: 0.55, h: 0.45, fill: { color: C.coral }, line: { color: C.coral, width: 0 } });
    addCard(s, {
      x: 5.15,
      y: 2.35,
      w: 3.6,
      h: 4.15,
      title: 'AFTER: 24 MONTHS',
      body: '• Glued, non-replaceable battery\n• Proprietary screws & fragile parts\n• Repair priced higher than replacement',
      accent: C.coral,
    });
    addCard(s, {
      x: 9.0,
      y: 2.35,
      w: 3.65,
      h: 4.15,
      title: 'THE CONSEQUENCE',
      body: 'Consumers are forced to discard repairable electronics prematurely—multiplying global e-waste.',
      accent: C.amber,
    });
  }

  // SLIDE 11 — PERCEIVED OBSOLESCENCE
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 11, 'THE MIND TRAP', C.terracotta, C.bgDark);
    s.addText('PERCEIVED OBSOLESCENCE', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 38,
      bold: true,
      color: C.cream,
    });
    s.addText('Convincing us to throw away perfectly working items because trends have changed.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.45,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.terracotta,
    });

    addCard(s, {
      x: 0.7,
      y: 2.35,
      w: 5.4,
      h: 3.35,
      title: 'EXISTING PHONE — 100% FUNCTIONAL',
      body: '• Zero hardware defects\n• Calls, apps, and camera work smoothly\n• Still fulfills every practical need\n• Only labeled "outdated" by marketing cycles',
      accent: C.green,
    });
    addCard(s, {
      x: 7.2,
      y: 2.35,
      w: 5.4,
      h: 3.35,
      title: 'NEW MODEL — FASHION & HYPE',
      body: '• Minor cosmetic or color refresh\n• Heavy trend advertising & status pressure\n• Encourages premature replacement\n• Drives unnecessary resource extraction',
      accent: C.amber,
    });
    addCard(s, {
      x: 0.7,
      y: 5.9,
      w: 11.9,
      h: 0.85,
      body: 'Perceived obsolescence changes how products look on the outside so everyone can see how recently you bought them.',
      accent: C.terracotta,
    });
  }

  // SLIDE 12 — DISPOSAL
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 12, 'STAGE 05', C.coral, C.bgDark);
    s.addText('DISPOSAL: WHERE “AWAY” REALLY GOES', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 36,
      bold: true,
      color: C.cream,
    });
    s.addText('Products travel from household bins to overflowing landfills and toxic incinerators.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.45,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.coral,
    });

    addCard(s, { x: 0.7, y: 2.35, w: 2.75, h: 1.75, title: 'HOUSEHOLD DUSTBIN', body: 'Single-use packaging & broken goods exit homes daily.', accent: C.softCream });
    s.addShape('rightArrow', { x: 3.55, y: 3.05, w: 0.35, h: 0.35, fill: { color: C.coral }, line: { color: C.coral, width: 0 } });
    addCard(s, { x: 4.0, y: 2.35, w: 3.1, h: 1.75, title: 'LANDFILL MOUNDS', body: 'Leachate & methane emissions pollute soil and air.', accent: C.coral });
    s.addShape('rightArrow', { x: 7.2, y: 3.05, w: 0.35, h: 0.35, fill: { color: C.terracotta }, line: { color: C.terracotta, width: 0 } });
    addCard(s, { x: 7.65, y: 2.35, w: 4.95, h: 1.75, title: 'INCINERATION & RECYCLING LIMITS', body: 'Burning waste releases dioxins; recycling alone cannot keep up with linear inflow.', accent: C.amber });

    addCard(s, {
      x: 0.7,
      y: 4.45,
      w: 11.9,
      h: 2.1,
      title: 'Why Recycling Alone Cannot Fix the System',
      body: 'While recycling reduces some waste, most materials are downcycled or contaminated. Without slowing extraction and designing for reuse, waste continues to outpace recovery.',
      accent: C.green,
    });
  }

  // SLIDE 13 — THE HIDDEN COST
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 13, 'THE TRUE PRICE', C.coral, C.bgDark);
    s.addText('THE HIDDEN COST BEYOND THE PRICE TAG', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 36,
      bold: true,
      color: C.cream,
    });

    addCard(s, {
      x: 0.7,
      y: 1.95,
      w: 5.8,
      h: 4.15,
      title: 'ENVIRONMENTAL IMPACT',
      body: '• Deforestation & habitat fragmentation\n• Air pollution & greenhouse emissions\n• Water contamination from dyes & runoff\n• Resource depletion of finite minerals\n• Escalating global waste generation',
      accent: C.green,
    });
    addCard(s, {
      x: 6.8,
      y: 1.95,
      w: 5.8,
      h: 4.15,
      title: 'HUMAN IMPACT',
      body: '• Unsafe & underpaid workers’ conditions\n• Community displacement near extraction zones\n• Direct exposure to industrial pollution\n• Unequal distribution of environmental costs',
      accent: C.coral,
    });
    s.addText('“When an item is cheap at checkout, someone or some ecosystem elsewhere has already paid the true cost.”', {
      x: 0.7,
      y: 6.28,
      w: 11.9,
      h: 0.5,
      fontFace: 'Georgia',
      fontSize: 15,
      italic: true,
      color: C.amber,
      align: 'center',
    });
  }

  // SLIDE 14 — THE SYSTEM BEHIND OUR EVERYDAY LIVES
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 14, 'SYSTEMS VIEW', C.teal, C.bgDark);
    s.addText('THE SYSTEM BEHIND OUR EVERYDAY LIVES', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 36,
      bold: true,
      color: C.cream,
    });
    s.addText('Every stage is interconnected — fixing only one stage cannot solve every problem.', {
      x: 0.7,
      y: 1.65,
      w: 11.9,
      h: 0.45,
      fontFace: 'Georgia',
      fontSize: 16,
      italic: true,
      color: C.teal,
    });

    const web = [
      { t: 'NATURAL RESOURCES', d: 'Raw timber, ores & water', x: 1.2, y: 2.35, c: C.green },
      { t: 'FACTORIES', d: 'Manufacturing & chemicals', x: 5.05, y: 2.35, c: C.terracotta },
      { t: 'TRANSPORTATION', d: 'Global freight networks', x: 8.9, y: 2.35, c: C.teal },
      { t: 'RETAIL STORES', d: 'Marketing & pricing pressure', x: 1.2, y: 4.3, c: C.amber },
      { t: 'CONSUMERS', d: 'Daily purchasing choices', x: 5.05, y: 4.3, c: C.teal },
      { t: 'WASTE MANAGEMENT', d: 'Landfills, incineration, recovery', x: 8.9, y: 4.3, c: C.coral },
    ];
    web.forEach((w) => {
      addCard(s, { x: w.x, y: w.y, w: 3.2, h: 1.55, title: w.t, body: w.d, accent: w.c });
    });

    s.addText('Systemic Insight: Sustainable change requires redesigning materials, production, retail models, and consumption habits together.', {
      x: 0.7,
      y: 6.15,
      w: 11.9,
      h: 0.55,
      fontSize: 14,
      bold: true,
      color: C.green,
      align: 'center',
    });
  }

  // SLIDE 15 — RETHINK THE WAY WE CONSUME
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 15, 'THE TURNING POINT', C.green, C.bgDark);
    s.addText('RETHINK THE WAY WE CONSUME', {
      x: 0.7,
      y: 0.9,
      w: 11.9,
      h: 0.75,
      fontSize: 38,
      bold: true,
      color: C.cream,
    });

    addCard(s, {
      x: 0.7,
      y: 1.9,
      w: 5.65,
      h: 3.85,
      title: 'LEFT: THE PROBLEM',
      body: '• Excessive consumption\n• Fast production\n• Deforestation\n• Pollution\n• Landfills and waste',
      accent: C.coral,
    });
    s.addShape('rightArrow', { x: 6.45, y: 3.6, w: 0.45, h: 0.45, fill: { color: C.green }, line: { color: C.green, width: 0 } });
    addCard(s, {
      x: 7.0,
      y: 1.9,
      w: 5.65,
      h: 3.85,
      title: 'RIGHT: A BETTER APPROACH',
      body: '• Responsible consumption\n• Reuse and repair\n• Sustainable manufacturing\n• Resource conservation\n• Cleaner environments',
      accent: C.green,
    });

    addCard(s, {
      x: 0.7,
      y: 5.95,
      w: 11.95,
      h: 0.9,
      body: '“CHANGE DOESN’T BEGIN IN THE FACTORY. IT BEGINS WITH THE CHOICES WE MAKE.”',
      accent: C.teal,
    });
  }

  // SLIDE 16 — THE FINAL MESSAGE
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 16, 'REFLECTION', C.teal, C.bgDeep);
    addEarthIllustration(s, 6.666, 2.3, 1.2, C.green);

    s.addText('“THE WORLD HAS ENOUGH FOR EVERYONE’S NEEDS, BUT NOT EVERYONE’S GREED.”', {
      x: 0.9,
      y: 3.95,
      w: 11.5,
      h: 1.15,
      fontSize: 28,
      bold: true,
      color: C.cream,
      align: 'center',
    });
    s.addText('Every purchase is a choice. Every choice has an impact.', {
      x: 1.2,
      y: 5.2,
      w: 10.9,
      h: 0.5,
      fontFace: 'Georgia',
      fontSize: 20,
      italic: true,
      color: C.teal,
      align: 'center',
    });
    s.addText('Buy thoughtfully • Choose durability • Repair and reuse • Protect our shared home', {
      x: 1.5,
      y: 5.85,
      w: 10.3,
      h: 0.4,
      fontSize: 13,
      color: C.green,
      align: 'center',
    });
  }

  // SLIDE 17 — THANK YOU
  {
    const s = pptx.addSlide();
    addBaseChrome(s, 17, 'FINALE', C.green, C.bgDeep);
    addEarthIllustration(s, 6.666, 2.25, 1.15, C.teal);

    s.addText('THANK YOU!', {
      x: 1.0,
      y: 3.85,
      w: 11.33,
      h: 1.0,
      fontSize: 52,
      bold: true,
      color: C.cream,
      align: 'center',
    });
    addCard(s, {
      x: 3.65,
      y: 5.05,
      w: 6.03,
      h: 1.45,
      title: 'Presented by SWATHI NANDHANA M',
      body: 'B.Tech – Biomedical Engineering',
      accent: C.green,
    });
  }

  return pptx;
}

export async function downloadStoryOfStuffPptx() {
  const pptx = buildStoryOfStuffPptx();
  await pptx.writeFile({ fileName: 'The_Story_of_Stuff_Presentation.pptx' });
}
