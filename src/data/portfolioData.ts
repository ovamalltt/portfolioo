export interface WorkItem {
  id: string;
  index: string;
  title: string;
  category: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  deliverables: string[];
}

export interface ServiceItem {
  index: string;
  tabLabel: string;
  titleLead: string;
  titleAccent: string;
  title: string;
  tagline: string;
  description: string;
  tools: string[];
  outcomes: string[];
  surface: 'sand' | 'offwhite' | 'taupe' | 'black';
  contactTopic: string;
}

export interface CredentialCard {
  id: string;
  index: string;
  title: string;
  body: string;
  meta: string;
  surface: 'sand' | 'offwhite' | 'black';
  rotate: number;
}

export interface ReceiptLineItem {
  label: string;
  value: string;
}

export const PORTRAIT_IMAGE_PATH = 'public/assets/aistudio/PORTOFINALBAHAN2_d07005af.png';
export const INTRO_PORTRAIT_IMAGE_PATH = 'public/assets/aistudio/PORTOFINALBAHAN_1231c5f4.png';
export const CONTACT_EMAIL = 'ramadhan.akmal906@gmail.com';
export const SOCIAL_HANDLE = '@akmalramdhn';
export const RESUME_URL = 'https://drive.google.com/file/d/1V-dyZtck7vZRPWHk8FCTCePqmAHPxCOq/view?usp=drive_link';
export const INSTAGRAM_URL = 'https://www.instagram.com/akmalramdhn/';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/ovmlt/';
export const WHATSAPP_URL = 'https://wa.me/6285953781745?s=p';

export const CONTACT_TOPICS = [
  'Visual Branding & Identity',
  'Social Media & Campaign',
  'Event Creative Direction',
  'Web / UI Collaboration',
  'Just Saying Hi',
] as const;

export const PROCESS_STEPS = [
  { index: '01', label: 'Brief & vibe check' },
  { index: '02', label: 'Concept & direction' },
  { index: '03', label: 'Design, build, launch' },
];

export const FOOTER_STICKERS = [
  { id: 'bold', label: 'bold', shape: 'scallop', tone: 'sand', rotate: -8 },
  { id: 'warm', label: 'warm', shape: 'starburst', tone: 'taupe', rotate: 6 },
  { id: 'sharp', label: 'sharp', shape: 'pill', tone: 'offwhite', rotate: -5 },
  { id: 'logical', label: 'logical', shape: 'hexagon', tone: 'sand', rotate: 8 },
  { id: 'creative', label: 'creative', shape: 'flower', tone: 'taupe', rotate: -6 },
  { id: 'hi', label: 'hi!', shape: 'scallop', tone: 'offwhite', rotate: 9 },
] as const;

export const MARQUEE_ITEMS = [
  'akmal ramadhan',
  'visual branding',
  'creative media',
  'informatics',
  'akmal ramadhan',
  'visual branding',
  'creative media',
  'informatics',
];

export const HOUSE_RULES = [
  { index: '01', rule: 'no generic templates, ever' },
  { index: '02', rule: 'pixels meet logic' },
  { index: '03', rule: 'make it scroll-stopping' },
];

