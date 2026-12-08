import type { LeakContent } from '../types'

export const leak: LeakContent = {
  seo: {
    title: 'Détection de fuites d’eau — Suivi de consommation & coupure à distance | SAFECORE',
    description:
      'Détectez les fuites plus tôt grâce au suivi de consommation à distance : compatible compteurs à sortie impulsions, alertes en temps réel, remontée périodique des données, ouverture et fermeture à distance.',
  },
  hero: {
    eyebrow: 'Solution 03 — Détection de fuites intelligente',
    title: 'Chaque goutte compte.',
    titleLines: ['CHAQUE GOUTTE', 'COMPTE.'],
    text: 'La plupart des fuites sont silencieuses. Elles coulent derrière les cloisons, sous les dalles et le long des canalisations enterrées jusqu’à ce qu’une facture, une tache ou une panne les révèle. L’approche SAFECORE : surveiller la consommation en continu et agir dès qu’elle cesse d’être cohérente.',
    labels: ['Compteur à impulsions', 'Module communicant', 'Vanne pilotée'],
  },
  problem: {
    eyebrow: '01 — Le problème',
    title: 'Les fuites invisibles coûtent quand même.',
    items: [
      { title: 'Fuites cachées', text: 'Les fuites sur canalisations enterrées, gaines techniques ou réseaux d’arrosage peuvent durer des semaines sans signe visible.' },
      { title: 'Dégâts sur les infrastructures', text: 'L’eau qui s’échappe en continu endommage structures, isolants, équipements électriques et fondations.' },
      { title: 'Gaspillage d’eau', text: 'Chaque fuite non détectée, c’est de l’eau traitée payée et perdue, alors que la ressource est sous tension.' },
      { title: 'Maintenance imprévue', text: 'Découverte tardivement, une fuite impose des réparations urgentes, plus lourdes et plus difficiles à planifier.' },
      { title: 'Localiser l’origine', text: 'Sur un grand site aux multiples usagers et branchements, savoir que l’eau est perdue ne dit pas où.' },
    ],
  },
  solution: {
    eyebrow: '02 — La solution',
    title: 'Les données de consommation comme signal d’alerte précoce.',
    paragraphs: [
      'Le concept de détection de fuites SAFECORE repose sur un module communicant raccordé au compteur d’eau. Il collecte les données de consommation, les transmet automatiquement à intervalles réguliers et émet des alertes en temps réel lorsqu’une anomalie est détectée.',
      'Le suivi peut porter sur un réseau entier ou sur un usager individuel. Lorsqu’une vanne motorisée est installée, l’alimentation peut être ouverte ou fermée à distance pour contenir une fuite en attendant l’intervention.',
    ],
    highlights: [
      { title: 'Compatible avec l’existant', text: 'Compatible avec tout compteur d’eau équipé d’un émetteur d’impulsions.', status: 'confirm' },
      { title: 'Paramétrage à distance', text: 'Les réglages peuvent être modifiés à distance, avec accompagnement.', status: 'confirm' },
      { title: 'Agir, pas seulement observer', text: 'Ouverture et fermeture de l’alimentation à distance.', status: 'confirm' },
    ],
  },
  how: {
    eyebrow: '03 — Fonctionnement',
    title: 'De l’impulsion du compteur à l’intervention.',
    steps: [
      { title: 'Suivi', text: 'Le module compte les impulsions du compteur et constitue un historique de consommation du réseau ou de l’usager.' },
      { title: 'Détection', text: 'Une consommation qui s’écarte du profil attendu — par exemple un débit continu en période d’inactivité — est identifiée comme fuite probable.' },
      { title: 'Traitement des données', text: 'Les données de consommation sont transmises automatiquement à intervalles réguliers pour analyse et historisation.' },
      { title: 'Génération d’alerte', text: 'Lorsqu’une anomalie est détectée, une alerte est envoyée en temps réel aux personnes responsables.' },
      { title: 'Inspection & intervention', text: 'L’alimentation peut être coupée à distance si nécessaire et une équipe inspecte le site pour localiser et réparer la fuite.' },
    ],
    note: 'Processus adapté au concept de la solution. Seuils de détection, règles d’analyse et canaux d’alerte sont confirmés dans la documentation produit SAFECORE.',
  },
  architecture: {
    eyebrow: '04 — Architecture du système',
    title: 'Une installation de suivi complète.',
    text: 'Explorez les principaux éléments d’une alimentation surveillée. Utilisez les commandes pour simuler une fuite et une coupure à distance.',
    hotspots: [
      { id: 'pipe', title: 'Canalisation d’alimentation', text: 'L’alimentation en eau surveillée — d’un bâtiment, d’un site ou d’un usager.' },
      { id: 'meter', title: 'Compteur d’eau', text: 'Mesure le volume consommé. La solution fonctionne avec les compteurs équipés d’une sortie impulsions.' },
      { id: 'pulse', title: 'Émetteur d’impulsions', text: 'Émet une impulsion pour un volume d’eau défini, ce qui permet de compter la consommation à distance.', status: 'confirm' },
      { id: 'module', title: 'Module communicant', text: 'Collecte les données de consommation, les transmet à intervalles réguliers et émet des alertes en temps réel.', status: 'confirm' },
      { id: 'valve', title: 'Vanne motorisée', text: 'Permet d’ouvrir ou de fermer l’alimentation à distance pour contenir une fuite.', status: 'confirm' },
      { id: 'leak', title: 'Point de fuite', text: 'Une fuite illustrative en aval du compteur : elle se traduit par une consommation qui ne s’arrête jamais.' },
    ],
  },
  detection: {
    eyebrow: '05 — Technologie de détection',
    title: 'Les méthodes de détection des fuites.',
    text: 'Il existe plusieurs familles de méthodes. Le tableau distingue l’approche du concept SAFECORE des méthodes générales présentées pour contexte.',
    methods: [
      { title: 'Analyse du profil de consommation', text: 'Analyse de la consommation mesurée dans le temps : débit minimum de nuit continu, volumes anormaux ou profils inhabituels révèlent des fuites probables en aval du compteur.', kind: 'product', status: 'confirm' },
      { title: 'Détection acoustique', text: 'Des capteurs écoutent le bruit produit par l’eau qui s’échappe sous pression. La corrélation entre deux capteurs peut aider à localiser la fuite sur une conduite.', kind: 'general' },
      { title: 'Suivi de pression', text: 'Les transitoires et chutes de pression sur un réseau peuvent signaler des ruptures ou des fuites importantes.', kind: 'general' },
      { title: 'Détection d’humidité', text: 'Des capteurs ponctuels ou des câbles détecteurs signalent la présence d’eau au sol, dans les gaines ou sous les équipements.', kind: 'general' },
    ],
  },
  features: {
    eyebrow: '06 — Fonctionnalités',
    title: 'Ce que la solution apporte.',
    items: [
      { title: 'Suivi de consommation à distance', text: 'Suivez à distance la consommation d’un réseau ou d’un usager.', status: 'confirm' },
      { title: 'Alertes en temps réel', text: 'Les alertes sont envoyées dès qu’une anomalie est détectée.', status: 'confirm' },
      { title: 'Remontée automatique des données', text: 'Les données de consommation sont transmises automatiquement à intervalles réguliers.', status: 'confirm' },
      { title: 'Ouverture et fermeture à distance', text: 'Pilotage de l’alimentation en eau à distance.', status: 'confirm' },
      { title: 'Paramétrage à distance', text: 'Les paramètres peuvent être configurés à distance, avec accompagnement.', status: 'confirm' },
      { title: 'Compatibilité compteurs', text: 'Compatible avec tout compteur équipé d’un émetteur d’impulsions.', status: 'confirm' },
    ],
  },
  applications: {
    eyebrow: '07 — Applications',
    title: 'Les sites qui gagnent à être suivis.',
    items: [
      { title: 'Infrastructures de l’eau', text: 'Suivi sectorisé des alimentations et sous-réseaux pour réduire les pertes.', kind: 'general' },
      { title: 'Sites industriels', text: 'Réseaux d’eau de process et d’utilités où une fuite pèse sur la production et la sécurité.', kind: 'general' },
      { title: 'Bâtiments tertiaires', text: 'Immeubles de bureaux et parcs d’activités avec de multiples occupants et locaux techniques.', kind: 'general' },
      { title: 'Réseaux de distribution', text: 'Résidences, bâtiments publics, établissements scolaires et administrations avec alimentations individuelles.', kind: 'general' },
      { title: 'Installations techniques', text: 'Réseaux d’arrosage et jardins publics où une fuite peut passer inaperçue longtemps.', kind: 'general' },
    ],
  },
  integration: {
    eyebrow: '08 — Installation & intégration',
    title: 'Points clés du déploiement.',
    items: [
      { title: 'Inventaire des compteurs', text: 'Vérifier que chaque compteur est équipé — ou équipable — d’un émetteur d’impulsions et relever son poids d’impulsion.' },
      { title: 'Couverture radio', text: 'Évaluer les conditions de transmission à l’emplacement du compteur : regards, sous-sols et locaux techniques peuvent atténuer le signal.' },
      { title: 'Intégration de la vanne', text: 'La coupure à distance nécessite une vanne motorisée adaptée au diamètre et à la pression, installée par du personnel qualifié.' },
      { title: 'Circuit d’alerte', text: 'Définir qui reçoit les alertes, à quels horaires, et qui est autorisé à couper l’alimentation à distance.' },
      { title: 'Exploitation des données', text: 'Prévoir l’usage des données : alertes de fuite, reporting ou intégration dans les outils de supervision existants.', status: 'confirm' },
    ],
  },
  specs: {
    eyebrow: '09 — Spécifications techniques',
    title: 'Tableau de spécifications.',
    rows: [
      { label: 'Fonction', value: 'Suivi de consommation et détection de fuites', status: 'confirm' },
      { label: 'Interface compteur', value: 'Sortie impulsions', status: 'confirm' },
      { label: 'Transmission des données', value: 'Automatique, à intervalles réguliers', note: 'Intervalle à confirmer', status: 'confirm' },
      { label: 'Alertes', value: 'Temps réel', note: 'Canaux à confirmer', status: 'confirm' },
      { label: 'Pilotage à distance', value: 'Ouverture et fermeture de l’alimentation (avec vanne motorisée)', status: 'confirm' },
      { label: 'Protocole de communication' },
      { label: 'Alimentation & autonomie' },
      { label: 'Seuils de détection' },
      { label: 'Indice de protection (IP)' },
      { label: 'Température de fonctionnement' },
      { label: 'Dimensions' },
    ],
  },
  faq: {
    eyebrow: '10 — FAQ',
    title: 'Détection de fuites — questions',
    items: [
      { q: 'Faut-il remplacer mes compteurs d’eau ?', a: 'Non, s’ils disposent d’une sortie impulsions ou peuvent en être équipés. La solution est conçue pour fonctionner avec tout compteur équipé d’un émetteur d’impulsions.' },
      { q: 'Comment une fuite est-elle détectée ?', a: 'Le module analyse la consommation mesurée par le compteur. Une consommation qui ne correspond pas à un usage normal — par exemple un débit qui ne s’arrête jamais — est signalée comme fuite probable.' },
      { q: 'Le système localise-t-il précisément la fuite ?', a: 'Le suivi de consommation indique que de l’eau est perdue en aval d’un compteur. La localisation précise nécessite ensuite une inspection sur site, éventuellement avec un matériel dédié.' },
      { q: 'Puis-je couper l’alimentation à distance ?', a: 'Oui, lorsque l’installation comprend une vanne motorisée. L’ouverture et la fermeture à distance font partie du concept de la solution.' },
      { q: 'À quelle fréquence les données sont-elles transmises ?', a: 'Les données de consommation sont envoyées automatiquement à intervalles réguliers et les alertes en temps réel. Les intervalles exacts sont confirmés dans la documentation produit.' },
      { q: 'À qui s’adresse cette solution ?', a: 'Habitat individuel, résidences, immeubles de bureaux, parcs d’activités, bâtiments publics, établissements scolaires, réseaux d’arrosage, jardins publics et sites industriels.' },
    ],
  },
  related: { eyebrow: '11 — Solutions associées', title: 'Poursuivre l’exploration.' },
  quote: {
    eyebrow: '12 — Demande de devis',
    title: 'Commencez à suivre vos alimentations.',
    text: 'Décrivez votre site et vos compteurs. Nous étudierons le déploiement du suivi et de la coupure à distance.',
    aside: [
      'Type de site et nombre d’alimentations à suivre',
      'Modèles de compteurs et disponibilité de la sortie impulsions',
      'Besoin de coupure à distance',
      'Destinataires des alertes',
    ],
  },
}
