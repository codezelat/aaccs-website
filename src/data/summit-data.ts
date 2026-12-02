export interface FlagshipPillar {
  id: "ai" | "cloud" | "cyber";
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  extendedSummary: string;
  imageSlug: string;
  imageAlt: string;
  keyTopics: string[];
  careerPathways: string[];
  industryTakeaway: string;
}

export interface EcosystemDiscipline {
  id: string;
  index: string;
  title: string;
  summary: string;
  roles: string[];
}

export interface AudienceGroup {
  id: string;
  title: string;
  headline: string;
  description: string;
  outcomes: string[];
}

export interface ProgrammeFormat {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  setting: string;
}

export interface ExhibitionSector {
  title: string;
  focus: string;
  activations: string[];
}

export interface PartnershipTier {
  id: string;
  name: string;
  badge: string;
  availability: string;
  summary: string;
  highlights: string[];
  subjectLine: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface SpecialisedCategory {
  title: string;
  scope: string;
}

export interface FaqItem {
  id: string;
  category: "attendance" | "programme" | "partners" | "venue";
  question: string;
  answer: string;
}

export const SUMMIT_CONFIG = {
  event: {
    displayName: "ASIA ACC Summit 2027",
    fullName: "AI, Cloud & Cybersecurity Summit 2027",
    shortCode: "ACCS 2027",
    primaryTagline: "Empowering people. Shaping the future.",
    partnershipTagline: "Invest in the minds that will build tomorrow.",
    dateISO: "2027-01-23",
    dateDisplay: "Saturday, 23 January 2027",
    shortDate: "23 January",
    dayYear: "Saturday, 2027",
    city: "Colombo",
    country: "Sri Lanka",
    cityCountry: "Colombo, Sri Lanka",
    timeZone: "Asia/Colombo",
    venueName: "Main Auditorium, UCFM Tower",
    venueInstitution: "Faculty of Medicine, University of Colombo",
    venueFull: "Main Auditorium, UCFM Tower, Faculty of Medicine, University of Colombo",
    addressLine1: "No. 952, Maradana Road",
    addressLine2: "Colombo 08, Sri Lanka",
    fullAddress: "No. 952, Maradana Road, Colombo 08, Sri Lanka",
    auditoriumListedCapacity: 700,
    studentTarget: "500+",
    studentTargetLabel: "Planned student participation",
    studentAdmission: "Free",
    studentAdmissionLabel: "Student admission",
    domain: "https://accs.asia/",
    domainLabel: "accs.asia",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=UCFM+Tower+952+Maradana+Road+Colombo+08",
    officialVenueUrl: "https://med.cmb.ac.lk/ucfm-tower/halls/",
    officialVenueGalleryUrl: "https://med.cmb.ac.lk/ucfm-tower/gallery/",
    calendarIcsPath: "/summit-2027.ics",
  },
  features: {
    participantRegistration: false,
    speakersPublished: false,
    agendaPublished: false,
    exhibitionApproved: false,
    partnersPublished: false,
    publicPrices: false,
    publicProspectus: false,
  },
  contacts: {
    verifiedEmail: "info@codezela.com",
    subjects: {
      general: "ACC Summit General Enquiry",
      speaker: "ACC Summit Speaker Enquiry",
      partner: "ACC Summit Partnership Enquiry",
      titlePartner: "ACC Summit Title Partnership",
      prospectus: "ACC Summit Partnership Prospectus",
      exhibitor: "ACC Summit Exhibitor Enquiry",
      accessibility: "ACC Summit Accessibility Enquiry",
      academic: "ACC Summit Institutional & Community Enquiry",
    },
  },
} as const;

export function buildMailto(
  subjectKey: keyof typeof SUMMIT_CONFIG.contacts.subjects,
  body?: string
): string {
  const email = SUMMIT_CONFIG.contacts.verifiedEmail;
  const subject = encodeURIComponent(SUMMIT_CONFIG.contacts.subjects[subjectKey]);
  const bodyParam = body ? `&body=${encodeURIComponent(body)}` : "";
  return `mailto:${email}?subject=${subject}${bodyParam}`;
}

export const NAVIGATION_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Themes", href: "/#themes" },
  { label: "Speakers", href: "/#speakers" },
  { label: "Programme", href: "/#programme" },
  { label: "Exhibition", href: "/#exhibition" },
  { label: "Partners", href: "/#partners" },
  { label: "Venue", href: "/#venue" },
] as const;

