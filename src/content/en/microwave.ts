import type { MicrowaveContent } from '../types'

export const microwave: MicrowaveContent = {
  seo: {
    title: 'Microwave Components — Waveguides, Joint Shims & Flange Interfaces | SAFECORE',
    description:
      'Precision microwave components for RF transmission lines: waveguide sections, joint shims, metallo-elastic joints, coaxial transitions and loads made to customer requirements.',
  },
  hero: {
    eyebrow: 'Solution 02 — Microwave components',
    title: 'Precision engineered. Performance defined.',
    titleLines: ['PRECISION', 'ENGINEERED.', 'PERFORMANCE DEFINED.'],
    text: 'In a microwave transmission line, every flange, shim and joint is part of the signal path. SAFECORE focuses on the components where mechanical precision directly determines RF performance.',
    labels: ['Rectangular waveguide', 'Joint shim', 'Metallo-elastic joint'],
  },
  introduction: {
    eyebrow: '01 — Introduction',
    title: 'Why microwave components demand precision.',
    items: [
      {
        title: 'What microwave components are',
        text: 'Microwave components are the passive parts that guide, connect, adapt or terminate electromagnetic signals in the gigahertz range: waveguides, flanges, joints, transitions, loads and similar elements.',
      },
      {
        title: 'Their role in RF systems',
        text: 'They form the transmission line between a source — a transmitter, an amplifier — and an antenna or a measurement system. Each interface must transfer energy with minimal loss and reflection.',
      },
      {
        title: 'High-frequency behaviour',
        text: 'At microwave frequencies, wavelengths are measured in centimetres or millimetres. Small geometric defects become comparable to the wavelength and directly affect reflection, loss and leakage.',
      },
      {
        title: 'Why manufacturing quality matters',
        text: 'Flatness of flange faces, alignment of apertures and electrical continuity at the junction determine whether a connection behaves as a seamless line or as a discontinuity.',
      },
    ],
  },
  categories: {
    eyebrow: '02 — Product categories',
    title: 'Interface components for waveguide lines.',
    text: 'The categories below describe the product families covered by SAFECORE’s microwave activity. Availability, references and dimensions are confirmed against the current catalogue.',
    items: [
      {
        title: 'Waveguides',
        text: 'Rectangular waveguide sections that carry microwave energy between equipment, terminated by flanges for assembly.',
        status: 'confirm',
      },
      {
        title: 'Joint shims',
        text: 'Thin calibrated plates placed between two flat flanges of identical dimensions to ensure a reliable junction. A copper-alloy frame tolerates frequent disassembly without damaging flange faces.',
        status: 'confirm',
      },
      {
        title: 'Metallo-elastic joints',
        text: 'Joints combining a metal frame with an elastomer seal, used where one of the two outlets has a grooved flange. They provide electrical contact and sealing at the junction.',
        status: 'confirm',
      },
      {
        title: 'Coax-to-waveguide transitions',
        text: 'Adapters that couple energy between a coaxial connector and a waveguide, allowing coaxial equipment to be connected to a waveguide line.',
        status: 'confirm',
      },
      {
        title: 'Waveguide loads',
        text: 'Terminations that absorb microwave energy at the end of a line, used for testing or to terminate unused ports.',
        status: 'confirm',
      },
    ],
  },
  lab: {
    eyebrow: '03 — 3D product exploration',
    title: 'A waveguide line, taken apart.',
    text: 'Explore a representative assembly: a coaxial transition, a joint shim, a straight waveguide section, a metallo-elastic joint and a load. Use the exploded view to see each interface.',
    hotspots: [
      {
        id: 'coax',
        title: 'Coaxial connector',
        text: 'Interface to coaxial cables and equipment. Its centre conductor acts as a probe that launches the wave inside the guide.',
      },
      {
        id: 'transition',
        title: 'Coax-to-waveguide transition',
        text: 'Short waveguide section closed at one end. The probe position relative to the back wall is chosen to match impedance over the working band.',
      },
      {
        id: 'shim',
        title: 'Joint shim',
        text: 'Calibrated copper-alloy plate between two flat flanges. It completes the junction and protects the flange faces during repeated assembly.',
        status: 'confirm',
      },
      {
        id: 'flange',
        title: 'Flange',
        text: 'Mechanical and electrical interface of the waveguide. Face flatness and bolt-hole position ensure that apertures line up precisely.',
      },
      {
        id: 'waveguide',
        title: 'Rectangular waveguide',
        text: 'Hollow metallic conductor. Its internal broad-wall dimension sets the cutoff frequency and therefore the usable band.',
      },
      {
        id: 'joint',
        title: 'Metallo-elastic joint',
        text: 'Metal frame with elastomer seal for junctions involving a grooved flange. Ensures electrical contact and sealing of the line.',
        status: 'confirm',
      },
      {
        id: 'load',
        title: 'Waveguide load',
        text: 'Tapered absorbing termination that dissipates incident power with minimal reflection. Fins help dissipate heat.',
      },
    ],
  },
  principles: {
    eyebrow: '04 — Technical principles',
    title: 'How energy travels in a waveguide.',
    text: 'A short reminder of the physics behind the components. These principles are general and apply to any rectangular waveguide line.',
    items: [
      {
        title: 'Microwave signal transmission',
        text: 'Above a few gigahertz, coaxial cables become lossy for high power. Hollow waveguides confine the electromagnetic field inside metal walls and carry energy with low loss.',
      },
      {
        title: 'Waveguide operation',
        text: 'A rectangular waveguide behaves as a high-pass filter. In the dominant TE10 mode, the cutoff frequency is fc = c / 2a, where a is the internal broad-wall width. The guide is used in a band above fc and below the next mode.',
      },
      {
        title: 'RF interfaces',
        text: 'Flanges join sections. Flat (cover) flanges and grooved flanges call for different joint solutions. Any gap or misalignment at the junction creates a discontinuity that reflects energy and can leak RF.',
      },
      {
        title: 'Signal performance',
        text: 'Interface quality is assessed through return loss or VSWR (reflection), insertion loss (attenuation) and, where relevant, shielding effectiveness and pressure tightness of the line.',
      },
      {
        title: 'Precision engineering',
        text: 'Because dimensions are a fraction of a wavelength, tolerances on aperture size, flatness and alignment translate directly into measurable RF performance.',
      },
    ],
    diagram: {
      crossSection: 'Cross-section — TE10 mode',
      field: 'Electric field intensity',
      broadWall: 'a — broad wall',
      narrowWall: 'b — narrow wall',
      propagation: 'Direction of propagation',
      cutoff: 'fc = c / 2a',
    },
  },
  materials: {
    eyebrow: '05 — Materials & manufacturing',
    title: 'Materials chosen for contact and durability.',
    text: 'Material choice affects conductivity, mechanical behaviour during assembly and resistance to the environment.',
    items: [
      {
        title: 'Copper alloys',
        text: 'Used for joint shim frames. Good electrical conductivity and a hardness that tolerates frequent assembly and disassembly without damaging flange faces.',
        status: 'confirm',
      },
      {
        title: 'Copper or aluminium frames',
        text: 'Used for metallo-elastic joints to ensure good electrical contact between the two outlets.',
        status: 'confirm',
      },
      {
        title: 'Elastomer seals',
        text: 'Seals can be moulded or die-cut and produced in different elastomers depending on the environment and sealing requirement.',
        status: 'confirm',
      },
      {
        title: 'Surface treatments',
        text: 'Specific surface treatments can be applied to meet customer requirements, for example to improve conductivity or corrosion resistance.',
        status: 'confirm',
      },
      {
        title: 'Dimensional precision',
        text: 'Aperture dimensions, thickness and hole positions are controlled so the part matches the flange it is designed for.',
      },
      {
        title: 'Quality considerations',
        text: 'Burr-free edges, clean surfaces and consistent thickness are essential for repeatable contact pressure.',
      },
    ],
    disclaimer:
      'Specific manufacturing processes, tolerances and treatment options are confirmed per project and are not published as general capabilities.',
  },
  specs: {
    eyebrow: '06 — Technical specifications',
    title: 'Specification fields.',
    text: 'Values depend on the waveguide standard and the configuration ordered. They are provided on the datasheet of each reference.',
    rows: [
      { label: 'Frequency range' },
      { label: 'Operating band / waveguide standard' },
      { label: 'Dimensions', note: 'Defined by the mating flange' },
      { label: 'Frame material', value: 'Copper alloy (joint shims); copper or aluminium (metallo-elastic joints)', status: 'confirm' },
      { label: 'Seal', value: 'Moulded or die-cut elastomer (metallo-elastic joints)', status: 'confirm' },
      { label: 'Interface type', value: 'Flat flange / grooved flange depending on reference', status: 'confirm' },
      { label: 'Impedance', note: 'Relevant for coaxial interfaces only' },
      { label: 'Power handling' },
      { label: 'Operating temperature' },
      { label: 'Surface treatment', value: 'According to customer requirement', status: 'confirm' },
    ],
  },
  applications: {
    eyebrow: '07 — Applications',
    title: 'Where waveguide components are used.',
    text: 'The applications below are typical uses of microwave components in industry. They do not describe specific SAFECORE deployments.',
    items: [
      { title: 'Telecommunications', text: 'Microwave links, ground stations and transmitter installations using waveguide feeds.', kind: 'general' },
      { title: 'Radar systems', text: 'Transmission lines between transmitters, rotary joints and antennas in civil and defence radar.', kind: 'general' },
      { title: 'Aerospace', text: 'Ground equipment and test benches where compact, reliable RF interfaces are required.', kind: 'general' },
      { title: 'Industrial RF systems', text: 'Microwave heating, drying and plasma equipment using waveguides to deliver power.', kind: 'general' },
      { title: 'Microwave engineering & test', text: 'Laboratory set-ups, calibration lines and measurement benches.', kind: 'general' },
    ],
  },
  quality: {
    eyebrow: '08 — Quality & engineering',
    title: 'Validation at the interface.',
    items: [
      { title: 'Incoming requirements', text: 'Each part is defined against the flange standard, the environment and the customer drawing.' },
      { title: 'Dimensional control', text: 'Critical dimensions — aperture, thickness, hole pattern — are checked against the specification.' },
      { title: 'Surface condition', text: 'Contact surfaces are inspected for burrs, scratches and contamination that would degrade contact.' },
      { title: 'Traceability', text: 'Materials and treatments are documented so that a part can be reproduced identically.' },
    ],
  },
  faq: {
    eyebrow: '09 — FAQ',
    title: 'Microwave components — questions',
    items: [
      {
        q: 'What is the difference between a joint shim and a metallo-elastic joint?',
        a: 'A joint shim is used between two flat flanges of identical dimensions. A metallo-elastic joint, combining a metal frame and an elastomer seal, is used when one of the outlets has a grooved flange.',
      },
      {
        q: 'Why use a copper-alloy shim frame?',
        a: 'Copper alloys provide good electrical conductivity and allow frequent disassembly without damaging the flange faces of the equipment.',
      },
      {
        q: 'Can parts be produced to my drawing?',
        a: 'Microwave interface components are typically made to customer requirements. Send your drawing or flange reference through the technical inquiry form.',
      },
      {
        q: 'Which waveguide sizes are available?',
        a: 'Available sizes and standards are confirmed per reference. Indicate the waveguide designation or internal dimensions and the frequency band of your application.',
      },
      {
        q: 'Do you provide surface treatments?',
        a: 'Specific surface treatments can be applied to meet customer requirements. The treatment is defined with you according to the environment and electrical needs.',
      },
      {
        q: 'What information should I include in a technical inquiry?',
        a: 'Frequency band, waveguide standard or dimensions, flange types on both sides, power level, environment (temperature, pressurisation), quantities and any drawings.',
      },
    ],
  },
  related: { eyebrow: '10 — Related solutions', title: 'Continue exploring.' },
  inquiry: {
    eyebrow: '11 — Technical inquiry',
    title: 'Discuss your RF interface.',
    text: 'Share your requirements and a technical contact will review them with you.',
    aside: [
      'Frequency band and waveguide standard',
      'Flange types on both sides of the junction',
      'Power level and environment',
      'Quantities and drawings, if available',
    ],
  },
}
