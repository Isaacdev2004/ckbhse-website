import type { CorporatePageContent } from '../../schemas/corporate.js';

const aboutCrumb = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
];

export const whyChooseUsPageData = {
  slug: 'why-choose-us',
  path: '/about/why-choose-us',
  seo: {
    title: 'Why Choose CKBHSE | Experience You Can Rely On',
    description:
      'Practical industry experience, commercial awareness and flexible HSE consultancy for organisations of all sizes.',
  },
  hero: {
    badge: 'Why Choose CKBHSE?',
    title: 'Experience You Can Rely On. Solutions That Work.',
    description:
      'Effective HSE management requires more than theoretical knowledge. It requires practical experience, sound judgement and an understanding of how businesses operate.',
  },
  breadcrumbs: [
    ...aboutCrumb,
    { label: 'Why Choose CKBHSE', href: '/about/why-choose-us' },
  ],
  sections: [
    {
      type: 'prose',
      title: 'Senior-level operational experience',
      paragraphs: [
        'Our consultancy approach is informed by senior-level experience across manufacturing, aerospace, engineering, facilities management and complex operational environments.',
      ],
    },
    {
      type: 'features',
      title: 'What sets us apart',
      items: [
        {
          icon: 'Factory',
          title: 'Practical Industry Experience',
          description:
            'Understanding the realities of operational and industrial environments.',
        },
        {
          icon: 'Briefcase',
          title: 'Commercial Awareness',
          description:
            'Recognising the importance of balancing compliance, safety and business performance.',
        },
        {
          icon: 'Handshake',
          title: 'Flexible Engagement',
          description:
            'Support tailored to your organisation, whether you need an individual service or an ongoing consultancy partner.',
        },
        {
          icon: 'BadgeCheck',
          title: 'Professional Expertise',
          description:
            'A structured and evidence-based approach to managing risk and improving performance.',
        },
        {
          icon: 'Users',
          title: 'Collaborative Working',
          description:
            'Building effective relationships with management teams, employees and contractors.',
        },
        {
          icon: 'TrendingUp',
          title: 'Continuous Improvement',
          description:
            'Helping organisations move beyond minimum compliance towards stronger HSE performance.',
        },
      ],
    },
    {
      type: 'prose',
      title: 'More than compliance',
      paragraphs: [
        'At CKBHSE, we take a practical, commercially aware approach, working alongside businesses to develop solutions that are proportionate, effective and sustainable.',
        'Our objective is simple: to make effective HSE management work for your business.',
      ],
    },
  ],
  cta: {
    title: 'Book your free 15-minute initial consultation',
    description:
      'Take the first step towards stronger compliance, better risk management and improved operational performance.',
    buttonLabel: 'Contact CKBHSE',
    buttonHref: '/contact',
  },
} satisfies CorporatePageContent;
