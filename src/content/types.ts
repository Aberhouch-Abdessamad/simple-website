/**
 * Content model for the SAFECORE website.
 *
 * All copy lives in /src/content/{en,fr} and must satisfy these interfaces, so
 * both languages always have the same structure. The shape mirrors the
 * resources a future Laravel CMS/API would serve (products, specifications,
 * industries, FAQs, translations).
 *
 * `status: 'confirm'` marks product-specific statements that SAFECORE must
 * validate against its own documentation before publication. The UI renders
 * a visible "to be validated" marker for them.
 */

export type Lang = 'en' | 'fr'
export type SolutionKey = 'fire' | 'microwave' | 'leak'
export type IndustryKey = 'water' | 'fireSafety' | 'industrial' | 'telecom' | 'engineering'
export type ValidationStatus = 'confirm'

export interface Seo {
  title: string
  description: string
}

export interface Block {
  title: string
  text: string
  status?: ValidationStatus
}

export interface Faq {
  q: string
  a: string
}

export interface SpecRow {
  label: string
  /** Leave undefined when the value is not confirmed by official documentation. */
  value?: string
  note?: string
  status?: ValidationStatus
}

export interface Hotspot {
  id: string
  title: string
  text: string
  status?: ValidationStatus
}

export interface SectionIntro {
  eyebrow: string
  title: string
  text?: string
}

export interface FaqSection {
  eyebrow: string
  title: string
  items: Faq[]
}

/* ---------------------------------------------------------------- common */

export interface FormContent {
  fields: {
    fullName: string
    company: string
    email: string
    phone: string
    country: string
    solution: string
    projectType: string
    description: string
    consent: string
  }
  placeholders: {
    fullName: string
    company: string
    email: string
    phone: string
    country: string
    description: string
    technicalDescription: string
  }
  optional: string
  select: string
  solutionOptions: Record<SolutionKey | 'other', string>
  projectTypes: { value: string; label: string }[]
  validation: {
    required: string
    email: string
    phone: string
    minDescription: string
    consent: string
    fixErrors: string
  }
  submit: string
  submitting: string
  successTitle: string
  successText: string
  sendAnother: string
  errorTitle: string
  errorText: string
  notConfigured: string
  networkError: string
  retry: string
  privacyNote: string
}

export interface CommonContent {
  brand: {
    name: string
    statement: string
    descriptor: string
    shortDescription: string
  }
  nav: {
    home: string
    solutions: string
    solutionsOverview: string
    solutionsOverviewText: string
    industries: string
    about: string
    contact: string
    menu: string
    close: string
    language: string
    skipToContent: string
    mainNavigation: string
  }
  solutions: Record<SolutionKey, { name: string; short: string }>
  industries: Record<IndustryKey, string>
  actions: {
    exploreSolution: string
    contactTeam: string
    requestQuote: string
    learnMore: string
    viewAllSolutions: string
    viewIndustries: string
    backToTop: string
    relatedSolution: string
  }
  status: {
    confirm: string
    confirmShort: string
    confirmLegend: string
    placeholder: string
    illustrative: string
    generalGuidance: string
    manufacturerSpecific: string
    generalApplication: string
    confirmedDeployment: string
    generalMethod: string
    productMethod: string
  }
  lab: {
    instructions: string
    touchInstructions: string
    zoomIn: string
    zoomOut: string
    reset: string
    explode: string
    assemble: string
    views: { label: string; front: string; side: string; top: string; iso: string }
    components: string
    selectPrompt: string
    webglFallback: string
    loading: string
    simulateLeak: string
    stopLeak: string
    closeValve: string
    openValve: string
    hotspotLabel: string
  }
  specs: {
    parameter: string
    value: string
    pending: string
    caption: string
  }
  scroll: string
  faq: string
  footer: {
    navigation: string
    solutions: string
    industries: string
    contact: string
    social: string
    rights: string
    validationNote: string
  }
  contactInfo: {
    address: string
    email: string
    phone: string
    hours: string
    social: string
    placeholder: string
  }
  form: FormContent
  notFound: Seo & { heading: string; text: string; cta: string }
  steps: string
}

/* ---------------------------------------------------------------- shared page parts */

export interface ProcessSection extends SectionIntro {
  steps: Block[]
  note?: string
}

export interface FeatureSection extends SectionIntro {
  items: Block[]
}

export interface SpecSection extends SectionIntro {
  rows: SpecRow[]
}

export interface ApplicationsSection extends SectionIntro {
  items: (Block & { kind?: 'general' | 'confirmed' })[]
}

export interface CtaSection {
  eyebrow: string
  title: string
  text: string
  button: string
}

