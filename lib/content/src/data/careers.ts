import type { CareersPageContent } from '../schemas/pages.js';

export const careersPageData = {
  seo: {
    title: 'Careers | CKBHSE Limited',
    description:
      'Careers at CKBHSE Limited. There are currently no open positions. Contact us if you would like to register interest for future opportunities.',
  },
  hero: {
    title: 'Careers at CKBHSE',
    description:
      'We grow carefully. When roles are available, they will be published here with clear responsibilities, requirements and how to apply.',
  },
  benefitsHeading: {
    title: 'Working with CKBHSE',
    description:
      'CKBHSE Limited is an independent HSE consultancy. We value professional competence, practical delivery and collaborative working.',
  },
  benefits: [
    {
      icon: 'Shield',
      title: 'Meaningful HSE work',
      description:
        'Support organisations to strengthen compliance, manage risk and protect people.',
    },
    {
      icon: 'Users',
      title: 'Client-facing consultancy',
      description:
        'Work alongside businesses across a range of operational and industrial environments.',
    },
    {
      icon: 'TrendingUp',
      title: 'Professional standards',
      description:
        'Deliver advice that is proportionate, commercially aware and grounded in operational reality.',
    },
    {
      icon: 'Handshake',
      title: 'Clear communication',
      description:
        'Build effective working relationships with management teams, employees and contractors.',
    },
  ],
  positionsHeading: {
    title: 'Open Positions',
    description:
      'There are currently no open positions at CKBHSE Limited.',
  },
  positions: [],
  generalApplicationCta: {
    title: 'Interested in future opportunities?',
    description:
      'If you would like to register interest for future roles, contact CKBHSE with your details and professional background. We will only get in touch if a suitable vacancy becomes available.',
  },
} satisfies CareersPageContent;
