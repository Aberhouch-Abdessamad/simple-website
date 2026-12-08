import type { IndustriesContent } from '../types'

export const industries: IndustriesContent = {
  seo: {
    title: 'Industries — Water, Fire Safety, Industrial, Telecom, Manufacturing | SAFECORE',
    description:
      'How SAFECORE solutions address the challenges of water infrastructure, fire safety, industrial facilities, telecommunications and engineering & manufacturing.',
  },
  hero: {
    eyebrow: 'Industries',
    title: 'Engineered for demanding environments.',
    titleLines: ['ENGINEERED FOR', 'DEMANDING', 'ENVIRONMENTS.'],
    text: 'Five sectors, five sets of constraints. Here is how our three solutions answer the challenges of each one.',
  },
  labels: {
    challenges: 'Main challenges',
    technologies: 'Relevant technologies',
    applications: 'Potential applications',
    related: 'Related solutions',
  },
  items: {
    water: {
      title: 'Water Infrastructure',
      tagline: 'Every cubic metre accounted for.',
      summary: 'Monitoring supplies and protecting network assets to reduce losses and keep water where it belongs.',
      intro:
        'Water networks combine buried mains, thousands of connections and public assets such as hydrants. Losses — whether from leaks or unauthorised draw-off — reduce available resources and increase operating costs.',
      challenges: [
        'Non-revenue water from leaks and unauthorised use',
        'Large, buried and ageing networks that are difficult to inspect',
        'Pressure drops affecting service quality',
        'Limited real-time visibility at the level of individual supplies',
      ],
      technologies: ['Consumption monitoring from pulse-output meters', 'Remote opening and closing of supplies', 'Connected protection of hydrant supplies'],
      applications: ['Monitoring of sector or user supplies', 'Protection of exposed hydrants', 'Leak alerts for public buildings and parks'],
      solutions: ['leak', 'fire'],
    },
    fireSafety: {
      title: 'Fire Safety',
      tagline: 'Water available when it matters.',
      summary: 'Keeping hydrants operational and pressurised by preventing unauthorised openings.',
      intro:
        'Fire hydrants are the interface between the water network and fire and rescue services. Their availability and the pressure they deliver are critical when a fire breaks out.',
      challenges: [
        'Unauthorised opening during heat waves',
        'Damage to hydrant bodies and outlets',
        'Reduced network pressure during incidents',
        'Coordination between network operators and fire services',
      ],
      technologies: ['Below-ground connected valve', 'Opening detection and alerting', 'Remote closure after verification'],
      applications: ['Municipal hydrants in high-risk areas', 'Private hydrants on industrial sites', 'Fire protection of sensitive districts'],
      solutions: ['fire'],
    },
    industrial: {
      title: 'Industrial Facilities',
      tagline: 'Utilities under control.',
      summary: 'Monitoring water use and protecting fire water supplies on sites where downtime is costly.',
      intro:
        'Industrial sites rely on process water, utility networks and fire protection. A leak or an unavailable hydrant can stop production or compromise safety.',
      challenges: [
        'Leaks in utility and process networks',
        'Water damage to equipment and electrical installations',
        'Preserving fire water availability on large sites',
        'Monitoring many supplies across a site',
      ],
      technologies: ['Consumption monitoring and alerts', 'Remote shut-off of supplies', 'Hydrant supply protection'],
      applications: ['Sub-metering of buildings and workshops', 'Leak alerts outside working hours', 'Protection of on-site hydrants'],
      solutions: ['leak', 'fire'],
    },
    telecom: {
      title: 'Telecommunications',
      tagline: 'Clean signal paths.',
      summary: 'Waveguide interface components for transmission lines where reflections and losses must be minimised.',
      intro:
        'Microwave links, ground stations and transmitter sites use waveguides to carry energy between equipment and antennas. Every junction along the line affects signal quality.',
      challenges: [
        'Reflections and losses at flange junctions',
        'RF leakage at poorly matched interfaces',
        'Frequent assembly and disassembly during maintenance',
        'Environmental exposure of outdoor lines',
      ],
      technologies: ['Joint shims for flat flanges', 'Metallo-elastic joints for grooved flanges', 'Waveguide sections, transitions and loads'],
      applications: ['Waveguide feeds of microwave links', 'Transmitter and ground-station installations', 'Test and measurement lines'],
      solutions: ['microwave'],
    },
    engineering: {
      title: 'Engineering & Manufacturing',
      tagline: 'Precision you can reproduce.',
      summary: 'Components made to drawing, with documented materials and controlled dimensions.',
      intro:
        'Equipment manufacturers and integrators need components that match their drawings precisely and can be reproduced identically across production runs.',
      challenges: [
        'Tight dimensional tolerances',
        'Material and surface treatment requirements',
        'Traceability across production runs',
        'Integration into larger assemblies',
      ],
      technologies: ['Precision microwave interface components', 'Copper-alloy and aluminium frames', 'Customer-specific surface treatments'],
      applications: ['Radar and RF equipment manufacturing', 'Industrial microwave systems', 'Laboratory and test equipment'],
      solutions: ['microwave'],
    },
  },
  cta: {
    eyebrow: 'Your sector',
    title: 'TELL US ABOUT YOUR ENVIRONMENT.',
    text: 'Every site has its own constraints. Let’s discuss yours.',
    button: 'Contact Our Team',
  },
}
