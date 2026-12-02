import type { ServicesHubPageContent } from '../../schemas/services.js';
import { SERVICE_CATEGORY_LABELS } from '../../schemas/services.js';
import type { ServiceCategoryId } from '../../schemas/services.js';

const categoryDescriptions: Record<ServiceCategoryId, string> = {
  'health-safety':
    'Health and safety management, audits, risk assessments, CDM, incident investigation and safe systems of work.',
  environmental:
    'Environmental compliance, environmental management systems and support to improve environmental performance.',
  'occupational-health':
    'Workplace health, wellbeing, health surveillance and occupational hygiene support.',
  'iso-management':
    'ISO 45001 and ISO 14001 development, gap assessments, internal audits and certification readiness.',
  'compliance-regulatory':
    'Legal compliance, facilities and building compliance, contractor management and retained HSE support.',
  'business-risk':
    'Operational risk, governance and wider business risk consultancy where HSE and operational performance meet.',
};

export const servicesHubPageData = {
  seo: {
    title: 'Our Services | Health, Safety & Environmental Consultancy | CKBHSE',
    description:
      'Comprehensive HSE consultancy from health and safety management and environmental compliance to ISO systems, CDM, auditing, risk assessments and retained support.',
  },
  hero: {
    badge: 'Our Services',
    title: 'Comprehensive Health, Safety & Environmental Consultancy',
    description:
      'CKBHSE provides a comprehensive range of consultancy services to help organisations manage their health, safety and environmental responsibilities — from individual compliance assignments to ongoing retained consultancy, on-site and remotely.',
  },
  categories: (
    Object.entries(SERVICE_CATEGORY_LABELS) as [ServiceCategoryId, string][]
  ).map(([id, label]) => ({
    id,
    label,
    description: categoryDescriptions[id],
  })),
  industryFilters: [
    { id: 'construction', label: 'Construction' },
    { id: 'manufacturing', label: 'Manufacturing' },
    { id: 'logistics', label: 'Logistics & Transport' },
    { id: 'oil-gas', label: 'Oil & Gas' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'retail', label: 'Retail & Commercial' },
  ],
  featuredServices: [
    { category: 'health-safety', slug: 'safety-management-systems' },
    { category: 'environmental', slug: 'environmental-compliance' },
    { category: 'iso-management', slug: 'iso-45001' },
    { category: 'iso-management', slug: 'iso-14001' },
    { category: 'health-safety', slug: 'health-safety-audits' },
    { category: 'health-safety', slug: 'cdm-consultancy' },
    { category: 'health-safety', slug: 'risk-assessments' },
    { category: 'health-safety', slug: 'accident-investigation' },
    { category: 'compliance-regulatory', slug: 'competent-person-services' },
    {
      category: 'compliance-regulatory',
      slug: 'facilities-building-compliance',
    },
  ],
  overview: {
    title: 'Consultancy That Fits Your Business',
    paragraphs: [
      'From individual compliance assignments to ongoing retained consultancy arrangements, we deliver tailored solutions that reflect your organisation’s operational requirements, industry and risk profile.',
      'Our services are available on-site and remotely, providing flexible access to professional HSE expertise for SMEs, growing businesses and larger organisations.',
    ],
  },
  whyChoose: {
    title: 'Experience You Can Rely On. Solutions That Work.',
    description:
      'Effective HSE management requires practical experience, sound judgement and an understanding of how businesses operate.',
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
          'Balancing compliance, safety and business performance.',
      },
      {
        icon: 'Handshake',
        title: 'Flexible Engagement',
        description:
          'Support tailored to your organisation — individual services or an ongoing consultancy partner.',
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
  methodology: {
    title: 'Flexible Ways to Work With Us',
    description:
      'Organisations require different levels of support at different stages of their development.',
    steps: [
      {
        step: '01',
        title: 'One-Off Assignments',
        description:
          'Audits, risk assessments, incident investigations and compliance reviews.',
      },
      {
        step: '02',
        title: 'Project-Based Consultancy',
        description:
          'Defined projects, construction activities, management system development and operational improvements.',
      },
      {
        step: '03',
        title: 'Retained Consultancy',
        description:
          'An ongoing HSE partner providing regular professional advice and management support.',
      },
      {
        step: '04',
        title: 'On-Site & Remote Delivery',
        description:
          'Workplace visits, operational assessments, virtual meetings, documentation reviews and remote consultancy.',
      },
    ],
  },
  engagementProcess: {
    title: 'How to engage CKBHSE',
    steps: [
      {
        title: 'Book a free 15-minute consultation',
        description:
          'Contact us to discuss your requirements. We aim to respond within one working day.',
      },
      {
        title: 'Define the right scope',
        description:
          'We recommend an appropriate scope of work based on your organisation, risk profile and desired outcomes.',
      },
      {
        title: 'Receive a clear proposal',
        description:
          'Transparent deliverables, timeline and investment before work begins.',
      },
      {
        title: 'Deliver and review',
        description:
          'Practical support, clear recommendations and optional ongoing arrangements.',
      },
    ],
  },
  faqs: [
    {
      question: 'What industries do you support?',
      answer:
        'We work with SMEs, growing businesses and larger organisations across manufacturing and engineering, aerospace, construction and infrastructure, industrial and process operations, facilities management, warehousing and logistics, and commercial organisations.',
    },
    {
      question: 'Do you offer retained HSE support?',
      answer:
        'Yes. Retained consultancy provides ongoing professional HSE support through an agreed arrangement — a flexible alternative to full-time in-house resource.',
    },
    {
      question: 'Can you support ISO 45001 and ISO 14001?',
      answer:
        'Yes. We support gap assessments, management system development, implementation, internal audit support, management review preparation and certification readiness.',
    },
    {
      question: 'How do we get started?',
      answer:
        'Book your free 15-minute initial consultation via our contact page or call us. We will discuss your requirements and recommend an appropriate next step.',
    },
  ],
  retainerCta: {
    title: 'Let’s Discuss How We Can Support Your Organisation',
    description:
      'Whether you are a small business looking to establish effective HSE arrangements or a large organisation seeking specialist expertise, book your free 15-minute initial consultation.',
    buttonLabel: 'Contact Us',
    buttonHref: '/contact',
  },
} satisfies ServicesHubPageContent;
