import type { CorporatePageContent } from '../../schemas/corporate.js';

const aboutCrumb = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
];

export const missionPageData = {
  slug: 'mission',
  path: '/about/mission',
  seo: {
    title: 'Our Mission | CKBHSE Limited',
    description:
      'To provide professional, practical and commercially focused Health, Safety and Environmental consultancy that protects people, manages risk and supports sustainable business performance.',
  },
  hero: {
    badge: 'Our Mission',
    title: 'Professional. Practical. Commercially focused.',
    description:
      'Our mission guides every consultancy engagement we deliver.',
  },
  breadcrumbs: [...aboutCrumb, { label: 'Mission', href: '/about/mission' }],
  sections: [
    {
      type: 'quote',
      text: 'To provide professional, practical and commercially focused Health, Safety and Environmental consultancy services that protect people, manage risk and support organisations in achieving sustainable business performance.',
      attribution: 'CKBHSE Limited',
    },
    {
      type: 'prose',
      title: 'What this means in practice',
      paragraphs: [
        'We help organisations meet statutory obligations, control operational risks and develop management systems that work in real workplaces — not just on paper.',
        'Our objective is simple: to make effective HSE management work for your business.',
      ],
    },
  ],
  cta: {
    title: 'Talk to us about your requirements',
    description:
      'Book your free 15-minute initial consultation.',
    buttonLabel: 'Contact CKBHSE',
    buttonHref: '/contact',
  },
} satisfies CorporatePageContent;
