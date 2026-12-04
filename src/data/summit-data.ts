export interface SummitTrack {
  id: "ai" | "cloud" | "cyber";
  index: string;
  label: string;
  title: string;
  headline: string;
  description: string;
  extendedSummary: string;
  imageSlug: string;
  imageAlt: string;
  tags: string[];
  stageHighlights: string[];
}

export interface EcosystemTopic {
  id: string;
  title: string;
  summary: string;
}

export interface AudienceGroup {
  id: string;
  title: string;
  headline: string;
  description: string;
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
    auditoriumCapacity: 700,
    domain: "https://accs.asia/",
    domainLabel: "accs.asia",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=UCFM+Tower+952+Maradana+Road+Colombo+08",
    officialVenueUrl: "https://med.cmb.ac.lk/ucfm-tower/halls/",
    officialVenueGalleryUrl: "https://med.cmb.ac.lk/ucfm-tower/gallery/",
    calendarIcsPath: "/summit-2027.ics",
  },
  contacts: {
    verifiedEmail: "info@sitc.lk",
    phoneDisplay: "+94 76 8622 302",
    phoneHref: "tel:+94768622302",
    officeAddress: "SITC Campus · World Trade Center, Level 26 East Tower, Colombo 01",
    officeAddressSecondary: "345/35, R.I.T. Alles Mawatha, Colombo 08",
    subjects: {
      general: "ACC Summit 2027 — General Enquiry",
      speaker: "ACC Summit 2027 — Speaker Enquiry",
      partner: "ACC Summit 2027 — Partnership Enquiry",
      titlePartner: "ACC Summit 2027 — Title Partnership",
      prospectus: "ACC Summit 2027 — Partnership Prospectus Request",
      exhibitor: "ACC Summit 2027 — Exhibitor Enquiry",
      accessibility: "ACC Summit 2027 — Accessibility Support",
      academic: "ACC Summit 2027 — University & Student Community",
    },
  },
  socials: {
    sitcWebsite: "https://sitc.lk/",
    sitcFacebook: "https://www.facebook.com/sitc.campus",
    ccaFacebook: "https://www.facebook.com/codezelaca",
    ccaLinkedin: "https://www.linkedin.com/company/codezelaca/",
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
  { label: "Tracks", href: "/#themes" },
  { label: "Programme", href: "/#programme" },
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
    label: "UCFM Tower, Colombo 08",
    detail: "Main Auditorium · 700-seat hall",
  },
  {
    value: "1500+",
    label: "Student delegates",
    detail: "Across Sri Lankan campuses",
  },
  {
    value: "Free",
    label: "Student admission",
    detail: "Tickets releasing soon",
  },
] as const;

export const SUMMIT_TRACKS: SummitTrack[] = [
  {
    id: "ai",
    index: "01",
    label: "Intelligence",
    title: "Artificial Intelligence",
    headline: "From foundation models to real-world intelligent systems.",
    description:
      "Keynotes and technical sessions unpacking generative AI, autonomous agents, large language models in production and responsible AI engineering.",
    extendedSummary:
      "Hear directly from practitioners building and deploying AI products—covering modern LLM architectures, retrieval systems, agent workflows, evaluation benchmarks and ethical AI governance.",
    imageSlug: "pillar-ai",
    imageAlt:
      "Machine learning engineers and a senior mentor discussing model performance metrics at a studio workstation.",
    tags: ["Generative AI", "AI Agents", "LLMs in Production", "Responsible AI"],
    stageHighlights: [
      "Building reliable AI applications beyond prototypes",
      "Agentic workflows, retrieval and model evaluation",
      "Safety, governance and real-world enterprise adoption",
      "Emerging AI engineering roles across global teams",
    ],
  },
  {
    id: "cloud",
    index: "02",
    label: "Infrastructure",
    title: "Cloud & DevOps",
    headline: "The modern backbone behind scalable global software.",
    description:
      "Practical perspectives on cloud-native infrastructure, containers, Kubernetes, automated CI/CD delivery, platform engineering and DevSecOps.",
    extendedSummary:
      "Explore how high-performing engineering teams design resilient cloud platforms, automate software delivery, observe distributed systems and scale reliably from startup to enterprise.",
    imageSlug: "pillar-cloud",
    imageAlt:
      "Cloud and platform engineers mapping distributed system architecture on a glass whiteboard.",
    tags: ["Cloud Architecture", "Kubernetes", "CI/CD Pipelines", "DevSecOps"],
    stageHighlights: [
      "Designing resilient multi-cloud and container architectures",
      "Automated release pipelines and Infrastructure as Code",
      "Observability, site reliability and incident readiness",
      "Platform engineering practices in modern tech companies",
    ],
  },
  {
    id: "cyber",
    index: "03",
    label: "Trust",
    title: "Cybersecurity",
    headline: "Protecting digital infrastructure, data and public trust.",
    description:
      "Frontline insights into defensive security operations, ethical hacking, zero-trust architecture, application security and modern data privacy.",
    extendedSummary:
      "As financial services, telecoms and enterprise platforms rapidly digitise across Asia, security leaders share how organisations defend critical systems, respond to threats and cultivate security talent.",
    imageSlug: "pillar-cyber",
    imageAlt:
      "Cybersecurity specialist walking university delegates through network defence telemetry on a laptop.",
    tags: ["Defensive Security", "Ethical Hacking", "Zero Trust", "Digital Privacy"],
    stageHighlights: [
      "Modern threat landscapes and security operations (SOC)",
      "Ethical vulnerability discovery and secure-by-design code",
      "Identity protection, cloud security and zero-trust models",
      "Privacy, resilience and high-demand security careers",
    ],
  },
];

