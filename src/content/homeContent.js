// Shared by the React homepage and the static prerenderer.
export const homeCopy = {
  eyebrow: 'Biotech PhD · Operations & Strategy · Regulated Industries',
  headline: 'Biotech PhD who builds and runs operations where science, quality systems, and business results meet.',
  intro: 'I lead operations, regulatory compliance, laboratory buildouts, and commercial growth across biotechnology, clinical research, and regulated consumer markets. I also build applied AI tools to give teams faster execution and tighter operational control.',
  profileTitle: 'Scientific rigor. Regulated operations. Commercial execution.',
  profile: [
    'I hold a PhD in Bioengineering and a degree in Biology. My doctoral research developed functionalized hydroxyapatite biomaterials for bone and prosthetic applications, published in the International Journal of Applied Ceramic Technology.',
    'Across clinical research, cross-border biotechnology consulting, and regulated multi-city operations, I have built analytical laboratories from scratch, implemented quality and COFEPRIS compliance systems, supported FDA-regulated clinical research, and turned technical capabilities into revenue-generating operations.',
    'I pair that operational background with hands-on software and AI building. When a workflow needs tighter visibility, faster reporting, or human-supervised automation, I scope, build, and validate practical tools directly around how the team works.',
  ],
  contactTitle: 'Let’s talk.',
  contact: 'I welcome conversations about executive leadership, operations, commercial expansion, and strategic consulting across biotechnology, healthcare, regulated industries, and applied AI.',
  workflow: [
    'I turn operational needs into working systems. I start by mapping the workflow, constraints, and decision points, then prototype quickly, validate with real users, and refine with evidence.',
    'Depending on the problem, I combine AI agents, automations, custom scripts, APIs, and integrations, working from initial problem definition to production use with human oversight.',
  ],
};

export const projects = [
  {
    id: 'videovibe',
    name: 'VideoVibe',
    meta: 'Creator · Open-source project · 2026 to Present',
    url: 'https://github.com/Delkoman88/videovibe',
    problem: 'Video editing requires coordinating cuts, captions, visuals, and sound. Creators need a repeatable process that automates production tasks while preserving editorial control.',
    solution: 'An agentic video editing system that uses AI agents to coordinate local transcription, cuts, word-by-word captions, motion graphics, and audio processing. It pauses for human approval of the cut and visual plan, then produces platform-specific videos, covers, and captions.',
    contribution: 'I built VideoVibe around a repeatable production workflow: agent instructions, pipeline orchestration, channel-specific styles, and technical checks for the final deliveries.',
    usage: 'Released as an open-source project. Clone the repository on your machine, follow the setup guide, and start editing your videos with VideoVibe.',
    stack: ['Python', 'Node.js', 'FFmpeg', 'whisper.cpp', 'HyperFrames'],
    image: '/project-videovibe.webp',
    imageWidth: 1100,
    imageHeight: 665,
    imageAlt: 'Example frames from a vertical video edited with VideoVibe',
    caption: 'Example frames from the VideoVibe demo.',
    linkLabel: 'Explore on GitHub',
    accessNote: 'Open source · Apache-2.0 · Released',
  },
  {
    id: 'aqvarivs',
    name: 'AQVARIVS',
    meta: 'AI product builder · Private DJ copilot · 2026 to Present',
    url: '/servicios#caso-aqvarivs',
    internalLink: true,
    problem: 'DJs make decisions across music discovery, playlists, purchases, and live sets, but their preferences and creative context are usually fragmented across different tools.',
    solution: 'A personalized DJ copilot connected to the artist’s music library and Beatport workflow. AQVARIVS discovers and organizes music, adapts recommendations to favorites, discards, purchases, and previous sets, and turns playlists into editable set plans. It can also suggest transitions, mashups, BPM changes, and complete mixing routes, explaining the reasoning behind each combination.',
    contribution: 'I designed and built the product end to end: product definition, architecture, self-hosted deployment, custom Python tools, music integrations, interface, testing, and ongoing operation.',
    usage: 'Used by an electronic music artist to discover new music, organize a growing library, and prepare sets through a dedicated desktop and mobile interface or conversational commands.',
    stack: ['OpenClaw', 'Codex', 'Python', 'SQLite', 'Tailscale', 'Ubuntu', 'Beatport MCP'],
    image: '/services/aqvarivs-library.webp',
    imageWidth: 1916,
    imageHeight: 922,
    imageAlt: 'AQVARIVS personalized music library with artwork and technical track data',
    caption: 'Personalized music library with artwork, BPM, Camelot key, and verified Beatport links.',
    linkLabel: 'View full case',
    accessNote: 'Private product · In active use',
    gallery: [
      {
        image: '/services/aqvarivs-map.webp',
        imageWidth: 1909,
        imageHeight: 911,
        imageAlt: 'AQVARIVS musical map with genre groups and connections between tracks',
        caption: 'Musical map that groups tracks by genre and connects them by affinity.',
      },
      {
        image: '/services/aqvarivs-detail.webp',
        imageWidth: 1900,
        imageHeight: 911,
        imageAlt: 'AQVARIVS track detail with an explained transition recommendation',
        caption: 'Track detail with an explained recommendation for transitions and reference tracks.',
      },
    ],
  },
  {
    id: 'beauty-studio-copilot',
    name: 'Beauty Studio Copilot',
    meta: 'Solo builder · Product development · 2026 to Present',
    url: 'https://beauty-studio-copilot--beauty-studio-copilot.us-east4.hosted.app',
    problem: 'Beauty studios need to coordinate clients, appointments, and daily operations across fragmented WhatsApp and spreadsheet workflows.',
    solution: 'A management platform with client CRM, scheduling, Google Calendar integration, automated reminders, and operational dashboards.',
    contribution: 'I built the product solo, from problem definition and UX through implementation, production release, debugging, and ongoing iteration.',
    usage: 'Over 200 active users.',
    stack: ['Next.js', 'TypeScript', 'Firebase Auth', 'Firestore', 'Cloud Functions', 'Google Calendar API'],
    image: '/project-beauty.webp',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt: 'Beauty Studio Copilot sign-in page',
    caption: 'Sign-in page. Access to the management platform requires an account.',
    linkLabel: 'View Beauty Studio Copilot',
    accessNote: 'Public overview · App requires sign-in',
  },
];