export const EVENT_FACTS = [
  {
    value: "23 January",
    label: "Saturday, 2027",
    detail: "Full-day Colombo summit",
  },
  {
    value: "Colombo",
    label: "UCFM Tower, University of Colombo",
    detail: "No. 952, Maradana Road, Colombo 08",
  },
  {
    value: "500+",
    label: "Planned student participation",
    detail: "Participation target across Sri Lanka",
  },
  {
    value: "Free",
    label: "Student admission",
    detail: "Subject to attendance confirmation",
  },
] as const;

export const FLAGSHIP_PILLARS: FlagshipPillar[] = [
  {
    id: "ai",
    index: "01",
    title: "Artificial Intelligence",
    shortTitle: "AI & Applied ML",
    tagline: "Intelligence",
    description:
      "Explore generative AI, AI agents, large language models, applied machine learning and responsible AI.",
    extendedSummary:
      "Move beyond hype into production engineering: how modern language models, retrieval architectures, agentic workflows and evaluation pipelines are built, governed and deployed responsibly in real software teams.",
    imageSlug: "pillar-ai",
    imageAlt:
      "Illustrative scene of South Asian machine learning engineers and a senior mentor discussing model training metrics at a workstation.",
    keyTopics: [
      "Generative AI & LLM engineering",
      "Agentic workflows & tool use",
      "Applied machine learning & evaluation",
      "Retrieval-augmented architectures",
      "Responsible AI, safety & governance",
    ],
    careerPathways: [
      "AI / ML Engineer",
      "Applied Data Scientist",
      "AI Product & Solutions Engineer",
      "MLOps Specialist",
    ],
    industryTakeaway:
      "Understand what distinguishes durable AI engineering skills from surface-level prompt experimentation.",
  },
  {
    id: "cloud",
    index: "02",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & Platform",
    tagline: "Infrastructure",
    description:
      "Discover modern cloud infrastructure, containers, Kubernetes, CI/CD, platform engineering and DevSecOps.",
    extendedSummary:
      "Modern digital products rely on resilient, observable infrastructure. Sessions examine how engineering organisations architect cloud-native platforms, automate delivery pipelines and maintain reliability at scale.",
    imageSlug: "pillar-cloud",
    imageAlt:
      "Illustrative scene of cloud and platform engineers sketching distributed system architecture on a glass whiteboard in a Colombo studio.",
    keyTopics: [
      "Cloud-native architecture & multi-cloud fundamentals",
      "Containers, Kubernetes & service orchestration",
      "CI/CD automation & release engineering",
      "Platform engineering, observability & SRE",
      "Infrastructure as Code & DevSecOps pipelines",
    ],
    careerPathways: [
      "Cloud Infrastructure Engineer",
      "DevOps / Platform Engineer",
      "Site Reliability Engineer (SRE)",
      "Systems & Cloud Architect",
    ],
    industryTakeaway:
      "Learn how production engineering teams ship software reliably, control cloud costs and design resilient infrastructure.",
  },
  {
    id: "cyber",
    index: "03",
    title: "Cybersecurity",
    shortTitle: "Security & Trust",
    tagline: "Trust",
    description:
      "Understand defensive security, ethical hacking, digital trust, privacy and the skills that protect our connected world.",
    extendedSummary:
      "As banking, healthcare, public infrastructure and enterprise systems digitise across South Asia, security becomes everyone’s responsibility. Explore defensive operations, vulnerability thinking, identity protection and data privacy.",
    imageSlug: "pillar-cyber",
    imageAlt:
      "Illustrative scene of a cybersecurity practitioner guiding university students through live network telemetry and system defence.",
    keyTopics: [
      "Defensive security & SOC operations",
      "Ethical hacking & vulnerability assessment concepts",
      "Application & cloud security posture",
      "Identity, zero-trust architecture & digital trust",
      "Data privacy, compliance & incident resilience",
    ],
    careerPathways: [
      "Security Operations (SOC) Analyst",
      "Application / Cloud Security Engineer",
      "Vulnerability & Penetration Testing Specialist",
      "Governance, Risk & Privacy Analyst",
    ],
    industryTakeaway:
      "Build an ethical, defence-first mindset grounded in real enterprise threat models and Sri Lankan regulatory realities.",
  },
];