export const ECOSYSTEM_TOPICS: EcosystemTopic[] = [
  {
    id: "software",
    title: "Software engineering",
    summary: "Modern web, mobile and backend systems architecture built for scale.",
  },
  {
    id: "data",
    title: "Data & analytics",
    summary: "Data engineering pipelines, analytics platforms and evidence-led decisions.",
  },
  {
    id: "product",
    title: "Product, BA, QA & UX",
    summary: "Human-centred design, product discovery, agile delivery and quality engineering.",
  },
  {
    id: "careers",
    title: "Career acceleration",
    summary: "Industry readiness, engineering portfolios, mentorship and global opportunities.",
  },
  {
    id: "innovation",
    title: "Innovation & startups",
    summary: "Building high-impact technology products from Sri Lanka for global markets.",
  },
];

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    id: "al-students",
    title: "A/L-completed students",
    headline: "Discover your direction.",
    description:
      "Gain clarity on modern computing fields and future-proof technology pathways directly from academic and industry leaders.",
  },
  {
    id: "undergraduates",
    title: "Undergraduates",
    headline: "Connect learning with practice.",
    description:
      "Bridge university studies with how real engineering teams build, ship and secure production software.",
  },
  {
    id: "graduates",
    title: "Fresh graduates",
    headline: "Step confidently into industry.",
    description:
      "Meet employers, sharpen your career direction and learn what leading technology teams look for in emerging talent.",
  },
  {
    id: "professionals",
    title: "Industry professionals",
    headline: "Share expertise and meet talent.",
    description:
      "Exchange ideas with peers, represent your engineering culture and mentor Sri Lanka’s next wave of practitioners.",
  },
];

export const PROGRAMME_FORMATS: ProgrammeFormat[] = [
  {
    code: "01 / STAGE",
    title: "Flagship keynotes",
    subtitle: "Visionary perspectives across AI, cloud and digital security.",
    description:
      "High-impact main-stage addresses examining technological shifts, regional opportunities and what matters next for builders.",
    setting: "Main Auditorium",
  },
  {
    code: "02 / STAGE",
    title: "Technical talks",
    subtitle: "Real architectures, engineering lessons and applied workflows.",
    description:
      "Focused practitioner sessions unpacking how modern AI systems, cloud platforms and security defences operate in production.",
    setting: "Main Auditorium",
  },
  {
    code: "03 / STAGE",
    title: "Leadership panels",
    subtitle: "Candid conversations on skills, hiring and global tech careers.",
    description:
      "Moderated discussions bringing together engineering leaders, academic voices and industry hiring managers.",
    setting: "Main Auditorium",
  },
  {
    code: "04 / CONCOURSE",
    title: "Exhibition & networking",
    subtitle: "Live product demos, employer booths and direct connections.",
    description:
      "Interactive brand showcases, career desks and hands-on technology demonstrations connecting delegates with leading organisations.",
    setting: "Exhibition Concourse",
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
    focus: "Cloud platforms, AI tools, cybersecurity, enterprise software, connectivity and developer ecosystems.",
    activations: ["Live product demo", "Engineering career desk", "Developer showcase"],
  },
  {
    title: "Banking, finance & insurance",
    focus: "Digital banking apps, youth financial literacy, FinTech innovation and cyber-safety awareness.",
    activations: ["App experience", "Youth finance hub", "Graduate talent desk"],
  },
  {
    title: "Electronics & hardware",
    focus: "Laptops, mobile devices, developer workstations, peripherals, networking and AV equipment.",
    activations: ["Hands-on device zone", "Hardware showcase", "Student offers"],
  },
  {
    title: "FMCG, food & beverages",
    focus: "Campus refreshment experiences, product discovery and youth brand activations.",
    activations: ["Refreshment lounge", "Product sampling", "Brand experience"],
  },
  {
    title: "Retail, mobility & lifestyle",
    focus: "Student essentials, urban mobility platforms, digital lifestyle services and consumer brands.",
    activations: ["Interactive booth", "Platform demo", "Delegate perks"],
  },
  {
    title: "Higher education & careers",
    focus: "Academic progression, international qualifications, career mentorship and talent recruitment.",
    activations: ["Academic guidance desk", "CV & portfolio clinic", "Career pathways"],
  },
];

