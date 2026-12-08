import type { FireContent } from '../types'

export const fire: FireContent = {
  seo: {
    title: 'Fire Hydrant Protection — Connected Valve & Remote Closure | SAFECORE',
    description:
      'Protect fire hydrants against unauthorised opening and water theft: concealed connected valve, opening detection, alerting and remote closure for water network operators.',
  },
  hero: {
    eyebrow: 'Solution 01 — Fire hydrant protection',
    title: 'Protecting the infrastructure that protects us.',
    titleLines: ['PROTECTING THE', 'INFRASTRUCTURE', 'THAT PROTECTS US.'],
    text: 'Fire hydrants are designed to deliver water instantly to fire crews. That same accessibility exposes them to unauthorised opening, water theft and damage. SAFECORE’s protection concept secures the supply without hiding the hydrant from those who need it.',
    labels: ['Below-ground valve chamber', 'Opening detection', 'Remote closure'],
  },
  challenge: {
    eyebrow: '01 — The challenge',
    title: 'An open hydrant is more than wasted water.',
    text: 'Unauthorised opening of hydrants — sometimes called “street pooling” during heat waves — empties drinking water reserves, lowers network pressure and puts people at risk.',
    items: [
      {
        title: 'Unauthorised access',
        text: 'Hydrants are opened with standard or improvised tools to obtain water, often during hot weather, without any authorisation from the network operator.',
      },
      {
        title: 'Physical damage',
        text: 'Forced operation, vehicle impacts and vandalism damage the hydrant body, outlets and operating mechanism, leaving it unreliable when it is needed.',
      },
      {
        title: 'Loss of available water',
        text: 'Large volumes of treated water are lost and network pressure can drop, reducing the flow available to firefighters if a real fire breaks out.',
      },
      {
        title: 'Safety risks',
        text: 'High-pressure jets can injure people, flood roadways and electrical equipment and require police or fire services to intervene.',
      },
      {
        title: 'Monitoring difficulties',
        text: 'A municipality may operate thousands of hydrants. Without remote information, an opening is only known when someone reports it.',
      },
    ],
  },
  solution: {
    eyebrow: '02 — Our solution',
    title: 'Secure the supply, not just the hydrant.',
    paragraphs: [
      'Instead of locking the visible hydrant, the protection acts on the water supply itself. A connected valve is installed on the hydrant’s supply pipe inside a secured below-ground chamber, so nothing changes in the appearance of the street furniture.',
      'When the hydrant is opened, the system detects it and reports the event to a central supervision software. After checking with the fire and rescue services or the network maintenance teams, an operator can close the valve remotely — stopping an unauthorised use without sending a crew on site.',
    ],
    purpose: {
      title: 'Purpose',
      text: 'Prevent unauthorised use of hydrants and the water loss it causes, while keeping the hydrant available for legitimate fire-fighting use.',
    },
    intendedUse: {
      title: 'Intended use',
      text: 'Hydrants identified by the operator as exposed — high-risk locations, recurring incidents, sensitive sectors of the network — rather than blanket deployment.',
    },
    benefits: [
      { title: 'Less water lost', text: 'Unauthorised openings are detected and can be stopped quickly.' },
      { title: 'Fewer site interventions', text: 'Closure is performed remotely after verification.' },
      { title: 'Availability for emergencies', text: 'The decision to close remains with operators who coordinate with fire services.' },
      { title: 'Network visibility', text: 'Events from protected hydrants are centralised in one supervision tool.', status: 'confirm' },
    ],
  },
  architecture: {
    eyebrow: '03 — Product architecture',
    title: 'Exploded view of the protection system.',
    text: 'The model shows the functional elements of the protection concept. Component-level details are confirmed against SAFECORE’s product documentation.',
    hotspots: [
      {
        id: 'hydrant',
        title: 'Fire hydrant',
        text: 'The existing hydrant remains in place and unchanged in appearance. The protection does not rely on a visible lock on the outlets.',
      },
      {
        id: 'lid',
        title: 'Chamber cover',
        text: 'Access cover of the below-ground chamber, flush with the pavement. Access is reserved for authorised maintenance staff.',
        status: 'confirm',
      },
      {
        id: 'enclosure',
        title: 'Secured concrete chamber',
        text: 'A concrete structure protects the valve and electronics from tampering and from the environment, out of sight.',
      },
      {
        id: 'valve',
        title: 'Connected solenoid valve',
        text: 'Installed directly on the hydrant supply pipe. It can be closed remotely to stop the flow after an unauthorised opening.',
      },
      {
        id: 'power',
        title: 'Battery pack with backup',
        text: 'Autonomous power supply with backup batteries, as the equipment is installed where no mains power is available.',
        status: 'confirm',
      },
      {
        id: 'comms',
        title: 'Communication module',
        text: 'Long-range wireless link used to send events to the supervision software and receive closing commands.',
        status: 'confirm',
      },
      {
        id: 'pipe',
        title: 'Hydrant supply pipe',
        text: 'Branch connecting the hydrant to the water main. The valve acts on this pipe, upstream of the hydrant.',
      },
    ],
  },
  how: {
    eyebrow: '04 — How it works',
    title: 'From opening to closure in four steps.',
    steps: [
      {
        title: 'Opening detected',
        text: 'When the hydrant is opened, the system detects the flow on the supply line.',
      },
      {
        title: 'Alert sent',
        text: 'An alert is transmitted immediately to the central supervision software, which groups all protected hydrants of a given area.',
      },
      {
        title: 'Verification',
        text: 'The monitoring operator checks with the fire and rescue services or network maintenance teams whether the use is legitimate.',
      },
      {
        title: 'Remote closure',
        text: 'If the opening is unauthorised, the valve is closed remotely from the supervision software or a mobile application.',
      },
    ],
    note: 'Operating principle shown for the solution concept. Exact detection method, response times and user interfaces are confirmed in the product documentation.',
  },
  features: {
    eyebrow: '05 — Features',
    title: 'Designed for operators.',
    items: [
      { title: 'Concealed installation', text: 'Equipment is installed below ground and is not visible from the street.', status: 'confirm' },
      { title: 'Opening alerts', text: 'Immediate notification when a protected hydrant is opened.', status: 'confirm' },
      { title: 'Remote closure', text: 'Valve closure from the supervision software, without travelling to site.', status: 'confirm' },
      { title: 'Volume monitoring', text: 'Water volumes drawn through the hydrant can be measured and reported.', status: 'confirm' },
      { title: 'Autonomous power', text: 'Battery-powered with backup batteries.', status: 'confirm' },
      { title: 'Centralised supervision', text: 'One software interface for all protected hydrants of an area, with mobile access.', status: 'confirm' },
    ],
  },
  applications: {
    eyebrow: '06 — Applications',
    title: 'Where hydrant protection makes sense.',
    items: [
      {
        title: 'Municipal infrastructure',
        text: 'Hydrants on public roads in districts affected by recurring unauthorised openings, particularly during heat waves.',
        kind: 'general',
      },
      {
        title: 'Industrial facilities',
        text: 'Private hydrants on industrial sites where water availability for fire-fighting must be preserved.',
        kind: 'general',
      },
      {
        title: 'Water distribution networks',
        text: 'Operators seeking to reduce non-revenue water and pressure drops caused by unauthorised draw-off.',
        kind: 'general',
      },
      {
        title: 'Fire protection infrastructure',
        text: 'Sites where fire services need assurance that hydrants remain operational and pressurised.',
        kind: 'general',
      },
    ],
  },
  installation: {
    eyebrow: '07 — Installation & maintenance',
    title: 'Planned work on the supply line.',
    text: 'Installation involves work on a pressurised drinking-water network and must be coordinated with the network operator.',
    general: [
      { title: 'Site survey', text: 'Identify the hydrant, its supply branch, the available space below ground and the radio coverage at the location.' },
      { title: 'Network coordination', text: 'Plan the isolation of the branch with the water operator and inform the fire services of the temporary unavailability.' },
      { title: 'Civil works', text: 'Excavation and placement of the chamber follow road-works rules and the operator’s technical requirements.' },
      { title: 'Commissioning', text: 'After installation, verify the hydrant’s operation and flow, then test alerting and remote closure end to end.' },
      { title: 'Periodic checks', text: 'Include protected hydrants in the regular hydrant inspection programme and check power status remotely.' },
    ],
    manufacturer: [
      { title: 'Installation procedure', text: 'Step-by-step installation instructions, tightening values and fittings are defined in SAFECORE’s installation manual.', status: 'confirm' },
      { title: 'Battery replacement', text: 'Battery type and replacement interval are specified by the manufacturer.', status: 'confirm' },
      { title: 'Software configuration', text: 'User accounts, alert recipients and closing rights are configured with SAFECORE during commissioning.', status: 'confirm' },
    ],
  },
  specs: {
    eyebrow: '08 — Technical specifications',
    title: 'Specification table.',
    rows: [
      { label: 'System type', value: 'Connected protection of fire hydrant water supply', status: 'confirm' },
      { label: 'Installation location', value: 'Hydrant supply pipe, inside a secured below-ground concrete chamber', status: 'confirm' },
      { label: 'Shut-off device', value: 'Remotely controlled solenoid valve', status: 'confirm' },
      { label: 'Compatible pipe diameters (DN)' },
      { label: 'Nominal pressure (PN)' },
      { label: 'Power supply', value: 'Batteries with backup batteries', note: 'Capacity and autonomy to be confirmed', status: 'confirm' },
      { label: 'Communication', value: 'Long-range wireless link', note: 'Protocol and range to be confirmed', status: 'confirm' },
      { label: 'Supervision', value: 'Central software and mobile application', status: 'confirm' },
      { label: 'Chamber dimensions' },
      { label: 'Ingress protection (IP rating)' },
      { label: 'Drinking-water compliance' },
      { label: 'Operating temperature range' },
    ],
  },
  faq: {
    eyebrow: '09 — FAQ',
    title: 'Fire hydrant protection — questions',
    items: [
      {
        q: 'Does the protection prevent firefighters from using the hydrant?',
        a: 'No. The hydrant remains in place and the valve is open in normal conditions. Closure is a deliberate decision taken by the operator after checking with fire and rescue services or maintenance teams.',
      },
      {
        q: 'Is the equipment visible from the street?',
        a: 'The concept places the valve and its electronics in a below-ground chamber, so the hydrant keeps its usual appearance.',
      },
      {
        q: 'Do all hydrants of a network need to be equipped?',
        a: 'Not necessarily. The solution is intended for hydrants that require targeted protection, typically those located in areas with recurring incidents.',
      },
      {
        q: 'How is the operator informed of an opening?',
        a: 'Events are sent to a central supervision software that groups the protected hydrants of an area. Access from a mobile application is also part of the concept. Notification channels are confirmed in the product documentation.',
      },
      {
        q: 'What happens if the power supply runs low?',
        a: 'The system is designed around batteries with a backup supply. Autonomy, monitoring of battery status and replacement intervals are specified by the manufacturer.',
      },
      {
        q: 'Can the solution be installed on an existing hydrant?',
        a: 'The valve is installed on the hydrant supply pipe, so existing hydrants can be considered. Feasibility depends on the site and is assessed during a survey.',
      },
    ],
  },
  related: {
    eyebrow: '10 — Related solutions',
    title: 'Continue exploring.',
  },
  quote: {
    eyebrow: '11 — Request a quote',
    title: 'Protect your exposed hydrants.',
    text: 'Tell us about your network and the hydrants you want to protect. We will come back to you with the information needed to assess your project.',
    aside: [
      'Number and location of hydrants concerned',
      'Network operator and pipe characteristics if known',
      'History of incidents or unauthorised openings',
      'Expected supervision users',
    ],
  },
}