export const ECOSYSTEM_DISCIPLINES: EcosystemDiscipline[] = [
  {
    id: "software",
    index: "01",
    title: "Software engineering",
    summary:
      "Full-stack architecture, modern web & mobile engineering, API design, code quality and engineering craftsmanship.",
    roles: ["Full-Stack Engineer", "Frontend / Mobile Engineer", "Backend Systems Engineer"],
  },
  {
    id: "data",
    index: "02",
    title: "Data & analytics",
    summary:
      "Data pipelines, warehousing, business intelligence, statistical reasoning and evidence-led product decisions.",
    roles: ["Data Engineer", "Data / BI Analyst", "Analytics Engineer"],
  },
  {
    id: "product",
    index: "03",
    title: "Product, BA, QA & UI/UX",
    summary:
      "Human-centred interface design, product discovery, business analysis, agile delivery and quality engineering.",
    roles: ["Product Manager", "Business Analyst", "UI/UX Designer", "QA Automation Engineer"],
  },
  {
    id: "careers",
    index: "04",
    title: "Career development",
    summary:
      "Portfolio readiness, engineering interviews, mentorship, workplace communication and global remote collaboration.",
    roles: ["Internships", "Associate Engineering Tracks", "Industry Mentorship"],
  },
  {
    id: "innovation",
    index: "05",
    title: "Innovation & startups",
    summary:
      "Problem validation, building from Sri Lanka for global markets, technical founding teams and responsible entrepreneurship.",
    roles: ["Technical Founders", "Product Builders", "R&D Teams"],
  },
];

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    id: "al-students",
    title: "A/L-completed students",
    headline: "Discover your direction.",
    description:
      "Gain clarity on how modern computing disciplines actually work in industry before choosing your higher-education or technical training pathway.",
    outcomes: [
      "Understand real roles across AI, cloud, security and software",
      "Meet mentors and academic pathway advisors face to face",
    ],
  },
  {
    id: "undergraduates",
    title: "Undergraduates",
    headline: "Connect learning with practice.",
    description:
      "Bridge university coursework with how engineering teams design, deploy and secure production software in commercial environments.",
    outcomes: [
      "See how theory translates into modern engineering workflows",
      "Learn what employers look for in internship and graduate portfolios",
    ],
  },
  {
    id: "graduates",
    title: "Fresh graduates",
    headline: "Explore your next career step.",
    description:
      "Navigate the transition into full-time technology roles through candid career panels, technical insights and employer conversations.",
    outcomes: [
      "Benchmark your skills against current Sri Lankan & global hiring expectations",
      "Engage directly with participating technology and enterprise brands",
    ],
  },
  {
    id: "professionals",
    title: "Industry professionals",
    headline: "Share expertise and connect with talent.",
    description:
      "Contribute practical perspectives, represent your engineering culture and support the next wave of Sri Lankan practitioners.",
    outcomes: [
      "Participate through speaking, mentoring or corporate delegation",
      "Strengthen employer brand visibility among motivated emerging talent",
    ],
  },
];

export const PROGRAMME_FORMATS: ProgrammeFormat[] = [
  {
    code: "01 / FORMAT",
    title: "Keynotes",
    subtitle: "Insights into AI, cloud and digital security.",
    description:
      "High-clarity main-stage addresses examining where intelligent software, cloud infrastructure and cyber resilience are heading—framed for practical understanding rather than vendor jargon.",
    setting: "Main Auditorium",
  },
  {
    code: "02 / FORMAT",
    title: "Technical conversations",
    subtitle: "Applied technologies and career-ready perspectives.",
    description:
      "Focused sessions led by working engineers and architects unpacking real system trade-offs, modern toolchains, security practices and lessons from production.",
    setting: "Main Auditorium",
  },
  {
    code: "03 / FORMAT",
    title: "Industry panel",
    subtitle: "The future of technology careers.",
    description:
      "Moderated multi-perspective discussions bringing together engineering leaders, educators and hiring managers on skills, adaptability and career progression.",
    setting: "Main Auditorium",
  },
  {
    code: "04 / FORMAT",
    title: "Exhibition & networking",
    subtitle: "Explore products, meet companies and exchange ideas.",
    description:
      "Planned brand discovery stalls, live demonstrations, career desks and opt-in conversations connecting students directly with participating organisations.",
    setting: "Planned Exhibition Area (subject to venue approval)",
  },
];