export const RECEIPT_ITEMS: ReceiptLineItem[] = [
  { label: "1× KARISMA ITPLN '26", value: '2.3M VIEWS' },
  { label: '1× CREATIVE ASSETS', value: '60+ DELIVERED' },
  { label: '1× KARISMA IG GROWTH', value: '+1,500 FOLLOWERS' },
  { label: '1× FUNTASTIC HIMAKA', value: '15K+ VIEWS' },
  { label: '1× REDAKSI TASMANIA', value: '13-PERSON TEAM' },
  { label: '1× HIMAKA REBRAND', value: 'VISUAL REFRESH' },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'karisma-itpln-2026',
    index: '01',
    title: 'Karisma ITPLN 2026',
    category: 'Creative Media & Publication',
    period: 'Jul – Sep 2026',
    role: 'Vice Coordinator Creative Media & Publication',
    summary:
      "Directed visual concepts for ITPLN's annual New Student Orientation Week. Produced 60+ creative assets in 30 days, generating 2.3 million content views and +1,500 new followers with cohesive publication, decoration, and documentation systems.",
    highlights: ['2.3M+ organic views', '60+ assets in 30 days', '+1,500 new followers'],
    deliverables: ['Visual Identity System', 'Social Campaign Rollout', 'Stage & Venue Decoration', 'Documentation Direction'],
  },
  {
    id: 'himaka-visual-refresh',
    index: '02',
    title: 'HIMAKA Visual Refresh',
    category: 'Brand Identity & Bureau Lead',
    period: 'Oct 2026 – Present',
    role: 'Head of Creative Media Bureau (Informatics Engineering Association)',
    summary:
      "Leading a full visual identity overhaul, structured content calendars, and creative workflows. Launched the new cabinet's debut visual system, outperforming previous annual engagement metrics.",
    highlights: ['Full cabinet rebrand', 'Structured content calendar', 'Record annual engagement'],
    deliverables: ['Brand Guidelines', 'Editorial Feed Grid', 'Motion Templates', 'Team Design Workflow'],
  },
  {
    id: 'funtastic-himaka',
    index: '03',
    title: 'Funtastic HIMAKA',
    category: 'Event Design Direction',
    period: 'Sep – Oct 2026',
    role: 'Design Lead (PDD Division)',
    summary:
      'Led visual direction for the Informatics Engineering Department Anniversary, achieving 500+ likes on flagship posts and 15,000+ views across event campaigns.',
    highlights: ['15,000+ campaign views', '500+ flagship post likes', 'Cohesive anniversary identity'],
    deliverables: ['Event Key Visuals', 'Countdown Reels & Teasers', 'Merchandise & Lanyards', 'Stage Backdrop'],
  },
  {
    id: 'shaqueena-tour-travel',
    index: '04',
    title: 'Shaqueena Tour & Travel',
    category: 'Commercial Brand Identity',
    period: 'Dec 2024 – Feb 2025',
    role: 'Head of Media and Design',
    summary:
      'Overhauled company logo systems, brand guidelines, and multi-platform promotional catalogs for Instagram and TikTok.',
    highlights: ['Complete logo overhaul', 'Brand guideline book', 'IG & TikTok promo catalogs'],
    deliverables: ['Logo & Wordmark System', 'Brand Style Guide', 'Travel Package Catalogs', 'Short-Form Video Templates'],
  },
  {
    id: 'lkmm-pra-td-ften',
    index: '05',
    title: 'LKMM Pra-TD FTEN x ENERGIZE',
    category: 'Event Branding',
    period: 'Jan – Mar 2025',
    role: 'Head of Design (PDD Division)',
    summary:
      'Designed end-to-end visual identity, stage backdrops, social media kits, and participant credentials for a week-long student leadership program.',
    highlights: ['End-to-end event branding', '7-day leadership program', 'Print & digital kit'],
    deliverables: ['Leadership Event Branding', 'Stage & Banner Systems', 'ID Passes & Certificates', 'Social Media Kit'],
  },
];

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    index: '01',
    tabLabel: '01 visual',
    titleLead: 'Visual Branding',
    titleAccent: '& Identity',
    title: 'Visual Branding & Identity',
    tagline: 'Stand out in a thumbnail. Hold up on a billboard.',
    description:
      'Logos, typography systems, color palettes, and visual guidelines engineered for immediate recognition across digital feeds and physical print.',
    tools: ['Figma', 'Affinity', 'Illustrator'],
    outcomes: ['Cohesive brand guidelines', 'Scalable logo & mark systems', 'Custom editorial typography'],
    surface: 'sand',
    contactTopic: 'Visual Branding & Identity',
  },
  {
    index: '02',
    tabLabel: '02 creative',
    titleLead: 'Creative',
    titleAccent: 'Direction',
    title: 'Creative Direction',
    tagline: 'Concept-first visual storytelling from brief to stage.',
    description:
      'Concepting, moodboards, event visual systems, and stage/decoration art direction that unify publication, documentation, and physical spaces.',
    tools: ['Art Direction', 'Concepting', 'Print'],
    outcomes: ['Unified event key visuals', 'Stage & spatial graphics', 'Cross-division PDD direction'],
    surface: 'offwhite',
    contactTopic: 'Event Creative Direction',
  },
  {
    index: '03',
    tabLabel: '03 social',
    titleLead: 'Social Media',
    titleAccent: 'Strategy',
    title: 'Social Media & Content Strategy',
    tagline: 'Systems built to earn attention without burning out.',
    description:
      'Scroll-stopping carousels, structured content calendars, and high-retention campaign rollouts backed by real audience performance tracking.',
    tools: ['Content Planning', 'Copywriting', 'Analytics'],
    outcomes: ['Multi-million view campaigns', 'Consistent publishing cadence', 'High-save carousel systems'],
    surface: 'taupe',
    contactTopic: 'Social Media & Campaign',
  },
  {
    index: '04',
    tabLabel: '04 motion',
    titleLead: 'Motion &',
    titleAccent: 'Video Editing',
    title: 'Motion & Video Editing',
    tagline: 'Pacing, rhythm, and sharp cuts made for modern feeds.',
    description:
      'Short-form edits, event teasers, and dynamic visual storytelling designed to hook viewers in the first two seconds and sustain watch time.',
    tools: ['CapCut', 'Short-Form Video', 'Motion Transitions'],
    outcomes: ['High-retention Reels & TikToks', 'Event hype teasers', 'Kinetic typographic motion'],
    surface: 'black',
    contactTopic: 'Social Media & Campaign',
  },
  {
    index: '05',
    tabLabel: '05 data',
    titleLead: 'Data Viz',
    titleAccent: '& Tech',
    title: 'Data Visualization & Tech',
    tagline: 'Where informatics rigor meets editorial clarity.',
    description:
      'Turning complex data into clean infographics and interactive web experiences, backed by an Informatics Engineering foundation.',
    tools: ['Data Viz', 'Web Dev', 'Python/SQL'],
    outcomes: ['Competition-grade infographics', 'Structured visual hierarchy', 'Logic-driven web interfaces'],
    surface: 'sand',
    contactTopic: 'Web / UI Collaboration',
  },
];

