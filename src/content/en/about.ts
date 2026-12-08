import type { AboutContent } from '../types'

export const about: AboutContent = {
  seo: {
    title: 'About SAFECORE — Industrial Engineering & Intelligent Protection',
    description:
      'SAFECORE’s activities, mission, vision and engineering approach across fire hydrant protection, microwave components and leak detection.',
  },
  hero: {
    eyebrow: 'About us',
    title: 'Engineering protection. Powering innovation.',
    titleLines: ['ENGINEERING PROTECTION.', 'POWERING INNOVATION.'],
    text: 'SAFECORE is an industrial engineering company focused on the protection and performance of critical infrastructure.',
  },
  overview: {
    eyebrow: 'Company overview',
    title: 'What we do.',
    paragraphs: [
      'SAFECORE works at the intersection of mechanics, hydraulics, electronics and radio-frequency engineering. Its activity is organised around three areas: protection of fire hydrants, precision microwave components and intelligent leak detection.',
      'These areas share a common thread: in each case, the equipment concerned is part of a larger system that must remain available — a water network, a fire protection system, a radar or telecommunications line.',
    ],
  },
  mission: {
    title: 'Mission',
    text: 'To help operators protect critical infrastructure and preserve essential resources through reliable, well-engineered industrial solutions.',
  },
  vision: {
    title: 'Vision',
    text: 'Infrastructure that reports its own condition, protects itself against misuse and lets operators act remotely — built on components engineered with precision.',
  },
  expertise: {
    eyebrow: 'Expertise',
    title: 'Three areas of specialisation.',
    items: {
      fire: 'Protection of hydrant water supplies against unauthorised use, with detection, alerting and remote closure.',
      microwave: 'Interface components for waveguide transmission lines, where mechanical precision determines RF performance.',
      leak: 'Monitoring of water consumption from pulse-output meters to detect leaks and act remotely on the supply.',
    },
  },
  philosophy: {
    eyebrow: 'Engineering philosophy',
    title: 'Precision, reliability, technical excellence.',
    items: [
      { title: 'Precision', text: 'Dimensions, tolerances and interfaces are specified explicitly and verified.' },
      { title: 'Reliability', text: 'Field equipment is designed for long unattended operation and simple maintenance.' },
      { title: 'Technical excellence', text: 'Solutions are designed by people who understand both the physics and the operating context.' },
    ],
  },
  quality: {
    eyebrow: 'Quality approach',
    title: 'Quality is designed in, then verified.',
    items: [
      { title: 'Defined requirements', text: 'Every product starts with a documented specification agreed with the customer.' },
      { title: 'Validation', text: 'Functions and critical dimensions are checked before delivery.' },
      { title: 'Technical standards', text: 'Applicable standards are identified for each product and application.', status: 'confirm' },
      { title: 'Continuous improvement', text: 'Field feedback is used to improve designs and processes.' },
    ],
  },
  innovation: {
    eyebrow: 'Innovation',
    title: 'Improving industrial technologies, step by step.',
    items: [
      { title: 'Start from field problems', text: 'Innovation is driven by concrete situations encountered by operators.' },
      { title: 'Connect what matters', text: 'Connectivity is added where remote information and control bring real value.' },
      { title: 'Prototype and validate', text: 'New concepts are tested before being offered as products.' },
    ],
  },
  facts: {
    eyebrow: 'Company information',
    title: 'Key facts.',
    text: 'The items below are placeholders to be completed with verified company information.',
    items: [
      { label: 'Year founded' },
      { label: 'Headquarters & production site' },
      { label: 'Team' },
      { label: 'Certifications' },
      { label: 'References & partners' },
      { label: 'Legal information' },
    ],
  },
  cta: {
    eyebrow: 'Contact',
    title: 'LET’S TALK ENGINEERING.',
    text: 'Whether you operate a network, a site or RF equipment, our team is ready to discuss your project.',
    button: 'Contact Our Team',
  },
}