export const EXHIBITION_INDUSTRY_TAGS = [
  "Technology",
  "Telecommunications",
  "Banking & finance",
  "Insurance",
  "FMCG",
  "Food & beverages",
  "Electronics",
  "Equipment",
  "Retail & lifestyle",
  "Education & recruitment",
] as const;

export const EXHIBITION_SECTORS: ExhibitionSector[] = [
  {
    title: "Technology & telecommunications",
    focus: "Cloud, AI, cybersecurity, enterprise software, 5G/fibre connectivity and developer platforms.",
    activations: ["Live product demo", "Engineering career desk", "Developer challenge"],
  },
  {
    title: "Banking, finance & insurance",
    focus: "Youth financial literacy, digital payments, savings products, protection and cyber-fraud awareness.",
    activations: ["Digital banking showcase", "Financial literacy hub", "Opt-in student onboarding"],
  },
  {
    title: "Electronics & workplace equipment",
    focus: "Laptops, mobile devices, peripherals, networking hardware, audio-visual gear and study setups.",
    activations: ["Hands-on device trial", "Hardware demo station", "Approved student offers"],
  },
  {
    title: "FMCG, food & beverages",
    focus: "Refreshment experiences, youth brand discovery and responsible product sampling.",
    activations: ["Branded refreshment station", "Approved sampling", "Delegate engagement"],
  },
  {
    title: "Retail, mobility & lifestyle",
    focus: "Everyday student essentials, urban mobility apps, wellness and responsible consumer services.",
    activations: ["Interactive brand booth", "App experience", "Opt-in QR promotions"],
  },
  {
    title: "Education, careers & professional services",
    focus: "Higher-education pathways, international qualifications, language readiness and recruitment.",
    activations: ["Pathway counselling desk", "CV & portfolio clinic", "Learning resource sharing"],
  },
];

export const PARTNERSHIP_TIERS: PartnershipTier[] = [
  {
    id: "title",
    name: "Title Partner",
    badge: "One exclusive opportunity",
    availability: "Strictly 1 organisation",
    summary:
      "Our highest level of brand association, with proposed “Presented by” co-branding rights, priority stage and digital campaign presence, executive programme consideration and a customised activation experience.",
    highlights: [
      "Exclusive “ASIA ACC Summit 2027 presented by [Your Brand]” lock-up on agreed assets",
      "Highest priority branding across Main Auditorium stage, venue entrance, website & campaigns",
      "Executive welcome or approved expert contribution on the main programme",
      "Priority premium exhibition space allocation (subject to approved venue layout)",
      "Dedicated campaign announcements, programme full-page feature & 10 corporate delegate passes",
      "Enhanced post-event impact & brand delivery report",
    ],
    subjectLine: "titlePartner",
    ctaLabel: "Discuss title partnership",
    featured: true,
  },
  {
    id: "strategic",
    name: "Strategic Partner",
    badge: "Flagship pillar alignment",
    availability: "Up to 3 organisations",
    summary:
      "Technology pillar association and targeted engagement across AI, Cloud & DevOps or Cybersecurity.",
    highlights: [
      "Premium stage, entrance and multi-channel digital campaign recognition",
      "Expert speaker nomination opportunity (subject to editorial programme review)",
      "Standard exhibition allocation included (subject to venue approval)",
      "Dedicated social announcements, full-page digital programme feature & 6 delegate passes",
    ],
    subjectLine: "partner",
    ctaLabel: "Enquire on Strategic tier",
  },
  {
    id: "industry",
    name: "Industry Partner",
    badge: "Corporate brand presence",
    availability: "Up to 4 organisations",
    summary:
      "Credible brand visibility, talent engagement and industry recognition across summit communications.",
    highlights: [
      "Stage, website profile, backlink and host acknowledgement",
      "Dedicated partner announcement, half-page digital programme advert & video spot",
      "Career or student offer promotion + optional exhibitor stall add-on",
      "3 corporate delegate passes & post-event engagement summary",
    ],
    subjectLine: "partner",
    ctaLabel: "Enquire on Industry tier",
  },
  {
    id: "exhibitor",
    name: "Exhibitor",
    badge: "Standalone floor presence",
    availability: "Premium & Standard stalls",
    summary:
      "Practical exhibition options for product launches, live demos, recruitment conversations and approved sampling without a full sponsorship tier.",
    highlights: [
      "Premium (~3m × 2m priority location) & Standard (~2m × 2m) space options planned",
      "Approved product display, guided trials, QR opt-in enquiries & exhibitor passes",
      "Website exhibitor directory listing (subject to written venue layout approval)",
    ],
    subjectLine: "exhibitor",
    ctaLabel: "Enquire about exhibiting",
  },
  {
    id: "specialised",
    name: "Specialised Partner",
    badge: "Category & in-kind",
    availability: "Tailored by category",
    summary:
      "Build a bespoke partnership around what your organisation does best—in cash, in kind or a combined activation.",
    highlights: [
      "Official Refreshment, Connectivity, Banking/Finance, Device, Wellbeing or Knowledge Partner",
      "Media, photography, mobility and sustainability collaborations by agreement",
      "Category designation and practical on-day student experience",
    ],
    subjectLine: "partner",
    ctaLabel: "Propose a partnership",
  },
];

