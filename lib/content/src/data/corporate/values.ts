import type { CorporatePageContent } from '../../schemas/corporate.js';

const aboutCrumb = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
];

export const valuesPageData = {
  slug: 'values',
  path: '/about/values',
  seo: {
    title: 'Our Values | CKBHSE Limited',
    description:
      'Integrity, Professionalism, Partnership, Accountability and Excellence guide every CKBHSE engagement.',
  },
  hero: {
    badge: 'Our Values',
    title: 'The standards that guide our work',
    description:
      'Our values shape how we advise clients and deliver consultancy support.',
  },
  breadcrumbs: [...aboutCrumb, { label: 'Core Values', href: '/about/values' }],
  sections: [
    {
      type: 'values',
      title: 'Our Values',
      description:
        'These principles underpin our professional practice.',
      items: [
        {
          icon: 'Shield',
          title: 'Integrity',
          description:
            'Providing honest, transparent and professional advice.',
          supportingStatement:
            'We give clear recommendations based on evidence and operational reality.',
        },
        {
          icon: 'Award',
          title: 'Professionalism',
          description:
            'Maintaining high standards of competence, quality and service delivery.',
          supportingStatement:
            'Our work is structured, evidence-based and commercially aware.',
        },
        {
          icon: 'Users',
          title: 'Partnership',
          description:
            'Building collaborative relationships with our clients.',
          supportingStatement:
            'We work alongside management teams, employees and contractors.',
        },
        {
          icon: 'Scale',
          title: 'Accountability',
          description:
            'Promoting responsibility and ownership at every level.',
          supportingStatement:
            'We help organisations strengthen oversight and clear ownership of HSE actions.',
        },
        {
          icon: 'TrendingUp',
          title: 'Excellence',
          description:
            'Striving for effective outcomes and continuous improvement.',
          supportingStatement:
            'We help organisations move beyond minimum compliance towards stronger performance.',
        },
      ],
    },
  ],
  cta: {
    title: 'Experience our values in practice',
    description: 'Book your free 15-minute initial consultation.',
    buttonLabel: 'Contact CKBHSE',
    buttonHref: '/contact',
  },
} satisfies CorporatePageContent;
