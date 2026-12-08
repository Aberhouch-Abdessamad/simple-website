import type { IndustriesContent } from '../types'

export const industries: IndustriesContent = {
  seo: {
    title: 'Secteurs — Eau, sécurité incendie, industrie, télécoms, fabrication | SAFECORE',
    description:
      'Comment les solutions SAFECORE répondent aux enjeux des infrastructures de l’eau, de la sécurité incendie, des sites industriels, des télécommunications et de l’ingénierie & fabrication.',
  },
  hero: {
    eyebrow: 'Secteurs',
    title: 'Conçu pour les environnements exigeants.',
    titleLines: ['CONÇU POUR LES', 'ENVIRONNEMENTS', 'EXIGEANTS.'],
    text: 'Cinq secteurs, cinq ensembles de contraintes. Voici comment nos trois solutions répondent aux enjeux de chacun.',
  },
  labels: {
    challenges: 'Principaux enjeux',
    technologies: 'Technologies pertinentes',
    applications: 'Applications possibles',
    related: 'Solutions associées',
  },
  items: {
    water: {
      title: 'Infrastructures de l’eau',
      tagline: 'Chaque mètre cube compte.',
      summary: 'Suivre les alimentations et protéger le patrimoine du réseau pour réduire les pertes.',
      intro:
        'Les réseaux d’eau combinent conduites enterrées, milliers de branchements et équipements publics comme les bornes incendie. Les pertes — fuites ou prélèvements non autorisés — réduisent la ressource disponible et alourdissent les coûts d’exploitation.',
      challenges: [
        'Volumes non facturés dus aux fuites et usages non autorisés',
        'Réseaux étendus, enterrés et vieillissants, difficiles à inspecter',
        'Chutes de pression dégradant la qualité de service',
        'Visibilité limitée en temps réel au niveau des alimentations',
      ],
      technologies: ['Suivi de consommation sur compteurs à impulsions', 'Ouverture et fermeture d’alimentation à distance', 'Protection connectée de l’alimentation des bornes'],
      applications: ['Suivi d’alimentations de secteurs ou d’usagers', 'Protection des bornes exposées', 'Alertes de fuite pour bâtiments publics et parcs'],
      solutions: ['leak', 'fire'],
    },
    fireSafety: {
      title: 'Sécurité incendie',
      tagline: 'De l’eau disponible quand il le faut.',
      summary: 'Maintenir les bornes opérationnelles et sous pression en empêchant les ouvertures non autorisées.',
      intro:
        'Les bornes incendie sont l’interface entre le réseau d’eau et les services d’incendie et de secours. Leur disponibilité et la pression qu’elles délivrent sont déterminantes lorsqu’un feu se déclare.',
      challenges: [
        'Ouvertures sauvages en période de canicule',
        'Dégradations du corps et des sorties de borne',
        'Baisse de pression réseau lors des incidents',
        'Coordination entre exploitants et services de secours',
      ],
      technologies: ['Vanne connectée enterrée', 'Détection d’ouverture et alertes', 'Fermeture à distance après vérification'],
      applications: ['Bornes municipales en secteurs à risque', 'Bornes privées de sites industriels', 'Défense incendie de quartiers sensibles'],
      solutions: ['fire'],
    },
    industrial: {
      title: 'Sites industriels',
      tagline: 'Des utilités sous contrôle.',
      summary: 'Suivre les consommations d’eau et protéger l’eau incendie sur les sites où l’arrêt coûte cher.',
      intro:
        'Les sites industriels dépendent de l’eau de process, des réseaux d’utilités et de la protection incendie. Une fuite ou une borne indisponible peut arrêter la production ou compromettre la sécurité.',
      challenges: [
        'Fuites sur réseaux d’utilités et de process',
        'Dégâts des eaux sur équipements et installations électriques',
        'Préservation de l’eau incendie sur de grands sites',
        'Suivi de nombreuses alimentations sur un même site',
      ],
      technologies: ['Suivi de consommation et alertes', 'Coupure d’alimentation à distance', 'Protection de l’alimentation des bornes'],
      applications: ['Sous-comptage de bâtiments et ateliers', 'Alertes de fuite hors heures ouvrées', 'Protection des bornes du site'],
      solutions: ['leak', 'fire'],
    },
    telecom: {
      title: 'Télécommunications',
      tagline: 'Des trajets de signal propres.',
      summary: 'Composants d’interface pour guides d’ondes, là où réflexions et pertes doivent être minimisées.',
      intro:
        'Faisceaux hertziens, stations terriennes et sites d’émission utilisent des guides d’ondes pour acheminer l’énergie entre équipements et antennes. Chaque jonction le long de la ligne influe sur la qualité du signal.',
      challenges: [
        'Réflexions et pertes aux jonctions de brides',
        'Fuites RF aux interfaces mal adaptées',
        'Montages et démontages fréquents en maintenance',
        'Exposition des lignes extérieures à l’environnement',
      ],
      technologies: ['Cales joint pour brides planes', 'Joints métallo-élastiques pour brides à gorge', 'Sections de guide, transitions et charges'],
      applications: ['Alimentations en guide de faisceaux hertziens', 'Installations d’émission et stations terriennes', 'Lignes d’essai et de mesure'],
      solutions: ['microwave'],
    },
    engineering: {
      title: 'Ingénierie & fabrication',
      tagline: 'Une précision reproductible.',
      summary: 'Des composants réalisés sur plan, avec matériaux documentés et cotes maîtrisées.',
      intro:
        'Fabricants et intégrateurs d’équipements ont besoin de composants conformes à leurs plans et reproductibles à l’identique d’une série à l’autre.',
      challenges: [
        'Tolérances dimensionnelles serrées',
        'Exigences de matériaux et de traitements de surface',
        'Traçabilité d’une série à l’autre',
        'Intégration dans des ensembles plus larges',
      ],
      technologies: ['Composants d’interface hyperfréquences de précision', 'Cadres en alliage cuivreux et aluminium', 'Traitements de surface spécifiques'],
      applications: ['Fabrication d’équipements radar et RF', 'Systèmes micro-ondes industriels', 'Équipements de laboratoire et de test'],
      solutions: ['microwave'],
    },
  },
  cta: {
    eyebrow: 'Votre secteur',
    title: 'PARLEZ-NOUS DE VOTRE ENVIRONNEMENT.',
    text: 'Chaque site a ses propres contraintes. Échangeons sur les vôtres.',
    button: 'Contacter notre équipe',
  },
}
