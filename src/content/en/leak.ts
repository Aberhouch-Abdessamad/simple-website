import type { LeakContent } from '../types'

export const leak: LeakContent = {
  seo: {
    title: 'Water Leak Detection — Consumption Monitoring & Remote Shut-off | SAFECORE',
    description:
      'Detect water leaks earlier with remote consumption monitoring: compatible with pulse-output meters, real-time alerts, periodic data reporting and remote opening or closing of the supply.',
  },
  hero: {
    eyebrow: 'Solution 03 — Intelligent leak detection',
    title: 'Every drop matters.',
    titleLines: ['EVERY DROP', 'MATTERS.'],
    text: 'Most leaks are silent. They run behind walls, under slabs and along buried pipes until a bill, a stain or a failure reveals them. SAFECORE’s approach is to watch consumption continuously and to act as soon as it stops making sense.',
    labels: ['Pulse-output meter', 'Communicating module', 'Remote valve'],
  },
  problem: {
    eyebrow: '01 — The problem',
    title: 'Leaks you cannot see still cost you.',
    items: [
      { title: 'Hidden leaks', text: 'Leaks in buried pipes, technical ducts or irrigation networks can run for weeks without visible signs.' },
      { title: 'Infrastructure damage', text: 'Water escaping continuously damages structures, insulation, electrical equipment and foundations.' },
      { title: 'Water waste', text: 'Every undetected leak means treated water paid for and lost, at a time when resources are under pressure.' },
      { title: 'Unexpected maintenance', text: 'When a leak is found late, repairs are urgent, more extensive and harder to plan.' },
      { title: 'Locating the source', text: 'On large sites with many users and branches, knowing that water is lost is not the same as knowing where.' },
    ],
  },
  solution: {
    eyebrow: '02 — The solution',
    title: 'Consumption data as an early-warning signal.',
    paragraphs: [
      'The SAFECORE leak detection concept relies on a communicating module connected to the water meter. It collects consumption data, transmits it automatically at regular intervals and raises alerts in real time when an anomaly is detected.',
      'Monitoring can cover an entire network or an individual user. Where a motorised valve is installed, the supply can be opened or closed remotely to contain a leak while a team is dispatched.',
    ],
    highlights: [
      { title: 'Works with existing meters', text: 'Compatible with any water meter equipped with a pulse-output device.', status: 'confirm' },
      { title: 'Remote configuration', text: 'Settings can be adjusted remotely, with support provided.', status: 'confirm' },
      { title: 'Act, not only observe', text: 'Remote opening and closing of the supply.', status: 'confirm' },
    ],
  },
  how: {
    eyebrow: '03 — How it works',
    title: 'From metering pulse to field response.',
    steps: [
      { title: 'Monitoring', text: 'The module counts pulses from the water meter and builds a consumption record for the network or the user.' },
      { title: 'Detection', text: 'Consumption that deviates from the expected profile — for example continuous flow during periods without activity — is identified as a probable leak.' },
      { title: 'Data processing', text: 'Consumption data is transmitted automatically at regular intervals for analysis and history.' },
      { title: 'Alert generation', text: 'When an anomaly is detected, an alert is sent in real time to the people in charge.' },
      { title: 'Inspection & response', text: 'The supply can be closed remotely if needed and a team inspects the site to locate and repair the leak.' },
    ],
    note: 'Process adapted to the solution concept. Detection thresholds, analysis rules and alert channels are confirmed in SAFECORE’s product documentation.',
  },
  architecture: {
    eyebrow: '04 — System architecture',
    title: 'A complete monitoring set-up.',
    text: 'Explore the main elements of a monitored supply. Use the controls to simulate a leak and a remote shut-off.',
    hotspots: [
      { id: 'pipe', title: 'Supply pipe', text: 'The monitored water supply — of a building, a site or an individual user.' },
      { id: 'meter', title: 'Water meter', text: 'Measures the volume consumed. The solution works with meters equipped with a pulse output.' },
      { id: 'pulse', title: 'Pulse output', text: 'Emits a pulse for a defined volume of water, which allows consumption to be counted remotely.', status: 'confirm' },
      { id: 'module', title: 'Communicating module', text: 'Collects consumption data, sends it at regular intervals and raises real-time alerts.', status: 'confirm' },
      { id: 'valve', title: 'Motorised valve', text: 'Allows the supply to be opened or closed remotely to contain a leak.', status: 'confirm' },
      { id: 'leak', title: 'Leak point', text: 'An illustrative leak downstream of the meter: it appears as consumption that does not stop.' },
    ],
  },
  detection: {
    eyebrow: '05 — Detection technology',
    title: 'Methods for detecting leaks.',
    text: 'Several families of methods exist. The table distinguishes the approach used by SAFECORE’s solution concept from general industry methods described for context.',
    methods: [
      {
        title: 'Consumption-profile analysis',
        text: 'Analysis of metered consumption over time: continuous minimum night flow, abnormal volumes or unusual patterns reveal probable leaks downstream of the meter.',
        kind: 'product',
        status: 'confirm',
      },
      {
        title: 'Acoustic detection',
        text: 'Sensors listen to the noise generated by water escaping under pressure. Correlation between two sensors can help locate the leak on a pipe.',
        kind: 'general',
      },
      {
        title: 'Pressure monitoring',
        text: 'Pressure transients and drops across a network can indicate bursts or major leaks.',
        kind: 'general',
      },
      {
        title: 'Moisture sensing',
        text: 'Point sensors or sensing cables detect the presence of water on floors, in ducts or under equipment.',
        kind: 'general',
      },
    ],
  },
  features: {
    eyebrow: '06 — Features',
    title: 'What the solution delivers.',
    items: [
      { title: 'Remote consumption monitoring', text: 'Follow the consumption of a network or an individual user remotely.', status: 'confirm' },
      { title: 'Real-time alerts', text: 'Alerts are sent as soon as an anomaly is detected.', status: 'confirm' },
      { title: 'Automatic data reporting', text: 'Consumption data is transmitted automatically at regular intervals.', status: 'confirm' },
      { title: 'Remote opening and closing', text: 'Control of the water supply from a distance.', status: 'confirm' },
      { title: 'Remote configuration', text: 'Parameters can be configured remotely, with support provided.', status: 'confirm' },
      { title: 'Meter compatibility', text: 'Compatible with any meter equipped with a pulse-output device.', status: 'confirm' },
    ],
  },
  applications: {
    eyebrow: '07 — Applications',
    title: 'Sites that benefit from monitoring.',
    items: [
      { title: 'Water infrastructure', text: 'Sectorised monitoring of supplies and sub-networks to reduce water loss.', kind: 'general' },
      { title: 'Industrial facilities', text: 'Process and utility water networks where leaks affect production and safety.', kind: 'general' },
      { title: 'Commercial buildings', text: 'Office buildings and business parks with multiple occupants and technical areas.', kind: 'general' },
      { title: 'Water distribution systems', text: 'Residential sites, public buildings, schools and administrations with individual supplies.', kind: 'general' },
      { title: 'Technical installations', text: 'Irrigation networks and public gardens where leaks can go unnoticed for long periods.', kind: 'general' },
    ],
  },
  integration: {
    eyebrow: '08 — Installation & integration',
    title: 'Deployment considerations.',
    items: [
      { title: 'Meter survey', text: 'Check that each meter is equipped — or can be equipped — with a pulse-output device and note its pulse weight.' },
      { title: 'Radio coverage', text: 'Assess transmission conditions at the meter location: meter pits, basements and technical rooms can attenuate signals.' },
      { title: 'Valve integration', text: 'Remote shut-off requires a motorised valve suitable for the pipe diameter and pressure, installed by qualified staff.' },
      { title: 'Alert workflow', text: 'Define who receives alerts, at what times, and who is authorised to close the supply remotely.' },
      { title: 'Data use', text: 'Plan how consumption data will be used: leak alerts, reporting, or integration into existing supervision tools.', status: 'confirm' },
    ],
  },
  specs: {
    eyebrow: '09 — Technical specifications',
    title: 'Specification table.',
    rows: [
      { label: 'Function', value: 'Consumption monitoring and leak detection', status: 'confirm' },
      { label: 'Meter interface', value: 'Pulse output', status: 'confirm' },
      { label: 'Data transmission', value: 'Automatic, at regular intervals', note: 'Interval to be confirmed', status: 'confirm' },
      { label: 'Alerts', value: 'Real time', note: 'Channels to be confirmed', status: 'confirm' },
      { label: 'Remote control', value: 'Opening and closing of the supply (with motorised valve)', status: 'confirm' },
      { label: 'Communication protocol' },
      { label: 'Power supply & battery life' },
      { label: 'Detection thresholds' },
      { label: 'Ingress protection (IP rating)' },
      { label: 'Operating temperature' },
      { label: 'Dimensions' },
    ],
  },
  faq: {
    eyebrow: '10 — FAQ',
    title: 'Leak detection — questions',
    items: [
      {
        q: 'Do I need to replace my water meters?',
        a: 'Not if they have a pulse output or can be fitted with one. The solution is designed to work with any meter equipped with a pulse-output device.',
      },
      {
        q: 'How is a leak detected?',
        a: 'The module analyses consumption measured by the meter. Consumption that does not match normal use — for example flow that never stops — is reported as a probable leak.',
      },
      {
        q: 'Can the system locate the exact position of a leak?',
        a: 'Consumption monitoring indicates that water is being lost downstream of a meter. Pinpointing the exact location then requires an on-site inspection, possibly with dedicated equipment.',
      },
      {
        q: 'Can I close the water supply remotely?',
        a: 'Yes, when the installation includes a motorised valve. Remote opening and closing are part of the solution concept.',
      },
      {
        q: 'How often is data transmitted?',
        a: 'Consumption data is sent automatically at regular intervals and alerts are sent in real time. Exact intervals are confirmed in the product documentation.',
      },
      {
        q: 'Who can use this solution?',
        a: 'Individual housing, residential sites, office buildings, business parks, public buildings, schools, irrigation networks, public gardens and industrial sites.',
      },
    ],
  },
  related: { eyebrow: '11 — Related solutions', title: 'Continue exploring.' },
  quote: {
    eyebrow: '12 — Request a quote',
    title: 'Start monitoring your supplies.',
    text: 'Describe your site and your meters. We will review how monitoring and remote shut-off can be deployed.',
    aside: [
      'Type of site and number of supplies to monitor',
      'Meter models and pulse output availability',
      'Need for remote shut-off',
      'Who should receive alerts',
    ],
  },
}