export const CREDENTIAL_CARDS: CredentialCard[] = [
  {
    id: 'education-itpln',
    index: '01',
    title: 'INSTITUT TEKNOLOGI PLN',
    body: 'Bachelor of Informatics Engineering · Bridging software logic with visual systems.',
    meta: '2024 — PRESENT · WEST JAKARTA',
    surface: 'sand',
    rotate: -3,
  },
  {
    id: 'editorial-tasmania',
    index: '02',
    title: 'REDAKSI TASMANIA',
    body: 'Editor-in-Chief · Led a 13-person editorial team across print, e-magazines & radio.',
    meta: 'MAN 1 BEKASI · EDITORIAL',
    surface: 'offwhite',
    rotate: 2.5,
  },
  {
    id: 'national-infographic-25',
    index: '03',
    title: "NATIONAL INFOGRAPHIC '25",
    body: 'ITPLN Media Competition · Data Science for Nuclear Clean Energy Needs.',
    meta: 'DATA VISUALIZATION · 2025',
    surface: 'black',
    rotate: -2,
  },
  {
    id: 'microsoft-azure-25',
    index: '04',
    title: "MICROSOFT AZURE '25",
    body: 'Cyber & Cloud Security Fundamentals · Lab Embedded System & Network.',
    meta: 'CLOUD SECURITY · 2025',
    surface: 'sand',
    rotate: 3,
  },
];
