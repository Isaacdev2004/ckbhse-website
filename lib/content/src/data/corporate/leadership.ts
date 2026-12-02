import type { CorporatePageContent } from '../../schemas/corporate.js';

const aboutCrumb = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
];

export const leadershipPageData = {
  slug: 'leadership',
  path: '/about/leadership',
  seo: {
    title: 'Opurum Okwu | Managing Director & Principal Consultant | CKBHSE',
    description:
      'Meet Opurum Okwu, MSc, PGDip, CertIOSH — Managing Director and Principal Health, Safety & Environmental Consultant at CKBHSE Limited.',
  },
  hero: {
    badge: 'Leadership',
    title: 'Meet Our Managing Director & Principal Consultant',
    description:
      'Opurum Okwu, MSc, PGDip, CertIOSH — Managing Director | Principal Health, Safety & Environmental Consultant.',
  },
  breadcrumbs: [
    ...aboutCrumb,
    { label: 'Leadership', href: '/about/leadership' },
  ],
  sections: [
    {
      type: 'leadership',
      title: 'Managing Director & Principal Consultant',
      members: [
        {
          slug: 'opurum-okwu',
          name: 'Opurum Okwu, MSc, PGDip, CertIOSH',
          role: 'Managing Director | Principal Health, Safety & Environmental Consultant',
          group: 'executive',
          bio: 'An experienced Health, Safety, Environmental and Facilities Management professional with a strong background in senior operational leadership across the manufacturing, aerospace and engineering sectors. Opurum brings together strategic HSE leadership, technical expertise and practical operational knowledge.',
        },
      ],
    },
    {
      type: 'prose',
      title: 'Professional background',
      paragraphs: [
        'Throughout his career, Opurum has led and delivered health, safety and environmental improvement programmes, strengthened regulatory compliance and developed management systems that support safer, more efficient and sustainable business operations.',
        'His professional experience includes implementing ISO 45001 Occupational Health and Safety Management Systems, developing ISO 14001 Environmental Management System readiness, managing environmental compliance and permits, strengthening operational risk management and delivering significant incident reduction improvements.',
        'In addition to his HSE expertise, Opurum has substantial experience in Facilities Management, building compliance, contractor management and capital project oversight. He has held responsibility for departmental budgets, capital expenditure and infrastructure-related projects, bringing a strong understanding of the relationship between compliance, operational performance and commercial objectives.',
        'His leadership experience includes overseeing HSE arrangements across multiple operational sites, managing and developing HSE professionals, engaging with senior management teams and driving continuous improvement initiatives.',
      ],
    },
    {
      type: 'list',
      title: 'Key Career Achievements',
      items: [
        'Up to 98% reduction in RIDDOR-reportable incidents through effective risk management, proactive safety interventions and strengthened operational controls.',
        'ISO 45001 management system implementation, strengthening organisational governance, risk management processes and occupational health and safety performance.',
        'Multi-site HSE leadership across operational sites, providing strategic direction, compliance oversight and operational support.',
        'Environmental compliance leadership, including environmental permit management, performance improvement and ISO 14001 readiness.',
        'Facilities and capital project management, combining HSE leadership with building compliance, contractor management and capital expenditure oversight.',
        'Budget and resource management, ensuring effective financial oversight and alignment of operational requirements with business objectives.',
      ],
    },
    {
      type: 'list',
      title: 'Areas of Professional Expertise',
      items: [
        'Strategic Health, Safety and Environmental Management',
        'ISO 45001 Implementation and Management Systems',
        'ISO 14001 Environmental Management',
        'Regulatory and Legislative Compliance',
        'Manufacturing, Aerospace and Engineering Operations',
        'Environmental Permits and Environmental Compliance',
        'Operational Risk Management and Incident Reduction',
        'HSE Auditing and Performance Improvement',
        'Facilities and Building Compliance Management',
        'Contractor and Capital Project Management',
        'Budget Management and Resource Planning',
        'Leadership, Governance and Stakeholder Engagement',
      ],
    },
    {
      type: 'list',
      title: 'Professional Qualifications & Memberships',
      items: [
        'MSc – Environmental Health',
        'Postgraduate Diploma – Environmental Management',
        'CertIOSH – Certified Member of the Institution of Occupational Safety and Health',
        'IEMA/ISEP Membership – GradISEP',
      ],
    },
    {
      type: 'quote',
      text: 'Effective Health, Safety and Environmental management must go beyond meeting regulatory requirements. It should be embedded within everyday business operations, supported by strong leadership, competent people and effective management systems.',
      attribution: 'Opurum Okwu',
    },
    {
      type: 'prose',
      title: 'A Practical Approach to HSE Excellence',
      paragraphs: [
        'Through CKBHSE Limited, Opurum is committed to helping organisations of all sizes access professional HSE expertise, manage operational risks and develop practical solutions that deliver meaningful and sustainable improvements.',
        'His approach is collaborative, commercially aware and focused on achieving results that protect people while supporting business performance.',
      ],
    },
  ],
  cta: {
    title: 'Book a free 15-minute consultation',
    description:
      'Speak with CKBHSE about your organisation’s HSE requirements.',
    buttonLabel: 'Contact CKBHSE',
    buttonHref: '/contact',
  },
} satisfies CorporatePageContent;
