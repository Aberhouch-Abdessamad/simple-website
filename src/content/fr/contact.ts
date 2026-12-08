import type { ContactContent } from '../types'

export const contact: ContactContent = {
  seo: {
    title: 'Contacter SAFECORE — Demandes techniques & devis',
    description:
      'Contactez SAFECORE au sujet de la protection des bornes incendie, des composants hyperfréquences ou de la détection de fuites. Question technique ou demande de devis.',
  },
  hero: {
    eyebrow: 'Contact',
    title: 'Concevons la suite ensemble.',
    titleLines: ['CONCEVONS LA SUITE', 'ENSEMBLE.'],
    text: 'Question technique, devis ou projet à discuter : dites-nous ce dont vous avez besoin, la bonne personne vous répondra.',
  },
  info: {
    eyebrow: 'Coordonnées',
    title: 'Joindre notre équipe.',
  },
  form: {
    eyebrow: 'Formulaire',
    title: 'Décrivez votre projet.',
    text: 'Les champs marqués d’un * sont obligatoires.',
  },
  next: {
    eyebrow: 'Et ensuite',
    title: 'Après l’envoi de votre demande.',
    steps: [
      { title: 'Analyse', text: 'Votre demande est étudiée et transmise à l’interlocuteur technique concerné.' },
      { title: 'Précisions', text: 'Nous pouvons vous recontacter pour préciser l’application ou obtenir des informations manquantes.' },
      { title: 'Réponse', text: 'Vous recevez une réponse, de la documentation ou un devis selon votre demande.' },
    ],
  },
}
