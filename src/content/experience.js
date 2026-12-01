export const experiences = [
  {
    id: 'TRP',
    company: 'TRYP México',
    role: 'Operations Manager | Analytical Lab, Compliance & Multi-City Operations',
    description:
      'As Operations Manager at Tryp, a regulated marketplace for legal cannabis-derived and CBD products, I built an in-house state-of-the-art HPLC analytical laboratory from scratch, implemented the quality system, Certificates of Analysis, and COFEPRIS compliance, and monetized the lab by providing third-party analytical testing services. I led operations teams of 15 to 20 people across Mexico City, Guadalajara, and Monterrey alongside 70 delivery personnel, connecting marketplace operations with vendor performance and B2B initiatives.',
    highlights: [
      'Recovered the full laboratory investment within two years through third-party analytical testing services, with a second laboratory planned in Guadalajara.',
      'Led a logistics initiative to collect inventory from suppliers and distribute it across the three cities, improving product availability. Participating vendors increased sales by 35%.'
    ],
    tags: ['HPLC Laboratory', 'COFEPRIS Compliance', 'Quality Systems', 'Multi-City Operations', 'B2B & Logistics'],
    image: '/tryp.webp'
  },
  {
    id: 'INC',
    company: 'INC Research (now Syneos Health)',
    role: 'Clinical Data Analysis | International CRO (2011 to 2013)',
    description:
      'At INC Research (now Syneos Health), an international Contract Research Organization, I worked in clinical data analysis for global pharmaceutical programs in Parkinson disease and epilepsy. My work operated under FDA, COFEPRIS, and Mexican NOM-012 clinical trial regulations, in ongoing communication with physicians in Boston to support clinical data quality and regulatory compliance.',
    highlights: [
      'Supported international pharmaceutical clinical trials in Parkinson disease and epilepsy under FDA, COFEPRIS, and NOM-012 standards.',
      'Maintained direct ongoing communication with clinical physicians in Boston.'
    ],
    tags: ['Clinical Trials', 'FDA & COFEPRIS', 'NOM-012', 'Clinical Data Analysis', 'International Pharma'],
    image: '/inc-research.svg'
  },
  {
    id: 'TRC',
    company: 'TRACELAB VENTURE BUILDERS',
    role: 'Strategy, Operations & Digital Systems',
    description:
      'At TraceLab Venture Builders, I help founders, brands, and operationally complex businesses turn operational friction and growth priorities into clear, reliable digital systems. My work combines business strategy, product definition, operational design, and fast execution to define what should be built, in what order, and at the right level of complexity for the business.',
    highlights: [
      'Design and build operator-led systems, including web-first MVPs, internal platforms, admin backoffices, lightweight CRMs, and operational copilots.',
      'Use AI-assisted development workflows to accelerate discovery, prototyping, and build cycles while maintaining business judgment and operational focus.',
      'Bring compliance, traceability, and market readiness discipline to digital tools for regulated or operationally complex businesses.'
    ],
    links: [
      { label: 'Explore TraceLab', url: 'https://tracelabconsulting.com.mx/' }
    ],
    tags: ['Business Strategy', 'Operational Design', 'Digital Systems', 'Market Readiness', 'Regulated Industries'],
    image: '/tracelab.webp'
  },
  {
    id: 'BJB',
    company: 'Baja Biotech',
    role: 'Co-Founder & Biotech Consultant (2014 to 2017)',
    description:
      'At Baja Biotech, I co-founded and commercialized tailored R&D solutions for biotechnology and molecular biology laboratories across Mexico and the United States, including oligonucleotides (synthetic DNA). I connected research institutions in La Jolla, California, with laboratories in Mexico to support technology transfer, technical sales, client training, and laboratory setup projects.',
    tags: ['Mexico to US Tech Transfer', 'Oligonucleotides & R&D', 'Technical Sales', 'Lab Setup'],
    image: '/baja-biotech.svg'
  },
  {
    id: 'URL',
    company: 'URBN LEAVES',
    role: 'Co-Founder | AgTech Venture',
    description:
      'Co-founded a Mexican AgTech venture focused on urban agriculture, hydroponics, and controlled-environment systems, operating in Tijuana and Ensenada. Built modular production systems, traceability workflows, and commercial partnerships, including an alliance with Grupo Modelo.',
    tags: ['AgTech', 'Hydroponics', 'Controlled Environments', 'Commercial Partnerships'],
    highlights: [
      'Selected by Entrepreneur magazine (2019) as one of the "60 rockstars de los emprendedores".',
      'Invited to Shark Tank (2020) and established a commercial alliance with Grupo Modelo.'
    ],
    image: '/urbn.webp'
  }
];

export const experienceGroups = [
  { id: 'experience', title: 'Life Sciences & Regulated Operations', items: [experiences[3], experiences[1], experiences[0]] },
  { id: 'biotech-agtech', title: 'Strategy Consulting & Ventures', items: [experiences[2], experiences[4]] },
];
