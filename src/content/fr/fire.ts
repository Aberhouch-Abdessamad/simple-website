import type { FireContent } from '../types'

export const fire: FireContent = {
  seo: {
    title: 'Protection des bornes incendie — Vanne connectée & fermeture à distance | SAFECORE',
    description:
      'Protégez les bornes incendie contre l’ouverture non autorisée et le vol d’eau : vanne connectée dissimulée, détection d’ouverture, alertes et fermeture à distance pour les exploitants de réseaux.',
  },
  hero: {
    eyebrow: 'Solution 01 — Protection des bornes incendie',
    title: 'Protéger les infrastructures qui nous protègent.',
    titleLines: ['PROTÉGER LES', 'INFRASTRUCTURES', 'QUI NOUS PROTÈGENT.'],
    text: 'Les bornes incendie sont conçues pour délivrer de l’eau instantanément aux sapeurs-pompiers. Cette accessibilité les expose aussi à l’ouverture non autorisée, au vol d’eau et aux dégradations. Le concept de protection SAFECORE sécurise l’alimentation sans soustraire la borne à ceux qui en ont besoin.',
    labels: ['Regard enterré', 'Détection d’ouverture', 'Fermeture à distance'],
  },
  challenge: {
    eyebrow: '01 — L’enjeu',
    title: 'Une borne ouverte, c’est bien plus que de l’eau perdue.',
    text: 'L’ouverture sauvage des bornes — le « street pooling » lors des épisodes de canicule — vide les réserves d’eau potable, fait chuter la pression du réseau et met des personnes en danger.',
    items: [
      {
        title: 'Accès non autorisé',
        text: 'Les bornes sont ouvertes avec des outils standards ou improvisés pour obtenir de l’eau, souvent par forte chaleur, sans autorisation de l’exploitant.',
      },
      {
        title: 'Dégradations physiques',
        text: 'Manœuvres forcées, chocs de véhicules et vandalisme endommagent le corps, les sorties et le mécanisme de manœuvre, rendant la borne peu fiable le jour où elle est nécessaire.',
      },
      {
        title: 'Perte d’eau disponible',
        text: 'De grands volumes d’eau traitée sont perdus et la pression du réseau peut baisser, réduisant le débit disponible pour les secours en cas d’incendie réel.',
      },
      {
        title: 'Risques pour la sécurité',
        text: 'Les jets sous pression peuvent blesser, inonder la chaussée et les équipements électriques, et mobiliser police et pompiers.',
      },
      {
        title: 'Difficulté de surveillance',
        text: 'Une collectivité peut gérer des milliers de bornes. Sans information à distance, une ouverture n’est connue que si quelqu’un la signale.',
      },
    ],
  },
  solution: {
    eyebrow: '02 — Notre solution',
    title: 'Sécuriser l’alimentation, pas seulement la borne.',
    paragraphs: [
      'Plutôt que de verrouiller la borne visible, la protection agit sur l’alimentation en eau elle-même. Une vanne connectée est installée sur la canalisation d’alimentation de la borne, dans un regard enterré sécurisé : l’aspect du mobilier urbain ne change pas.',
      'Lorsque la borne est ouverte, le système le détecte et remonte l’événement à un logiciel de supervision centralisé. Après vérification auprès des services d’incendie et de secours ou des équipes de maintenance du réseau, un opérateur peut fermer la vanne à distance — et stopper un usage non autorisé sans envoyer d’équipe sur place.',
    ],
    purpose: {
      title: 'Objectif',
      text: 'Empêcher l’usage non autorisé des bornes et les pertes d’eau qui en découlent, tout en maintenant la borne disponible pour la lutte contre l’incendie.',
    },
    intendedUse: {
      title: 'Usage prévu',
      text: 'Les bornes identifiées comme exposées par l’exploitant — emplacements à risque, incidents récurrents, secteurs sensibles du réseau — plutôt qu’un déploiement systématique.',
    },
    benefits: [
      { title: 'Moins d’eau perdue', text: 'Les ouvertures non autorisées sont détectées et peuvent être stoppées rapidement.' },
      { title: 'Moins de déplacements', text: 'La fermeture est réalisée à distance après vérification.' },
      { title: 'Disponibilité pour les secours', text: 'La décision de fermer reste aux opérateurs, en coordination avec les pompiers.' },
      { title: 'Visibilité sur le réseau', text: 'Les événements des bornes protégées sont centralisés dans un même outil de supervision.', status: 'confirm' },
    ],
  },
  architecture: {
    eyebrow: '03 — Architecture du produit',
    title: 'Vue éclatée du système de protection.',
    text: 'Le modèle présente les éléments fonctionnels du concept de protection. Le détail de chaque composant est confirmé par la documentation produit SAFECORE.',
    hotspots: [
      {
        id: 'hydrant',
        title: 'Borne incendie',
        text: 'La borne existante reste en place et garde son apparence. La protection ne repose pas sur un verrou visible sur les sorties.',
      },
      {
        id: 'lid',
        title: 'Tampon du regard',
        text: 'Couvercle d’accès au regard enterré, au niveau du trottoir. L’accès est réservé au personnel de maintenance habilité.',
        status: 'confirm',
      },
      {
        id: 'enclosure',
        title: 'Regard béton sécurisé',
        text: 'Une structure en béton protège la vanne et l’électronique des manipulations et de l’environnement, à l’abri des regards.',
      },
      {
        id: 'valve',
        title: 'Électrovanne connectée',
        text: 'Installée directement sur la canalisation d’alimentation de la borne. Elle peut être fermée à distance pour stopper le débit après une ouverture non autorisée.',
      },
      {
        id: 'power',
        title: 'Batteries et secours',
        text: 'Alimentation autonome avec batteries de secours, l’équipement étant installé là où aucune alimentation secteur n’est disponible.',
        status: 'confirm',
      },
      {
        id: 'comms',
        title: 'Module de communication',
        text: 'Liaison sans fil longue portée utilisée pour transmettre les événements au logiciel de supervision et recevoir les ordres de fermeture.',
        status: 'confirm',
      },
      {
        id: 'pipe',
        title: 'Canalisation d’alimentation',
        text: 'Branchement reliant la borne à la conduite principale. La vanne agit sur cette canalisation, en amont de la borne.',
      },
    ],
  },
  how: {
    eyebrow: '04 — Fonctionnement',
    title: 'De l’ouverture à la fermeture en quatre étapes.',
    steps: [
      { title: 'Ouverture détectée', text: 'Lorsque la borne est ouverte, le système détecte l’écoulement sur la canalisation d’alimentation.' },
      { title: 'Alerte transmise', text: 'Une alerte est envoyée immédiatement au logiciel de supervision centralisé, qui regroupe toutes les bornes protégées d’un secteur.' },
      { title: 'Vérification', text: 'L’opérateur de surveillance vérifie auprès des services d’incendie et de secours ou des équipes de maintenance si l’usage est légitime.' },
      { title: 'Fermeture à distance', text: 'Si l’ouverture n’est pas autorisée, la vanne est fermée à distance depuis le logiciel de supervision ou une application mobile.' },
    ],
    note: 'Principe de fonctionnement présenté pour le concept de la solution. Le mode de détection, les délais de réaction et les interfaces utilisateur sont confirmés dans la documentation produit.',
  },
  features: {
    eyebrow: '05 — Fonctionnalités',
    title: 'Pensé pour les exploitants.',
    items: [
      { title: 'Installation dissimulée', text: 'Les équipements sont installés sous terre et ne sont pas visibles depuis la rue.', status: 'confirm' },
      { title: 'Alertes d’ouverture', text: 'Notification immédiate lorsqu’une borne protégée est ouverte.', status: 'confirm' },
      { title: 'Fermeture à distance', text: 'Fermeture de la vanne depuis le logiciel de supervision, sans déplacement.', status: 'confirm' },
      { title: 'Suivi des volumes', text: 'Les volumes d’eau soutirés par la borne peuvent être mesurés et remontés.', status: 'confirm' },
      { title: 'Alimentation autonome', text: 'Fonctionnement sur batteries avec batteries de secours.', status: 'confirm' },
      { title: 'Supervision centralisée', text: 'Une interface logicielle unique pour toutes les bornes protégées d’un secteur, avec accès mobile.', status: 'confirm' },
    ],
  },
  applications: {
    eyebrow: '06 — Applications',
    title: 'Là où la protection des bornes a du sens.',
    items: [
      { title: 'Infrastructures municipales', text: 'Bornes de la voie publique dans les quartiers touchés par des ouvertures sauvages récurrentes, notamment en période de canicule.', kind: 'general' },
      { title: 'Sites industriels', text: 'Bornes privées de sites industriels où la disponibilité de l’eau pour la lutte contre l’incendie doit être préservée.', kind: 'general' },
      { title: 'Réseaux de distribution d’eau', text: 'Exploitants cherchant à réduire les volumes non facturés et les chutes de pression liés aux prélèvements non autorisés.', kind: 'general' },
      { title: 'Défense extérieure contre l’incendie', text: 'Sites où les secours doivent être assurés que les bornes restent opérationnelles et sous pression.', kind: 'general' },
    ],
  },
  installation: {
    eyebrow: '07 — Installation & maintenance',
    title: 'Une intervention planifiée sur le branchement.',
    text: 'L’installation implique une intervention sur un réseau d’eau potable sous pression et doit être coordonnée avec l’exploitant.',
    general: [
      { title: 'Visite de site', text: 'Identifier la borne, son branchement, l’espace disponible en sous-sol et la couverture radio à l’emplacement.' },
      { title: 'Coordination réseau', text: 'Planifier l’isolement du branchement avec l’exploitant et informer les services d’incendie de l’indisponibilité temporaire.' },
      { title: 'Génie civil', text: 'Terrassement et pose du regard selon les règles de travaux sur voirie et les prescriptions de l’exploitant.' },
      { title: 'Mise en service', text: 'Après installation, vérifier le fonctionnement et le débit de la borne, puis tester de bout en bout les alertes et la fermeture à distance.' },
      { title: 'Contrôles périodiques', text: 'Intégrer les bornes protégées au programme régulier de contrôle des hydrants et vérifier l’état d’alimentation à distance.' },
    ],
    manufacturer: [
      { title: 'Procédure d’installation', text: 'Les instructions détaillées, couples de serrage et raccords sont définis dans le manuel d’installation SAFECORE.', status: 'confirm' },
      { title: 'Remplacement des batteries', text: 'Le type de batterie et la périodicité de remplacement sont spécifiés par le fabricant.', status: 'confirm' },
      { title: 'Paramétrage logiciel', text: 'Comptes utilisateurs, destinataires des alertes et droits de fermeture sont configurés avec SAFECORE lors de la mise en service.', status: 'confirm' },
    ],
  },
  specs: {
    eyebrow: '08 — Spécifications techniques',
    title: 'Tableau de spécifications.',
    rows: [
      { label: 'Type de système', value: 'Protection connectée de l’alimentation des bornes incendie', status: 'confirm' },
      { label: 'Emplacement', value: 'Canalisation d’alimentation de la borne, dans un regard béton enterré sécurisé', status: 'confirm' },
      { label: 'Organe de coupure', value: 'Électrovanne commandée à distance', status: 'confirm' },
      { label: 'Diamètres compatibles (DN)' },
      { label: 'Pression nominale (PN)' },
      { label: 'Alimentation', value: 'Batteries avec batteries de secours', note: 'Capacité et autonomie à confirmer', status: 'confirm' },
      { label: 'Communication', value: 'Liaison sans fil longue portée', note: 'Protocole et portée à confirmer', status: 'confirm' },
      { label: 'Supervision', value: 'Logiciel centralisé et application mobile', status: 'confirm' },
      { label: 'Dimensions du regard' },
      { label: 'Indice de protection (IP)' },
      { label: 'Conformité eau potable' },
      { label: 'Plage de température de fonctionnement' },
    ],
  },
  faq: {
    eyebrow: '09 — FAQ',
    title: 'Protection des bornes — questions',
    items: [
      {
        q: 'La protection empêche-t-elle les pompiers d’utiliser la borne ?',
        a: 'Non. La borne reste en place et la vanne est ouverte en fonctionnement normal. La fermeture est une décision volontaire de l’opérateur, prise après vérification auprès des services d’incendie et de secours ou des équipes de maintenance.',
      },
      {
        q: 'L’équipement est-il visible depuis la rue ?',
        a: 'Le concept place la vanne et son électronique dans un regard enterré : la borne conserve son apparence habituelle.',
      },
      {
        q: 'Faut-il équiper toutes les bornes d’un réseau ?',
        a: 'Pas nécessairement. La solution est destinée aux bornes nécessitant une protection ciblée, généralement situées dans des secteurs où les incidents sont récurrents.',
      },
      {
        q: 'Comment l’opérateur est-il informé d’une ouverture ?',
        a: 'Les événements sont transmis à un logiciel de supervision centralisé regroupant les bornes protégées d’un secteur. Un accès par application mobile fait également partie du concept. Les canaux de notification sont confirmés dans la documentation produit.',
      },
      {
        q: 'Que se passe-t-il si l’alimentation électrique faiblit ?',
        a: 'Le système repose sur des batteries complétées par une alimentation de secours. L’autonomie, le suivi de l’état des batteries et la périodicité de remplacement sont spécifiés par le fabricant.',
      },
      {
        q: 'La solution peut-elle équiper une borne existante ?',
        a: 'La vanne étant installée sur la canalisation d’alimentation, les bornes existantes peuvent être étudiées. La faisabilité dépend du site et est évaluée lors d’une visite.',
      },
    ],
  },
  related: { eyebrow: '10 — Solutions associées', title: 'Poursuivre l’exploration.' },
  quote: {
    eyebrow: '11 — Demande de devis',
    title: 'Protégez vos bornes exposées.',
    text: 'Présentez-nous votre réseau et les bornes à protéger. Nous reviendrons vers vous avec les éléments nécessaires pour évaluer votre projet.',
    aside: [
      'Nombre et localisation des bornes concernées',
      'Exploitant du réseau et caractéristiques des canalisations si connues',
      'Historique d’incidents ou d’ouvertures sauvages',
      'Utilisateurs prévus de la supervision',
    ],
  },
}
