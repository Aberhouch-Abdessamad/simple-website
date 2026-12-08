import type { MicrowaveContent } from '../types'

export const microwave: MicrowaveContent = {
  seo: {
    title: 'Composants hyperfréquences — Guides d’ondes, cales joint & interfaces de bride | SAFECORE',
    description:
      'Composants hyperfréquences de précision pour lignes de transmission RF : sections de guides d’ondes, cales joint, joints métallo-élastiques, transitions coaxiales et charges selon cahier des charges.',
  },
  hero: {
    eyebrow: 'Solution 02 — Composants hyperfréquences',
    title: 'Ingénierie de précision. Performance maîtrisée.',
    titleLines: ['INGÉNIERIE', 'DE PRÉCISION.', 'PERFORMANCE MAÎTRISÉE.'],
    text: 'Dans une ligne de transmission hyperfréquence, chaque bride, cale et joint fait partie du trajet du signal. SAFECORE se concentre sur les composants où la précision mécanique détermine directement la performance RF.',
    labels: ['Guide d’ondes rectangulaire', 'Cale joint', 'Joint métallo-élastique'],
  },
  introduction: {
    eyebrow: '01 — Introduction',
    title: 'Pourquoi les composants hyperfréquences exigent la précision.',
    items: [
      {
        title: 'Ce que sont les composants hyperfréquences',
        text: 'Ce sont les éléments passifs qui guident, raccordent, adaptent ou terminent les signaux électromagnétiques dans la gamme du gigahertz : guides d’ondes, brides, joints, transitions, charges, etc.',
      },
      {
        title: 'Leur rôle dans les systèmes RF',
        text: 'Ils constituent la ligne de transmission entre une source — émetteur, amplificateur — et une antenne ou un système de mesure. Chaque interface doit transférer l’énergie avec un minimum de pertes et de réflexions.',
      },
      {
        title: 'Comportement en haute fréquence',
        text: 'Aux fréquences micro-ondes, les longueurs d’onde se mesurent en centimètres ou en millimètres. De petits défauts géométriques deviennent comparables à la longueur d’onde et influent directement sur la réflexion, les pertes et les fuites.',
      },
      {
        title: 'Pourquoi la qualité de fabrication compte',
        text: 'La planéité des faces de bride, l’alignement des ouvertures et la continuité électrique à la jonction déterminent si un raccord se comporte comme une ligne continue ou comme une discontinuité.',
      },
    ],
  },
  categories: {
    eyebrow: '02 — Familles de produits',
    title: 'Composants d’interface pour lignes à guides d’ondes.',
    text: 'Les familles ci-dessous décrivent le périmètre de l’activité hyperfréquences de SAFECORE. Disponibilité, références et dimensions sont confirmées selon le catalogue en vigueur.',
    items: [
      {
        title: 'Guides d’ondes',
        text: 'Sections de guides d’ondes rectangulaires transportant l’énergie hyperfréquence entre équipements, terminées par des brides d’assemblage.',
        status: 'confirm',
      },
      {
        title: 'Cales joint',
        text: 'Plaques minces calibrées placées entre deux brides planes de mêmes dimensions pour garantir une jonction fiable. Un cadre en alliage cuivreux supporte des démontages fréquents sans détériorer les faces de bride.',
        status: 'confirm',
      },
      {
        title: 'Joints métallo-élastiques',
        text: 'Joints associant un cadre métallique et un joint élastomère, utilisés lorsque l’une des deux sorties est équipée d’une bride à gorge. Ils assurent le contact électrique et l’étanchéité de la jonction.',
        status: 'confirm',
      },
      {
        title: 'Transitions coaxial / guide',
        text: 'Adaptateurs couplant l’énergie entre un connecteur coaxial et un guide d’ondes, pour raccorder un équipement coaxial à une ligne guidée.',
        status: 'confirm',
      },
      {
        title: 'Charges de guide d’ondes',
        text: 'Terminaisons absorbant l’énergie hyperfréquence en bout de ligne, utilisées pour les essais ou pour terminer des accès non utilisés.',
        status: 'confirm',
      },
    ],
  },
  lab: {
    eyebrow: '03 — Exploration produit 3D',
    title: 'Une ligne à guide d’ondes, démontée.',
    text: 'Explorez un assemblage représentatif : une transition coaxiale, une cale joint, une section droite de guide, un joint métallo-élastique et une charge. Utilisez la vue éclatée pour observer chaque interface.',
    hotspots: [
      { id: 'coax', title: 'Connecteur coaxial', text: 'Interface vers les câbles et équipements coaxiaux. Son conducteur central agit comme une sonde qui excite l’onde dans le guide.' },
      { id: 'transition', title: 'Transition coaxial / guide', text: 'Courte section de guide fermée à une extrémité. La position de la sonde par rapport au fond est choisie pour adapter l’impédance sur la bande utile.' },
      { id: 'shim', title: 'Cale joint', text: 'Plaque calibrée en alliage cuivreux entre deux brides planes. Elle complète la jonction et protège les faces de bride lors des montages répétés.', status: 'confirm' },
      { id: 'flange', title: 'Bride', text: 'Interface mécanique et électrique du guide. La planéité de la face et la position des perçages garantissent l’alignement précis des ouvertures.' },
      { id: 'waveguide', title: 'Guide d’ondes rectangulaire', text: 'Conducteur métallique creux. La dimension intérieure du grand côté fixe la fréquence de coupure, donc la bande utilisable.' },
      { id: 'joint', title: 'Joint métallo-élastique', text: 'Cadre métallique avec joint élastomère pour les jonctions impliquant une bride à gorge. Assure le contact électrique et l’étanchéité de la ligne.', status: 'confirm' },
      { id: 'load', title: 'Charge de guide d’ondes', text: 'Terminaison absorbante effilée qui dissipe la puissance incidente avec un minimum de réflexion. Les ailettes facilitent la dissipation thermique.' },
    ],
  },
  principles: {
    eyebrow: '04 — Principes techniques',
    title: 'Comment l’énergie circule dans un guide d’ondes.',
    text: 'Un rappel de la physique sur laquelle reposent ces composants. Ces principes sont généraux et s’appliquent à toute ligne à guide rectangulaire.',
    items: [
      {
        title: 'Transmission des signaux hyperfréquences',
        text: 'Au-delà de quelques gigahertz, les câbles coaxiaux deviennent pénalisants à forte puissance. Les guides d’ondes creux confinent le champ électromagnétique entre des parois métalliques et transportent l’énergie avec peu de pertes.',
      },
      {
        title: 'Fonctionnement du guide d’ondes',
        text: 'Un guide rectangulaire se comporte comme un filtre passe-haut. En mode fondamental TE10, la fréquence de coupure vaut fc = c / 2a, où a est la largeur intérieure du grand côté. Le guide est utilisé au-dessus de fc et en dessous du mode suivant.',
      },
      {
        title: 'Interfaces RF',
        text: 'Les brides relient les sections. Brides planes et brides à gorge appellent des solutions de joint différentes. Tout jeu ou défaut d’alignement à la jonction crée une discontinuité qui réfléchit l’énergie et peut laisser fuir la RF.',
      },
      {
        title: 'Performance du signal',
        text: 'La qualité d’une interface s’évalue par les pertes de retour ou le ROS (réflexion), les pertes d’insertion (atténuation) et, le cas échéant, l’efficacité de blindage et l’étanchéité à la pressurisation.',
      },
      {
        title: 'Ingénierie de précision',
        text: 'Les dimensions représentant une fraction de longueur d’onde, les tolérances sur l’ouverture, la planéité et l’alignement se traduisent directement en performance RF mesurable.',
      },
    ],
    diagram: {
      crossSection: 'Coupe — mode TE10',
      field: 'Intensité du champ électrique',
      broadWall: 'a — grand côté',
      narrowWall: 'b — petit côté',
      propagation: 'Sens de propagation',
      cutoff: 'fc = c / 2a',
    },
  },
  materials: {
    eyebrow: '05 — Matériaux & fabrication',
    title: 'Des matériaux choisis pour le contact et la durabilité.',
    text: 'Le choix du matériau influe sur la conductivité, le comportement mécanique au montage et la tenue à l’environnement.',
    items: [
      { title: 'Alliages cuivreux', text: 'Utilisés pour les cadres de cales joint. Bonne conductivité électrique et dureté compatible avec des montages et démontages fréquents sans endommager les faces de bride.', status: 'confirm' },
      { title: 'Cadres cuivre ou aluminium', text: 'Utilisés pour les joints métallo-élastiques afin d’assurer un bon contact électrique entre les deux sorties.', status: 'confirm' },
      { title: 'Joints élastomères', text: 'Les joints peuvent être moulés ou découpés et réalisés dans différents élastomères selon l’environnement et l’exigence d’étanchéité.', status: 'confirm' },
      { title: 'Traitements de surface', text: 'Des traitements spécifiques peuvent être appliqués selon les exigences du client, par exemple pour améliorer la conductivité ou la résistance à la corrosion.', status: 'confirm' },
      { title: 'Précision dimensionnelle', text: 'Dimensions d’ouverture, épaisseur et position des perçages sont maîtrisées pour correspondre à la bride visée.' },
      { title: 'Points qualité', text: 'Arêtes sans bavure, surfaces propres et épaisseur constante sont essentielles pour une pression de contact reproductible.' },
    ],
    disclaimer:
      'Les procédés de fabrication, tolérances et options de traitement sont confirmés projet par projet et ne sont pas publiés comme capacités générales.',
  },
  specs: {
    eyebrow: '06 — Spécifications techniques',
    title: 'Champs de spécification.',
    text: 'Les valeurs dépendent du standard de guide d’ondes et de la configuration commandée. Elles figurent sur la fiche technique de chaque référence.',
    rows: [
      { label: 'Gamme de fréquences' },
      { label: 'Bande / standard de guide d’ondes' },
      { label: 'Dimensions', note: 'Définies par la bride associée' },
      { label: 'Matériau du cadre', value: 'Alliage cuivreux (cales joint) ; cuivre ou aluminium (joints métallo-élastiques)', status: 'confirm' },
      { label: 'Joint', value: 'Élastomère moulé ou découpé (joints métallo-élastiques)', status: 'confirm' },
      { label: 'Type d’interface', value: 'Bride plane / bride à gorge selon la référence', status: 'confirm' },
      { label: 'Impédance', note: 'Pertinent pour les interfaces coaxiales uniquement' },
      { label: 'Tenue en puissance' },
      { label: 'Température de fonctionnement' },
      { label: 'Traitement de surface', value: 'Selon exigence du client', status: 'confirm' },
    ],
  },
  applications: {
    eyebrow: '07 — Applications',
    title: 'Où les composants à guide d’ondes sont utilisés.',
    text: 'Les applications ci-dessous sont des usages typiques des composants hyperfréquences dans l’industrie. Elles ne décrivent pas des déploiements SAFECORE spécifiques.',
    items: [
      { title: 'Télécommunications', text: 'Faisceaux hertziens, stations terriennes et installations d’émission utilisant des alimentations en guide d’ondes.', kind: 'general' },
      { title: 'Systèmes radar', text: 'Lignes de transmission entre émetteurs, joints tournants et antennes, en radar civil comme de défense.', kind: 'general' },
      { title: 'Aéronautique & spatial', text: 'Équipements sol et bancs d’essai nécessitant des interfaces RF compactes et fiables.', kind: 'general' },
      { title: 'Systèmes RF industriels', text: 'Équipements de chauffage, séchage et plasma micro-ondes utilisant des guides pour acheminer la puissance.', kind: 'general' },
      { title: 'Ingénierie & mesure hyperfréquences', text: 'Montages de laboratoire, lignes d’étalonnage et bancs de mesure.', kind: 'general' },
    ],
  },
  quality: {
    eyebrow: '08 — Qualité & ingénierie',
    title: 'La validation se joue à l’interface.',
    items: [
      { title: 'Exigences d’entrée', text: 'Chaque pièce est définie selon le standard de bride, l’environnement et le plan du client.' },
      { title: 'Contrôle dimensionnel', text: 'Les cotes critiques — ouverture, épaisseur, perçages — sont vérifiées par rapport à la spécification.' },
      { title: 'État de surface', text: 'Les surfaces de contact sont inspectées pour détecter bavures, rayures et contaminations qui dégraderaient le contact.' },
      { title: 'Traçabilité', text: 'Matériaux et traitements sont documentés pour qu’une pièce puisse être reproduite à l’identique.' },
    ],
  },
  faq: {
    eyebrow: '09 — FAQ',
    title: 'Composants hyperfréquences — questions',
    items: [
      { q: 'Quelle différence entre une cale joint et un joint métallo-élastique ?', a: 'La cale joint s’utilise entre deux brides planes de mêmes dimensions. Le joint métallo-élastique, qui associe un cadre métallique et un joint élastomère, s’utilise lorsque l’une des sorties est équipée d’une bride à gorge.' },
      { q: 'Pourquoi un cadre de cale en alliage cuivreux ?', a: 'Les alliages cuivreux offrent une bonne conductivité électrique et permettent des démontages fréquents sans endommager les faces de bride des équipements.' },
      { q: 'Pouvez-vous fabriquer selon mon plan ?', a: 'Les composants d’interface hyperfréquences sont généralement réalisés selon le cahier des charges du client. Transmettez votre plan ou votre référence de bride via le formulaire de demande technique.' },
      { q: 'Quelles tailles de guides d’ondes sont disponibles ?', a: 'Les tailles et standards disponibles sont confirmés par référence. Indiquez la désignation du guide ou ses dimensions intérieures et la bande de fréquences de votre application.' },
      { q: 'Proposez-vous des traitements de surface ?', a: 'Des traitements spécifiques peuvent être appliqués selon les exigences du client. Le traitement est défini avec vous en fonction de l’environnement et des besoins électriques.' },
      { q: 'Quelles informations fournir dans une demande technique ?', a: 'Bande de fréquences, standard ou dimensions du guide, types de brides de part et d’autre, niveau de puissance, environnement (température, pressurisation), quantités et plans éventuels.' },
    ],
  },
  related: { eyebrow: '10 — Solutions associées', title: 'Poursuivre l’exploration.' },
  inquiry: {
    eyebrow: '11 — Demande technique',
    title: 'Parlons de votre interface RF.',
    text: 'Partagez vos exigences : un interlocuteur technique les étudiera avec vous.',
    aside: [
      'Bande de fréquences et standard de guide',
      'Types de brides de part et d’autre de la jonction',
      'Niveau de puissance et environnement',
      'Quantités et plans, si disponibles',
    ],
  },
}