export const SPECIALISED_CATEGORIES: SpecialisedCategory[] = [
  {
    title: "Official Refreshment Partner",
    scope: "Hydration, beverages or approved food products via a branded refreshment experience.",
  },
  {
    title: "Official Connectivity Partner",
    scope: "Event connectivity support, network infrastructure and approved communications branding.",
  },
  {
    title: "Official Banking / Finance Partner",
    scope: "Youth financial literacy, safe digital payments and responsible banking education.",
  },
  {
    title: "Official Device / Equipment Partner",
    scope: "Displays, laptops, AV hardware, demo stations or student learning equipment.",
  },
  {
    title: "Official Insurance / Wellbeing Partner",
    scope: "Education on digital/personal protection and student wellbeing with opt-in engagement.",
  },
  {
    title: "Official Knowledge / Career Partner",
    scope: "Industry mentorship, learning pathways, qualifications and career guidance resources.",
  },
];

export const PARTNER_VALUE_PILLARS = [
  {
    index: "01",
    title: "Marketing & brand",
    description:
      "Targeted visibility before, during and after the summit alongside hands-on product discovery with Sri Lanka’s emerging digital generation.",
  },
  {
    index: "02",
    title: "Talent & employer brand",
    description:
      "Position your engineering and corporate culture early with A/L graduates, undergraduates and aspiring technologists actively shaping career choices.",
  },
  {
    index: "03",
    title: "Thought leadership",
    description:
      "Contribute authentic practitioner insight through editorially approved keynotes, panels or technical conversations that genuinely educate.",
  },
  {
    index: "04",
    title: "Social & educational impact",
    description:
      "Help keep high-calibre industry knowledge and career exploration free at the point of entry for students across Sri Lanka.",
  },
] as const;