export const projectFields = [
  ['problem', 'The need'], ['solution', 'What I built'],
  ['contribution', 'My contribution'], ['usage', 'In use'],
];

export const toolGroups = [
  { label: 'Understand the problem', tools: 'Map the workflow, constraints, and real opportunity.' },
  { label: 'Build the right solution', tools: 'Combine AI agents, automations, custom scripts, APIs, and interfaces around the way people actually work.' },
  { label: 'Ship and improve', tools: 'Launch early, observe real usage, and iterate with evidence.' },
];

export const capabilities = [
  { title: 'Operations & commercial strategy', desc: 'Aligning commercial priorities, multi-city logistics, supplier performance, and P&L accountability with practical daily execution.' },
  { title: 'Quality systems & regulatory compliance', desc: 'Building analytical laboratories, Certificates of Analysis, traceability, and operating procedures under COFEPRIS, FDA, and NOM-012 standards.' },
  { title: 'Biotechnology & life sciences', desc: 'Applying doctoral training in biomaterials and bioengineering alongside cross-border R&D sales, lab setup, and Mexico to US technology transfer.' },
  { title: 'Clinical research & data analysis', desc: 'Experience in international CRO clinical trials across neurology programs, coordinating compliance documentation and medical teams in Mexico and the United States.' },
  { title: 'AI agents & operational copilots', desc: 'Designing human-supervised agents and copilots that work on real operational data with explicit approval gates and documented control.' },
  { title: 'Automation & custom tooling', desc: 'Connecting internal tools, calendars, CRMs, and reporting workflows through custom applications, APIs, and repeatable scripts.' },
];

export const credibilityHighlights = [
  'PhD in Bioengineering',
  'Published Bone Biomaterials Research',
  'In-House HPLC Lab Buildout & Monetization',
  'COFEPRIS, FDA & NOM-012 Regulatory Experience',
  'Multi-City Operations Leadership (CDMX, GDL, MTY)',
  'Mexico to US Life Sciences Technology Transfer',
  'Commercial Strategy & P&L Accountability',
  'Human-Supervised AI & Operational Systems',
  'Biotech, Clinical Research & AgTech',
];
