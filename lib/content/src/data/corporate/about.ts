import type { CorporatePageContent } from '../../schemas/corporate.js';

export const aboutPageData = {
  slug: 'about',
  path: '/about',
  seo: {
    title: 'About CKBHSE Limited | Professional HSE Consultancy',
    description:
      'CKBHSE Limited is an independent Health, Safety and Environmental consultancy providing professional advice, management support and practical solutions across a range of industries.',
  },
  hero: {
    badge: 'About CKBHSE Limited',
    title: 'Professional Expertise. Practical Solutions. Trusted HSE Support.',
    description:
      'CKBHSE Limited is an independent Health, Safety and Environmental consultancy providing professional advice, management support and practical solutions to organisations across a range of industries.',
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'About CKBHSE', href: '/about' },
  ],
  sections: [
    {
      type: 'prose',
      title: 'About CKBHSE Limited',
      paragraphs: [
        'We work with businesses of all sizes, from SMEs to large organisations, helping them navigate regulatory requirements, manage operational risks and develop effective management systems.',
        'Our services are designed around the understanding that every organisation has different requirements. Some need specialist support for a particular project or compliance challenge, while others require an ongoing HSE partner to help manage their responsibilities.',
        'We provide both on-site and remote consultancy, offering flexible arrangements that respond to the needs of our clients.',
      ],
    },
    {
      type: 'prose',
      title: 'Our Experience',
      paragraphs: [
        'Our consultancy is built on senior-level experience in Health, Safety, Environmental and Facilities Management within complex industrial and operational environments.',
        'Our experience includes working within the aerospace, manufacturing and engineering sectors, where effective risk management, regulatory compliance, environmental performance and operational continuity are critical.',
        'We bring a practical understanding of the challenges faced by organisations operating in demanding environments.',
      ],
    },
    {
      type: 'list',
      title: 'Our areas of expertise include',
      items: [
        'Strategic development and implementation of HSE management systems.',
        'ISO 45001 implementation and ISO 14001 management system readiness.',
        'Health, safety and environmental compliance across operational sites.',
        'Risk management and incident reduction strategies.',
        'Environmental management and permit compliance.',
        'Facilities management and building compliance.',
        'Contractor management and operational safety.',
        'Capital projects, budget management and resource planning.',
        'HSE auditing, performance monitoring and continuous improvement.',
        'Leadership, stakeholder engagement and management oversight.',
      ],
    },
    {
      type: 'prose',
      title: 'Operational understanding',
      paragraphs: [
        'This experience enables us to deliver advice that is commercially informed, technically sound and grounded in the realities of business operations.',
      ],
    },
    {
      type: 'prose',
      title: 'Our Approach',
      paragraphs: [
        'We believe that successful HSE management must be integrated into everyday business operations.',
        'Our approach is based on understanding your organisation, identifying its specific challenges and developing solutions that are practical, proportionate and sustainable.',
        'Our focus is on delivering meaningful improvements rather than simply producing documentation.',
      ],
    },
    {
      type: 'features',
      title: 'How we work with clients',
      description:
        'We work in partnership with clients through five key stages.',
      items: [
        {
          icon: 'Compass',
          title: '1. Understand',
          description:
            'We take time to understand your organisation, activities, operational risks and existing compliance arrangements.',
        },
        {
          icon: 'Eye',
          title: '2. Assess',
          description:
            'We identify compliance gaps, areas of concern and opportunities to strengthen existing systems and processes.',
        },
        {
          icon: 'Lightbulb',
          title: '3. Develop',
          description:
            'We recommend and develop tailored solutions, management arrangements and appropriate risk controls.',
        },
        {
          icon: 'Handshake',
          title: '4. Implement',
          description:
            'We provide practical support to help embed improvements into your organisation’s operations.',
        },
        {
          icon: 'TrendingUp',
          title: '5. Review and Improve',
          description:
            'We monitor progress, review effectiveness and support continual improvement.',
        },
      ],
    },
    {
      type: 'prose',
      title: 'Flexible Support for Every Organisation',
      paragraphs: [
        'We recognise that businesses have different levels of internal expertise and resources.',
        'For organisations without a dedicated HSE professional, we can provide ongoing retained support to help manage their health, safety and environmental responsibilities.',
        'For larger organisations with established teams, we can provide additional specialist expertise, independent auditing, project support and management system improvements.',
      ],
    },
    {
      type: 'list',
      title: 'Our flexible service delivery includes',
      items: [
        'On-site consultancy and workplace assessments.',
        'Remote HSE advice and management support.',
        'Project-specific consultancy.',
        'Independent audits and compliance reviews.',
        'Ongoing retained HSE arrangements.',
      ],
    },
    {
      type: 'prose',
      title: 'Registered office',
      paragraphs: [
        'CKBHSE Limited (Company No. 17378677) is registered in England and Wales. Our registered office is 11 Henley Street, Mataab Business Centre, Birmingham, England, B11 1JB.',
      ],
    },
    {
      type: 'cta',
      title: 'Meet our Managing Director',
      description:
        'Learn more about Opurum Okwu, Managing Director and Principal Health, Safety & Environmental Consultant.',
      buttonLabel: 'View Leadership Profile',
      buttonHref: '/about/leadership',
    },
  ],
  cta: {
    title: 'Let’s discuss your HSE requirements',
    description:
      'Book your free 15-minute initial consultation with CKBHSE.',
    buttonLabel: 'Contact CKBHSE',
    buttonHref: '/contact',
  },
} satisfies CorporatePageContent;