export interface InquirySection extends SectionIntro {
  aside: string[]
}

/* ---------------------------------------------------------------- pages */

export interface HomeContent {
  seo: Seo
  hero: {
    eyebrow: string
    titleLines: string[]
    description: string
    primary: string
    secondary: string
    labels: string[]
    coordinates: string[]
  }
  intro: SectionIntro & {
    titleLines: string[]
    lead: string
    columns: Block[]
  }
  solutions: SectionIntro & {
    items: Record<SolutionKey, { headline: string; description: string; labels: string[] }>
  }
  lab: SectionIntro
  industries: SectionIntro
  philosophy: SectionIntro & { titleLines: string[]; pillars: Block[] }
  why: SectionIntro & { items: Block[] }
  faq: FaqSection
  cta: CtaSection
}

export interface SolutionsContent {
  seo: Seo
  hero: SectionIntro & { titleLines: string[] }
  overview: SectionIntro
  items: Record<SolutionKey, { summary: string; points: string[]; audience: string }>
  synergy: SectionIntro & { items: Block[] }
  approach: ProcessSection
  faq: FaqSection
  cta: CtaSection
}

export interface FireContent {
  seo: Seo
  hero: SectionIntro & { titleLines: string[]; labels: string[] }
  challenge: SectionIntro & { items: Block[] }
  solution: SectionIntro & { paragraphs: string[]; purpose: Block; intendedUse: Block; benefits: Block[] }
  architecture: SectionIntro & { hotspots: Hotspot[] }
  how: ProcessSection
  features: FeatureSection
  applications: ApplicationsSection
  installation: SectionIntro & { general: Block[]; manufacturer: Block[] }
  specs: SpecSection
  faq: FaqSection
  related: SectionIntro
  quote: InquirySection
}

export interface MicrowaveContent {
  seo: Seo
  hero: SectionIntro & { titleLines: string[]; labels: string[] }
  introduction: SectionIntro & { items: Block[] }
  categories: SectionIntro & { items: Block[] }
  lab: SectionIntro & { hotspots: Hotspot[] }
  principles: SectionIntro & { items: Block[]; diagram: { crossSection: string; field: string; broadWall: string; narrowWall: string; propagation: string; cutoff: string } }
  materials: SectionIntro & { items: Block[]; disclaimer: string }
  specs: SpecSection
  applications: ApplicationsSection
  quality: SectionIntro & { items: Block[] }
  faq: FaqSection
  related: SectionIntro
  inquiry: InquirySection
}

export interface LeakContent {
  seo: Seo
  hero: SectionIntro & { titleLines: string[]; labels: string[] }
  problem: SectionIntro & { items: Block[] }
  solution: SectionIntro & { paragraphs: string[]; highlights: Block[] }
  how: ProcessSection
  architecture: SectionIntro & { hotspots: Hotspot[] }
  detection: SectionIntro & { methods: (Block & { kind: 'general' | 'product' })[] }
  features: FeatureSection
  applications: ApplicationsSection
  integration: SectionIntro & { items: Block[] }
  specs: SpecSection
  faq: FaqSection
  related: SectionIntro
  quote: InquirySection
}

export interface IndustryEntry {
  title: string
  tagline: string
  summary: string
  intro: string
  challenges: string[]
  technologies: string[]
  applications: string[]
  solutions: SolutionKey[]
}

export interface IndustriesContent {
  seo: Seo
  hero: SectionIntro & { titleLines: string[] }
  labels: { challenges: string; technologies: string; applications: string; related: string }
  items: Record<IndustryKey, IndustryEntry>
  cta: CtaSection
}

export interface AboutContent {
  seo: Seo
  hero: SectionIntro & { titleLines: string[] }
  overview: SectionIntro & { paragraphs: string[] }
  mission: Block
  vision: Block
  expertise: SectionIntro & { items: Record<SolutionKey, string> }
  philosophy: SectionIntro & { items: Block[] }
  quality: SectionIntro & { items: Block[] }
  innovation: SectionIntro & { items: Block[] }
  facts: SectionIntro & { items: { label: string }[] }
  cta: CtaSection
}

export interface ContactContent {
  seo: Seo
  hero: SectionIntro & { titleLines: string[] }
  info: SectionIntro
  form: SectionIntro
  next: SectionIntro & { steps: Block[] }
}

export interface SiteContent {
  common: CommonContent
  home: HomeContent
  solutions: SolutionsContent
  fire: FireContent
  microwave: MicrowaveContent
  leak: LeakContent
  industries: IndustriesContent
  about: AboutContent
  contact: ContactContent
}
