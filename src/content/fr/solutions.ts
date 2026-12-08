import type { SolutionsContent } from '../types'

export const solutions: SolutionsContent = {
  seo: {
    title: 'Solutions — Protection des bornes incendie, composants hyperfréquences, détection de fuites | SAFECORE',
    description:
      'Vue d’ensemble des solutions SAFECORE : protection connectée des bornes incendie, composants hyperfréquences et guides d’ondes de précision, détection de fuites par suivi de consommation.',
  },
  hero: {
    eyebrow: 'Solutions',
    title: 'Trois disciplines. Une mission.',
    titleLines: ['TROIS DISCIPLINES.', 'UNE MISSION.'],
    text: 'Hydraulique, radiofréquence et électronique de supervision : trois domaines d’ingénierie, chacun appliqué à un équipement qui doit rester disponible.',
  },
  overview: {
    eyebrow: 'Portefeuille',
    title: 'Choisissez la solution adaptée à votre infrastructure.',
    text: 'Chaque solution dispose d’une page détaillée : principe de fonctionnement, modèle 3D interactif, applications et tableau de spécifications.',
  },
  items: {
    fire: {
      summary:
        'Un concept de protection des bornes incendie qui détecte l’ouverture non autorisée et permet de couper l’alimentation à distance, tout en laissant la borne disponible pour les services de secours.',
      points: ['Détection d’ouverture et alertes', 'Fermeture de l’alimentation à distance', 'Installation dissimulée, enterrée'],
      audience: 'Collectivités, exploitants de réseaux d’eau, gestionnaires de la défense incendie.',
    },
    microwave: {
      summary:
        'Des pièces de précision pour lignes de transmission hyperfréquences : sections de guides d’ondes et composants d’interface — cales joint, joints métallo-élastiques, transitions et charges — qui fiabilisent les raccordements par bride.',
      points: ['Composants d’interface pour guides d’ondes', 'Cadres en alliage cuivreux et aluminium', 'Fabrication selon cahier des charges'],
      audience: 'Fabricants et intégrateurs d’équipements radar, télécoms et RF.',
    },
    leak: {
      summary:
        'Un module de suivi qui collecte les données de consommation des compteurs à sortie impulsions, les transmet à distance et déclenche des alertes lorsque la consommation révèle une fuite probable.',
      points: ['Suivi de consommation à distance', 'Alertes en temps réel', 'Ouverture et fermeture de l’alimentation à distance'],
      audience: 'Gestionnaires de bâtiments, campus, équipements publics, arrosage et sites industriels.',
    },
  },
  synergy: {
    eyebrow: 'Une approche cohérente',
    title: 'Ce que nos solutions ont en commun.',
    items: [
      {
        title: 'Des équipements qui ne doivent pas faillir',
        text: 'Une borne pendant un incendie, une ligne de transmission radar, l’alimentation en eau d’un bâtiment : dans chaque cas, une défaillance a des conséquences bien au-delà du composant.',
      },
      {
        title: 'Les interfaces sont décisives',
        text: 'Vanne sur une canalisation enterrée ou face de bride d’un guide d’ondes : la performance se joue là où deux pièces se rencontrent.',
      },
      {
        title: 'L’information permet d’agir',
        text: 'Les solutions connectées sont conçues pour indiquer à l’exploitant ce qui se passe, où, et ce qui peut être fait à distance.',
      },
    ],
  },
  approach: {
    eyebrow: 'Notre démarche',
    title: 'Du besoin à la spécification.',
    steps: [
      {
        title: 'Analyse du besoin',
        text: 'Nous partons de votre site, de votre réseau ou de votre équipement : contraintes, environnement, interfaces et objectifs.',
      },
      {
        title: 'Échange technique',
        text: 'Un interlocuteur technique étudie l’application avec vous et identifie la solution pertinente et les informations manquantes.',
      },
      {
        title: 'Spécification de la solution',
        text: 'La configuration est définie : composants, quantités, interfaces, exigences d’installation et d’intégration.',
      },
      {
        title: 'Devis & documentation',
        text: 'Vous recevez un devis et les documents techniques applicables à la configuration proposée.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions sur nos solutions',
    items: [
      {
        q: 'Peut-on combiner plusieurs solutions sur un même site ?',
        a: 'Oui. Un exploitant peut par exemple protéger des bornes et suivre la consommation sur un même réseau. Chaque solution reste indépendante et est spécifiée pour son propre usage.',
      },
      {
        q: 'Les produits sont-ils adaptés à des besoins spécifiques ?',
        a: 'Les composants hyperfréquences sont généralement fabriqués selon le cahier des charges du client (dimensions, type de bride, traitement de surface). Pour les solutions connectées, les options de configuration sont étudiées lors de l’échange technique.',
      },
      {
        q: 'Pourquoi certaines spécifications portent-elles la mention « confirmation technique requise » ?',
        a: 'Nous ne publions que des valeurs étayées par une documentation officielle. Lorsqu’une valeur dépend de la configuration ou n’est pas encore documentée, elle est confirmée sur demande.',
      },
    ],
  },
  cta: {
    eyebrow: 'Nous contacter',
    title: 'QUELLE SOLUTION VOUS CORRESPOND ?',
    text: 'Décrivez votre infrastructure et vos objectifs : nous vous orienterons vers la bonne approche.',
    button: 'Contacter notre équipe',
  },
}