export const INSTITUTIONAL_ECOSYSTEM = [
  {
    role: "Summit Organiser",
    name: "Codezela Career Accelerator",
    shortName: "CCA",
    logo: "/brand/cca-logo.webp",
    logoWhite: "/brand/cca-logo-white.webp",
    logoWidth: 112,
    logoHeight: 157,
    url: "https://cca.it.com/",
    urlLabel: "cca.it.com",
    location: "Colombo, Sri Lanka",
    description:
      "An outcomes-driven technology education and career readiness initiative operating across five specialised schools—AI & Data Science, Software & Development, Systems Engineering, Creative Media & Design, and Marketing & Business—connecting learners with project-based sprints and industry mentorship.",
  },
  {
    role: "Powered By · Parent Technology Organisation",
    name: "Codezela Technologies",
    shortName: "CodeZela",
    logo: "/brand/codezela-logo.webp",
    logoWhite: "/brand/codezela-logo-white.webp",
    logoWidth: 210,
    logoHeight: 48,
    url: "https://codezela.com/",
    urlLabel: "codezela.com",
    location: "London, UK & Park Street, Colombo 02",
    description:
      "A software engineering, AI, cloud and digital transformation company headquartered in London with engineering operations in Colombo, building enterprise platforms, mobile systems and digital infrastructure globally.",
  },
  {
    role: "Academic & Higher Education Ecosystem Partner",
    name: "SITC Campus",
    shortName: "SITC Campus",
    logo: "/brand/sitc-logo.webp",
    logoWhite: "/brand/sitc-logo-white.webp",
    logoWidth: 196,
    logoHeight: 60,
    url: "https://sitc.lk/",
    urlLabel: "sitc.lk",
    location: "World Trade Center, Colombo 01 · Est. 2005",
    description:
      "Science and Information Technology City Campus (SITC Campus) is an established Sri Lankan private higher-education institution collaborating with Codezela Career Accelerator to bridge academic qualifications, practical technology training and student career progression.",
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "who-is-it-for",
    category: "attendance",
    question: "Who is the summit for?",
    answer:
      "The summit is designed for A/L-completed students, undergraduates, fresh graduates and aspiring technology professionals across Sri Lanka. Industry practitioners, educators and corporate representatives are also welcome to enquire about delegation, speaking or partnership opportunities.",
  },
  {
    id: "student-free",
    category: "attendance",
    question: "Is student participation free?",
    answer:
      "Yes. Student admission is intended to be free of charge, subject to the organiser’s attendance confirmation process and auditorium capacity arrangements.",
  },
  {
    id: "how-to-attend",
    category: "attendance",
    question: "How can I attend?",
    answer:
      "The organiser will announce official attendance and seat-confirmation arrangements through Codezela Career Accelerator and summit channels closer to the event. This website serves as the official information and enquiry portal and does not process participant registrations or ticket payments.",
  },
  {
    id: "speakers-agenda",
    category: "programme",
    question: "When will the speakers and detailed agenda be announced?",
    answer:
      "We are curating a line-up of working engineers, security practitioners, cloud architects and technology leaders. Confirmed speakers and timed session schedules (Asia/Colombo) will be published on this site as editorial approvals are finalised.",
  },
  {
    id: "can-i-speak",
    category: "programme",
    question: "Can industry practitioners propose a talk or panel contribution?",
    answer:
      "Yes. Experienced engineers, researchers and technology leaders with practical, educational insights across AI, Cloud & DevOps, Cybersecurity or software careers are invited to contact the programme team via the Speaker Enquiry link.",
  },
  {
    id: "exhibition-planned",
    category: "partners",
    question: "Will there be an exhibition?",
    answer:
      "A multi-industry exhibition and brand engagement concourse is planned alongside the auditorium programme, subject to written venue approval, floor-plan confirmation and safety guidelines. Organisations across technology, finance, telecoms, electronics, FMCG, retail and education can register exhibitor interest now.",
  },
  {
    id: "corporate-partner",
    category: "partners",
    question: "Can my organisation become a corporate partner or Title Partner?",
    answer:
      "Yes. One exclusive Title Partnership, Strategic Partnerships, Industry Partnerships, Specialised Category Designations and standalone Exhibitor packages are open for discussion. Contact the partnership desk to request the current Corporate Partnership & Exhibition Prospectus.",
  },
  {
    id: "where-held",
    category: "venue",
    question: "Where is the summit held?",
    answer:
      "ASIA ACC Summit 2027 is scheduled for Saturday, 23 January 2027 at the Main Auditorium, UCFM Tower, Faculty of Medicine, University of Colombo, No. 952 Maradana Road, Colombo 08, Sri Lanka.",
  },
  {
    id: "accessibility",
    category: "venue",
    question: "Are accessibility arrangements available?",
    answer:
      "We want the summit to be welcoming and accessible. Please contact the organising team in advance regarding individual mobility, seating, sensory or access requirements so specific arrangements can be verified directly with venue management.",
  },
];

export const EVENT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: SUMMIT_CONFIG.event.displayName,
  alternateName: SUMMIT_CONFIG.event.fullName,
  description:
    "AI, Cloud & Cybersecurity Summit for aspiring technology professionals in Colombo, Sri Lanka, organised by Codezela Career Accelerator.",
  startDate: SUMMIT_CONFIG.event.dateISO,
  endDate: SUMMIT_CONFIG.event.dateISO,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  isAccessibleForFree: true,
  image: ["https://accs.asia/brand/social-og.jpg"],
  location: {
    "@type": "Place",
    name: SUMMIT_CONFIG.event.venueFull,
    address: {
      "@type": "PostalAddress",
      streetAddress: SUMMIT_CONFIG.event.addressLine1,
      addressLocality: "Colombo 08",
      addressRegion: "Western Province",
      addressCountry: "LK",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "Codezela Career Accelerator",
    url: "https://cca.it.com/",
    parentOrganization: {
      "@type": "Organization",
      name: "Codezela Technologies",
      url: "https://codezela.com/",
    },
  },
  url: SUMMIT_CONFIG.event.domain,
};
