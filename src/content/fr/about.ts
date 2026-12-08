import type { AboutContent } from '../types'

export const about: AboutContent = {
  seo: {
    title: 'À propos de SAFECORE — Ingénierie industrielle & protection intelligente',
    description:
      'Activités, mission, vision et approche d’ingénierie de SAFECORE : protection des bornes incendie, composants hyperfréquences et détection de fuites.',
  },
  hero: {
    eyebrow: 'À propos',
    title: 'Concevoir la protection. Porter l’innovation.',
    titleLines: ['CONCEVOIR LA PROTECTION.', 'PORTER L’INNOVATION.'],
    text: 'SAFECORE est une entreprise d’ingénierie industrielle dédiée à la protection et à la performance des infrastructures critiques.',
  },
  overview: {
    eyebrow: 'Présentation',
    title: 'Ce que nous faisons.',
    paragraphs: [
      'SAFECORE intervient à la croisée de la mécanique, de l’hydraulique, de l’électronique et de l’ingénierie radiofréquence. Son activité s’organise autour de trois domaines : la protection des bornes incendie, les composants hyperfréquences de précision et la détection intelligente des fuites.',
      'Ces domaines partagent un fil conducteur : dans chaque cas, l’équipement concerné fait partie d’un système plus large qui doit rester disponible — réseau d’eau, défense incendie, ligne radar ou de télécommunication.',
    ],
  },
  mission: {
    title: 'Mission',
    text: 'Aider les exploitants à protéger les infrastructures critiques et à préserver les ressources essentielles grâce à des solutions industrielles fiables et bien conçues.',
  },
  vision: {
    title: 'Vision',
    text: 'Des infrastructures qui rendent compte de leur état, se protègent contre les usages abusifs et permettent d’agir à distance — fondées sur des composants conçus avec précision.',
  },
  expertise: {
    eyebrow: 'Expertises',
    title: 'Trois domaines de spécialisation.',
    items: {
      fire: 'Protection de l’alimentation des bornes incendie contre les usages non autorisés, avec détection, alertes et fermeture à distance.',
      microwave: 'Composants d’interface pour lignes à guides d’ondes, où la précision mécanique détermine la performance RF.',
      leak: 'Suivi de la consommation d’eau sur compteurs à impulsions pour détecter les fuites et agir à distance sur l’alimentation.',
    },
  },
  philosophy: {
    eyebrow: 'Philosophie d’ingénierie',
    title: 'Précision, fiabilité, excellence technique.',
    items: [
      { title: 'Précision', text: 'Dimensions, tolérances et interfaces sont explicitement spécifiées et vérifiées.' },
      { title: 'Fiabilité', text: 'Les équipements de terrain sont conçus pour fonctionner longtemps sans surveillance et se maintenir simplement.' },
      { title: 'Excellence technique', text: 'Les solutions sont conçues par des personnes qui maîtrisent à la fois la physique et le contexte d’exploitation.' },
    ],
  },
  quality: {
    eyebrow: 'Démarche qualité',
    title: 'La qualité se conçoit, puis se vérifie.',
    items: [
      { title: 'Exigences définies', text: 'Chaque produit part d’une spécification documentée et validée avec le client.' },
      { title: 'Validation', text: 'Fonctions et cotes critiques sont vérifiées avant livraison.' },
      { title: 'Normes techniques', text: 'Les normes applicables sont identifiées pour chaque produit et chaque application.', status: 'confirm' },
      { title: 'Amélioration continue', text: 'Les retours du terrain servent à améliorer conceptions et procédés.' },
    ],
  },
  innovation: {
    eyebrow: 'Innovation',
    title: 'Faire progresser les technologies industrielles, étape par étape.',
    items: [
      { title: 'Partir du terrain', text: 'L’innovation est guidée par les situations concrètes rencontrées par les exploitants.' },
      { title: 'Connecter l’essentiel', text: 'La connectivité est ajoutée là où l’information et le pilotage à distance apportent une vraie valeur.' },
      { title: 'Prototyper et valider', text: 'Les nouveaux concepts sont testés avant d’être proposés comme produits.' },
    ],
  },
  facts: {
    eyebrow: 'Informations société',
    title: 'Repères.',
    text: 'Les éléments ci-dessous sont des emplacements à compléter avec des informations vérifiées sur l’entreprise.',
    items: [
      { label: 'Année de création' },
      { label: 'Siège & site de production' },
      { label: 'Équipe' },
      { label: 'Certifications' },
      { label: 'Références & partenaires' },
      { label: 'Mentions légales' },
    ],
  },
  cta: {
    eyebrow: 'Contact',
    title: 'PARLONS INGÉNIERIE.',
    text: 'Que vous exploitiez un réseau, un site ou des équipements RF, notre équipe est prête à échanger sur votre projet.',
    button: 'Contacter notre équipe',
  },
}
