/**
 * Title and description for every marketing page. The prerender script writes these into each page's HTML,
 * and usePageMeta keeps the browser tab in step when the visitor moves between pages.
 */
export type PageMeta = { path: string; title: string; description: string }

export const pages = {
  home: {
    path: '/',
    title: 'Denicksen Auto | Trusted mechanics near you, quoted in naira',
    description:
      'Post your car problem, get itemised quotes in naira from verified mechanics nearby, chat, and pay securely. Download Denicksen Auto for iPhone and Android.',
  },
  drivers: {
    path: '/for-users',
    title: 'For drivers | Denicksen Auto',
    description:
      'Describe the fault, add photos, and compare itemised quotes from verified mechanics near you. Pay securely in naira when you are happy.',
  },
  mechanics: {
    path: '/for-mechanics',
    title: 'For mechanics | Denicksen Auto',
    description:
      'See repair jobs near your workshop, send quotes with parts and labour, and get paid through the platform. Withdraw to your Nigerian bank account.',
  },
  pricing: {
    path: '/pricing',
    title: 'How pricing works | Denicksen Auto',
    description:
      'Repair quotes and inspection visits explained: what you see before you accept, when you pay, and how the platform fee works.',
  },
  about: {
    path: '/about',
    title: 'About us | Denicksen Auto',
    description: 'Why we built Denicksen Auto, and how we make car repairs in Nigeria clearer and fairer.',
  },
  faq: {
    path: '/faq',
    title: 'FAQ | Denicksen Auto',
    description: 'Answers about booking a mechanic, quotes, payments, inspection visits, and joining as a mechanic.',
  },
  contact: {
    path: '/contact',
    title: 'Contact | Denicksen Auto',
    description: 'Talk to the Denicksen Auto team by phone or email.',
  },
  app: {
    path: '/app',
    title: 'Get the app | Denicksen Auto',
    description: 'Download Denicksen Auto on the App Store or Google Play.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy policy | Denicksen Auto',
    description: 'How Denicksen Auto collects, uses, and protects your personal information.',
  },
  terms: {
    path: '/terms',
    title: 'Terms of use | Denicksen Auto',
    description: 'The terms that apply when you use Denicksen Auto as a driver or a mechanic.',
  },
} satisfies Record<string, PageMeta>

export type PageKey = keyof typeof pages