export const PARTNERSHIP_TIERS: PartnershipTier[] = [
  {
    id: "title",
    name: "Title Partner",
    badge: "One exclusive opportunity",
    availability: "1 Exclusive Organisation",
    summary:
      "The summit’s signature presenting association—combining exclusive “Presented by” co-branding across stage and digital campaigns with keynote presence and flagship exhibition space.",
    highlights: [
      "Exclusive “ASIA ACC Summit 2027 presented by [Your Brand]” lock-up across summit assets",
      "Premier stage, auditorium entrance, website and multi-channel campaign placement",
      "Executive keynote welcome or expert main-stage contribution",
      "Flagship premium exhibition booth space in a prime concourse position",
      "3 dedicated campaign announcements, full-page programme feature & 10 corporate passes",
      "Comprehensive post-summit brand delivery and impact report",
    ],
    subjectLine: "titlePartner",
    ctaLabel: "Discuss title partnership",
    featured: true,
  },
  {
    id: "strategic",
    name: "Strategic Partner",
    badge: "Track alignment",
    availability: "Up to 3 organisations",
    summary:
      "Align your brand with our AI, Cloud & DevOps or Cybersecurity summit tracks alongside prominent stage and exhibition presence.",
    highlights: [
      "Premium stage, venue and digital campaign recognition",
      "Expert speaker nomination & standard exhibition booth included",
      "2 dedicated announcements, full-page programme feature & 6 delegate passes",
    ],
    subjectLine: "partner",
    ctaLabel: "Enquire on Strategic tier",
  },
  {
    id: "industry",
    name: "Industry Partner",
    badge: "Corporate presence",
    availability: "Up to 4 organisations",
    summary:
      "High-credibility brand visibility, employer positioning and talent engagement across the summit.",
    highlights: [
      "Stage acknowledgement, website partner profile & official backlink",
      "Dedicated social announcement, half-page programme advert & video spot",
      "3 corporate delegate passes + optional exhibition stall upgrade",
    ],
    subjectLine: "partner",
    ctaLabel: "Enquire on Industry tier",
  },
  {
    id: "exhibitor",
    name: "Exhibitor",
    badge: "Exhibition concourse",
    availability: "Premium & Standard booths",
    summary:
      "Dedicated floor presence for live product demos, recruitment conversations, sampling and student brand discovery.",
    highlights: [
      "Premium (3m × 2m priority location) & Standard (2m × 2m) booth packages",
      "Website exhibitor listing, QR talent/product enquiries & exhibitor passes",
    ],
    subjectLine: "exhibitor",
    ctaLabel: "Enquire about exhibiting",
  },
  {
    id: "specialised",
    name: "Category Partner",
    badge: "Official designation",
    availability: "Tailored category rights",
    summary:
      "Partner as the summit’s Official Connectivity, Banking, Refreshment, Device, Wellbeing or Knowledge Partner.",
    highlights: [
      "Category-exclusive designation tailored in cash, in kind or hybrid format",
      "Integrated on-day delegate touchpoints and brand recognition",
    ],
    subjectLine: "partner",
    ctaLabel: "Propose a category partnership",
  },
];

export const SPECIALISED_CATEGORIES: SpecialisedCategory[] = [
  {
    title: "Official Refreshment Partner",
    scope: "Branded hydration, coffee or beverage experience across summit breaks.",
  },
  {
    title: "Official Connectivity Partner",
    scope: "High-speed summit connectivity and digital communications branding.",
  },
  {
    title: "Official Banking / FinTech Partner",
    scope: "Youth financial literacy, digital payments showcase and graduate talent visibility.",
  },
  {
    title: "Official Device / Hardware Partner",
    scope: "Stage displays, laptops, AV technology and hands-on student device zones.",
  },
  {
    title: "Official Insurance / Wellbeing Partner",
    scope: "Protection literacy, digital wellbeing and interactive delegate engagement.",
  },
  {
    title: "Official Media / Knowledge Partner",
    scope: "Editorial coverage, community outreach, learning resources and mentorship.",
  },
];

