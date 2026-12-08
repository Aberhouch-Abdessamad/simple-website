import type { SolutionsContent } from '../types'

export const solutions: SolutionsContent = {
  seo: {
    title: 'Solutions — Fire Hydrant Protection, Microwave Components, Leak Detection | SAFECORE',
    description:
      'Overview of SAFECORE solutions: connected protection for fire hydrants, precision microwave and waveguide components, and water leak detection through consumption monitoring.',
  },
  hero: {
    eyebrow: 'Solutions',
    title: 'Three disciplines. One mission.',
    titleLines: ['THREE DISCIPLINES.', 'ONE MISSION.'],
    text: 'Hydraulics, radio frequency and monitoring electronics: three fields of engineering, each applied to an asset that must stay available.',
  },
  overview: {
    eyebrow: 'Portfolio',
    title: 'Choose the solution that matches your infrastructure.',
    text: 'Each solution has its own detailed page with operating principle, interactive 3D model, applications and specification table.',
  },
  items: {
    fire: {
      summary:
        'A protection concept for fire hydrants that detects unauthorised opening and allows the water supply to be closed remotely, while keeping the hydrant available for emergency services.',
      points: ['Opening detection and alerting', 'Remote closure of the supply', 'Concealed, below-ground installation'],
      audience: 'Local authorities, water network operators, fire protection managers.',
    },
    microwave: {
      summary:
        'Precision parts for microwave transmission lines: waveguide sections and the interface components — joint shims, metallo-elastic joints, transitions and loads — that make flange connections reliable.',
      points: ['Waveguide interface components', 'Copper-alloy and aluminium frames', 'Made to customer requirements'],
      audience: 'Radar, telecommunications and RF equipment manufacturers and integrators.',
    },
    leak: {
      summary:
        'A monitoring device that collects consumption data from pulse-output water meters, reports it remotely and raises alerts when consumption indicates a probable leak.',
      points: ['Remote consumption monitoring', 'Real-time alerts', 'Remote opening and closing of the supply'],
      audience: 'Building managers, campuses, public facilities, irrigation and industrial sites.',
    },
  },
  synergy: {
    eyebrow: 'A coherent approach',
    title: 'What our solutions have in common.',
    items: [
      {
        title: 'Assets that must not fail',
        text: 'A hydrant during a fire, a radar transmission line, a building water supply: in each case, failure has consequences well beyond the component itself.',
      },
      {
        title: 'Interfaces are critical',
        text: 'Whether it is a valve on a buried main or a flange face on a waveguide, performance is decided where two parts meet.',
      },
      {
        title: 'Information enables action',
        text: 'Connected solutions are designed to tell the operator what is happening, where, and what can be done remotely.',
      },
    ],
  },
  approach: {
    eyebrow: 'How we work',
    title: 'From requirement to specification.',
    steps: [
      {
        title: 'Requirement analysis',
        text: 'We start with your site, your network or your equipment: constraints, environment, interfaces and objectives.',
      },
      {
        title: 'Technical consultation',
        text: 'A technical contact reviews the application with you and identifies the relevant solution and the information still needed.',
      },
      {
        title: 'Solution specification',
        text: 'The configuration is defined: components, quantities, interfaces, installation and integration requirements.',
      },
      {
        title: 'Quotation & documentation',
        text: 'You receive a quotation and the technical documents applicable to the proposed configuration.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions about our solutions',
    items: [
      {
        q: 'Can solutions be combined on a single site?',
        a: 'Yes. A water operator may, for example, protect hydrants and monitor consumption on the same network. Each solution remains independent and is specified for its own use.',
      },
      {
        q: 'Are products adapted to specific requirements?',
        a: 'Microwave components are typically produced to customer requirements (dimensions, flange type, surface treatment). For connected solutions, configuration options are reviewed during the technical consultation.',
      },
      {
        q: 'Why are some specifications marked “requires technical confirmation”?',
        a: 'We only publish values supported by official documentation. Where a value depends on the configuration or has not yet been documented, it is confirmed on request.',
      },
    ],
  },
  cta: {
    eyebrow: 'Get in touch',
    title: 'NOT SURE WHICH SOLUTION FITS?',
    text: 'Describe your infrastructure and your objectives — we will point you to the right approach.',
    button: 'Contact Our Team',
  },
}
