import type { ContactContent } from '../types'

export const contact: ContactContent = {
  seo: {
    title: 'Contact SAFECORE — Technical Inquiries & Quotations',
    description:
      'Contact SAFECORE about fire hydrant protection, microwave components or leak detection. Send a technical question or a quotation request.',
  },
  hero: {
    eyebrow: 'Contact',
    title: 'Let’s engineer what’s next.',
    titleLines: ['LET’S ENGINEER', 'WHAT’S NEXT.'],
    text: 'Technical question, quotation or project discussion: tell us what you need and the right person will get back to you.',
  },
  info: {
    eyebrow: 'Contact information',
    title: 'Reach our team.',
  },
  form: {
    eyebrow: 'Inquiry form',
    title: 'Describe your project.',
    text: 'Fields marked with * are required.',
  },
  next: {
    eyebrow: 'What happens next',
    title: 'After you send your inquiry.',
    steps: [
      { title: 'Review', text: 'Your request is reviewed and routed to the relevant technical contact.' },
      { title: 'Clarification', text: 'We may contact you to clarify the application or request missing information.' },
      { title: 'Response', text: 'You receive an answer, documentation or a quotation depending on your request.' },
    ],
  },
}