export const PARTNER_VALUE_PILLARS = [
  {
    index: "01",
    title: "Brand visibility",
    description:
      "High-trust exposure before, during and after the summit with Sri Lanka’s most ambitious student and graduate audience.",
  },
  {
    index: "02",
    title: "Talent & employer brand",
    description:
      "Connect early with 1500+ emerging engineers, undergraduates and A/L completers actively shaping their technology careers.",
  },
  {
    index: "03",
    title: "Thought leadership",
    description:
      "Showcase your engineering depth and industry perspective through keynotes, panels and technical conversations.",
  },
  {
    index: "04",
    title: "Educational impact",
    description:
      "Champion open, free-of-charge access to world-class technology knowledge for students across the island.",
  },
] as const;

export const INSTITUTIONAL_PARTNERS = [
  {
    role: "Organised & Hosted By",
    name: "SITC Campus",
    subtitle: "Science and Information Technology City Campus · Est. 2005",
    logo: "/brand/sitc-logo.webp",
    logoWhite: "/brand/sitc-logo-white.webp",
    logoWidth: 210,
    logoHeight: 64,
    url: "https://sitc.lk/",
    urlLabel: "sitc.lk",
    location: "Colombo 01 & Colombo 08",
    description:
      "Established in 2005, SITC Campus is a leading Sri Lankan higher-education institution dedicated to academic excellence, accessible tertiary qualifications and connecting students across the island with modern global disciplines.",
  },
  {
    role: "In Partnership With · Career & Industry Partner",
    name: "Codezela Career Accelerator",
    subtitle: "Outcomes-Driven Technology Career Accelerator",
    logo: "/brand/cca-logo.webp",
    logoWhite: "/brand/cca-logo-white.webp",
    logoWidth: 112,
    logoHeight: 157,
    url: "https://cca.it.com/",
    urlLabel: "cca.it.com",
    location: "Colombo, Sri Lanka",
    description:
      "Operating across specialised faculties in AI & Data Science, Software Development and Systems Engineering, Career Accelerator bridges higher education with hands-on industry mentorship and real-world engineering readiness.",
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "who-is-it-for",
    question: "Who is ASIA ACC Summit 2027 designed for?",
    answer:
      "The summit welcomes A/L-completed students, university undergraduates, fresh graduates and aspiring technology professionals across Sri Lanka, alongside industry practitioners, educators and corporate delegates.",
  },
  {
    id: "student-free",
    question: "Is student admission free?",
    answer:
      "Yes. Student admission is completely free of charge as part of SITC Campus’s mission to make high-calibre technology and career insight accessible to emerging talent.",
  },
  {
    id: "how-to-attend",
    question: "When and how do student tickets release?",
    answer:
      "Free student passes release soon through official SITC Campus and ASIA ACC Summit channels. University societies, schools and student groups can also email info@sitc.lk for group updates.",
  },
  {
    id: "who-organises",
    question: "Who is organising the summit?",
    answer:
      "ASIA ACC Summit 2027 is organised by SITC Campus (Science and Information Technology City Campus) in partnership with Codezela Career Accelerator.",
  },
  {
    id: "can-i-speak",
    question: "How can industry leaders apply to speak?",
    answer:
      "Senior engineers, cloud architects, security specialists and technology leaders can submit a speaker proposal directly through the Get Involved button or by emailing info@sitc.lk.",
  },
  {
    id: "corporate-partner",
    question: "How can my company sponsor or exhibit at the summit?",
    answer:
      "Organizations across technology, telecoms, banking, finance, electronics, FMCG, retail and education can partner as Title Partner, Strategic Partner, Industry Partner, Category Partner or Exhibitor. Request the Partnership Prospectus via info@sitc.lk.",
  },
  {
    id: "where-held",
    question: "Where is the summit taking place?",
    answer:
      "The summit takes place on Saturday, 23 January 2027 at the Main Auditorium, UCFM Tower, Faculty of Medicine, University of Colombo, No. 952 Maradana Road, Colombo 08.",
  },
  {
    id: "accessibility",
    question: "Is venue accessibility support available?",
    answer:
      "Yes. Guests with mobility, seating or sensory access requirements are invited to email info@sitc.lk ahead of event day so our team can coordinate smooth arrival and auditorium seating.",
  },
];

export const EVENT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: SUMMIT_CONFIG.event.displayName,
  alternateName: SUMMIT_CONFIG.event.fullName,
  description:
    "Sri Lanka’s first summit uniting Artificial Intelligence, Cloud & DevOps and Cybersecurity in Colombo, organised by SITC Campus in partnership with Codezela Career Accelerator.",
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
    "@type": "EducationalOrganization",
    name: "SITC Campus",
    url: "https://sitc.lk/",
    email: "info@sitc.lk",
  },
  url: SUMMIT_CONFIG.event.domain,
};
