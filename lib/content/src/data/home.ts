import type { HomePageContent } from '../schemas/pages.js';

export const homePageData = {
  seo: {
    title: 'CKBHSE Limited — Health, Safety & Environmental Consultancy',
    description:
      'Professional Health, Safety and Environmental consultancy helping organisations achieve compliance, strengthen operational performance and create safer, more sustainable workplaces.',
  },
  hero: {
    badge: 'Health, Safety & Environmental Consultancy',
    title: 'Managing Risk. Protecting People.',
    titleHighlight: 'Supporting Business Excellence.',
    description:
      'Professional Health, Safety and Environmental consultancy services designed to help organisations achieve compliance, strengthen operational performance and create safer, more sustainable working environments. We partner with businesses of all sizes — from SMEs to large, complex organisations — providing practical expertise and tailored solutions on-site and remotely.',
  },
  stats: [
    { icon: 'Shield', value: 'HSE', label: 'Consultancy Focus' },
    { icon: 'Users', value: 'SME+', label: 'Businesses Supported' },
    { icon: 'Building2', value: 'Multi', label: 'Sector Experience' },
    { icon: 'Handshake', value: 'Flexible', label: 'Engagement Models' },
  ],
  coreServices: [
    {
      icon: 'Shield',
      title: 'Health & Safety Management',
      description:
        'Practical health and safety advice, management systems, policies, procedures and compliance support to help protect your workforce and meet legal responsibilities.',
    },
    {
      icon: 'Leaf',
      title: 'Environmental Management',
      description:
        'Environmental compliance, environmental management systems and support to improve environmental performance and sustainability.',
    },
    {
      icon: 'Award',
      title: 'ISO 45001 & ISO 14001',
      description:
        'Management system development, implementation support, gap assessments, internal auditing and certification readiness.',
    },
    {
      icon: 'Building2',
      title: 'Facilities & Building Compliance',
      description:
        'Support with facilities management, statutory compliance, building safety, maintenance oversight and infrastructure-related responsibilities.',
    },
    {
      icon: 'FileCheck',
      title: 'HSE Auditing & Consultancy',
      description:
        'Independent compliance audits, workplace inspections, management system reviews and practical improvement recommendations.',
    },
    {
      icon: 'ShieldCheck',
      title: 'CDM Consultancy',
      description:
        'Support with Construction (Design and Management) Regulations 2015, including client duties, project arrangements and contractor coordination.',
    },
    {
      icon: 'ClipboardList',
      title: 'Risk Assessments & Method Statements',
      description:
        'Practical risk assessments, method statements and safe systems of work tailored to your operational activities.',
    },
    {
      icon: 'AlertTriangle',
      title: 'Incident Investigation',
      description:
        'Structured incident investigations, root cause analysis and corrective action planning to prevent recurrence and improve safety performance.',
    },
    {
      icon: 'Handshake',
      title: 'Retained HSE Support',
      description:
        'Ongoing professional HSE support through flexible consultancy arrangements — specialist expertise without a full-time in-house resource.',
    },
  ],
  industries: [
    {
      icon: 'Factory',
      name: 'Manufacturing & Engineering',
      description: 'Operational risk, compliance and management systems',
    },
    {
      icon: 'Target',
      name: 'Aerospace',
      description: 'Complex industrial HSE and facilities support',
    },
    {
      icon: 'Building2',
      name: 'Construction & Infrastructure',
      description: 'CDM, contractor coordination and project HSE',
    },
    {
      icon: 'Building',
      name: 'Facilities Management',
      description: 'Building compliance and statutory oversight',
    },
    {
      icon: 'Truck',
      name: 'Warehousing & Logistics',
      description: 'Workplace safety and operational risk control',
    },
    {
      icon: 'Flame',
      name: 'Oil & Gas',
      description: 'Process safety, compliance and high-hazard risk management',
    },
    {
      icon: 'Briefcase',
      name: 'Commercial Organisations',
      description: 'Proportionate HSE arrangements for growing businesses',
    },
  ],
  trustSignals: [
    'Practical, commercially aware HSE support',
    'On-site and remote consultancy',
    'Flexible one-off, project and retained arrangements',
    'Proportionate solutions for SMEs and larger organisations',
    'Evidence-based auditing and improvement',
    'Registered in England and Wales',
  ],
  sections: {
    services: {
      title: 'Comprehensive HSE Consultancy & Management Support',
      description:
        'We provide a comprehensive range of services, tailored to your organisation’s needs — from one-off compliance assessments to ongoing HSE management.',
    },
    industries: {
      title: 'Supporting Businesses Across Different Sectors',
      description:
        'We work with SMEs, growing businesses and larger organisations across manufacturing, aerospace, construction, facilities management, warehousing and logistics, oil and gas, and commercial sectors.',
    },
    training: {
      title: 'The Right Level of Support for Your Business',
      description:
        'Flexible arrangements designed around your requirements — one-off consultancy, project-based support, retained HSE arrangements, and on-site or remote delivery.',
    },
    finalCta: {
      title: 'Let’s Talk About Your HSE Requirements.',
      description:
        'Whether you need help with a specific compliance challenge or are looking for a long-term HSE consultancy partner, book your free 15-minute initial consultation.',
    },
  },
} satisfies HomePageContent;
