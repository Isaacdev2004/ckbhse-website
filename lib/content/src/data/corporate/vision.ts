import type { CorporatePageContent } from '../../schemas/corporate.js';

const aboutCrumb = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
];

export const visionPageData = {
  slug: 'vision',
  path: '/about/vision',
  seo: {
    title: 'Our Vision | CKBHSE Limited',
    description:
      'To become a trusted and recognised HSE consultancy, valued for professional expertise, practical solutions and lasting improvements in organisational HSE performance.',
  },
  hero: {
    badge: 'Our Vision',
    title: 'Trusted expertise. Lasting improvement.',
    description:
      'Our vision is to be valued for practical solutions that strengthen organisational health, safety and environmental performance.',
  },
  breadcrumbs: [...aboutCrumb, { label: 'Vision', href: '/about/vision' }],
  sections: [
    {
      type: 'quote',
      text: 'To become a trusted and recognised HSE consultancy, valued for professional expertise, practical solutions and lasting improvements in organisational health, safety and environmental performance.',
      attribution: 'CKBHSE Limited',
    },
    {
      type: 'prose',
      title: 'How we pursue this vision',
      paragraphs: [
        'We focus on proportionate advice, collaborative working and continuous improvement — helping organisations move beyond minimum compliance towards stronger HSE performance.',
      ],
    },
  ],
  cta: {
    title: 'Partner with CKBHSE',
    description:
      'Discuss how we can support your organisation.',
    buttonLabel: 'Book a Consultation',
    buttonHref: '/contact',
  },
} satisfies CorporatePageContent;
