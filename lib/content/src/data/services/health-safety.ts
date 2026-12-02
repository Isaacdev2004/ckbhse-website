import { benefit, defineService } from './helpers.js';

export const healthSafetyServices = [
  defineService({
    slug: 'health-safety-audits',
    category: 'health-safety',
    title: 'HSE Auditing & Consultancy',
    subtitle:
      'Independent Assessment. Clear Recommendations. Measurable Improvement.',
    icon: 'Shield',
    summary:
      'Independent compliance audits, workplace inspections, management system reviews and practical improvement recommendations.',
    overview: [
      'Our HSE auditing and consultancy services provide an independent assessment of your workplace, management arrangements and compliance position.',
      'We combine structured audits, inspections and management system reviews with clear recommendations that support measurable improvement.',
    ],
    objectives: [
      'Health and safety compliance audits',
      'Environmental compliance audits',
      'Workplace inspections',
      'HSE management system audits',
      'ISO gap assessments',
      'Contractor compliance reviews',
      'Legal compliance assessments',
      'HSE performance reviews',
      'Corrective action planning',
      'Management reporting',
    ],
    keyBenefits: [
      benefit(
        'ShieldCheck',
        'Regulatory Confidence',
        'Demonstrate due diligence to regulators, clients, and insurers.',
      ),
      benefit(
        'Eye',
        'Independent Assurance',
        'Objective assessment from qualified HSE consultants.',
      ),
      benefit(
        'ClipboardList',
        'Actionable Reporting',
        'Prioritised findings mapped to risk and compliance impact.',
      ),
    ],
    industrySlugs: ['construction', 'manufacturing', 'logistics', 'healthcare'],
    regulations: [
      'Health and Safety at Work etc. Act 1974',
      'Management of Health and Safety at Work Regulations 1999',
      'Workplace (Health, Safety and Welfare) Regulations 1992',
    ],
    featured: true,
    relatedServices: [
      { category: 'health-safety', slug: 'workplace-inspections' },
      { category: 'compliance-regulatory', slug: 'compliance-audits' },
    ],
    keywords: [
      'HSE auditing',
      'health and safety audit',
      'HSE consultancy',
      'workplace compliance',
    ],
  }),
  defineService({
    slug: 'risk-assessments',
    category: 'health-safety',
    title: 'Risk Assessments & Method Statements',
    subtitle:
      'Identifying Hazards. Controlling Risks. Promoting Safe Working.',
    icon: 'FileCheck',
    summary:
      'Practical risk assessments, method statements and safe systems of work tailored to your operational activities.',
    overview: [
      'We deliver general, task-specific and specialist risk assessments that reflect how work is actually performed.',
      'Method statements and safe systems of work support your teams with clear, practical controls that promote safe working.',
    ],
    objectives: [
      'General workplace risk assessments',
      'Task-specific risk assessments',
      'COSHH assessments',
      'Manual handling assessments',
      'Fire risk assessment support',
      'DSE assessments',
      'Method statements',
      'Safe systems of work',
      'Operational risk reviews',
      'Review of existing controls',
    ],
    keyBenefits: [
      benefit(
        'FileCheck',
        'Defensible Documentation',
        'Assessments suitable for HSE, client, and insurer scrutiny.',
      ),
      benefit(
        'Users',
        'Worker Engagement',
        'Practical assessments developed with those who do the work.',
      ),
      benefit(
        'Clock',
        'Fast Turnaround',
        'Critical assessments and method statements delivered within agreed timelines.',
      ),
    ],
    industrySlugs: ['construction', 'manufacturing', 'logistics', 'oil-gas'],
    regulations: [
      'Management of Health and Safety at Work Regulations 1999',
      'Construction (Design and Management) Regulations 2015',
      'Provision and Use of Work Equipment Regulations 1998',
    ],
    featured: true,
    relatedServices: [
      { category: 'health-safety', slug: 'cdm-consultancy' },
      { category: 'health-safety', slug: 'safety-policies-procedures' },
    ],
  }),
  defineService({
    slug: 'workplace-inspections',
    category: 'health-safety',
    title: 'Workplace Inspections',
    subtitle:
      'Scheduled and ad-hoc site inspections to monitor safety performance and maintain compliance.',
    icon: 'Eye',
    summary:
      'Regular workplace inspections identifying hazards, verifying controls, and driving continuous improvement across your sites.',
    overview: [
      'Our consultants conduct structured inspections using agreed checklists aligned to your hazards and regulatory profile.',
      'Inspection programmes can be standalone or integrated with retained advisory and audit services.',
    ],
    objectives: [
      'Verify implementation of risk controls and safe systems of work',
      'Identify emerging hazards and non-conformances promptly',
      'Track closure of corrective actions over time',
      'Support safety culture through visible leadership and feedback',
    ],
    keyBenefits: [
      benefit(
        'Eye',
        'Proactive Monitoring',
        'Identify issues before they become incidents or enforcement actions.',
      ),
      benefit(
        'TrendingUp',
        'Performance Tracking',
        'Trend analysis across sites and business units.',
      ),
      benefit(
        'Handshake',
        'Retainer Integration',
        'Seamlessly combined with ongoing advisory support.',
      ),
    ],
    industrySlugs: ['construction', 'manufacturing', 'retail', 'healthcare'],
    regulations: [
      'Health and Safety at Work etc. Act 1974',
      'Management of Health and Safety at Work Regulations 1999',
    ],
    relatedServices: [
      { category: 'health-safety', slug: 'health-safety-audits' },
    ],
  }),
  defineService({
    slug: 'accident-investigation',
    category: 'health-safety',
    title: 'Incident Investigation & Root Cause Analysis',
    subtitle: 'Learning From Incidents. Preventing Recurrence.',
    icon: 'AlertCircle',
    summary:
      'Structured incident investigations, root cause analysis and corrective action planning to prevent recurrence and improve safety performance.',
    overview: [
      'When incidents occur, structured investigation is essential to protect people, demonstrate due diligence and prevent recurrence.',
      'We apply recognised investigation techniques to establish root causes and recommend practical corrective and preventive actions.',
    ],
    objectives: [
      'Workplace incident investigations',
      'Near-miss investigations',
      'Root cause analysis',
      'Incident trend reviews',
      'Corrective and preventive action planning',
      'Investigation reports',
      'Management improvement recommendations',
      'Review of existing risk controls',
    ],
    keyBenefits: [
      benefit(
        'AlertTriangle',
        'Rapid Response',
        'Critical incident mobilisation within agreed SLA.',
      ),
      benefit(
        'Scale',
        'Legal Alignment',
        'Investigation approach suitable for potential enforcement or claims.',
      ),
      benefit(
        'Shield',
        'Prevention Focus',
        'Recommendations designed to prevent recurrence, not just close findings.',
      ),
    ],
    industrySlugs: ['construction', 'manufacturing', 'logistics', 'oil-gas'],
    regulations: [
      'Reporting of Injuries, Diseases and Dangerous Occurrences Regulations 2013',
      'Health and Safety at Work etc. Act 1974',
    ],
    timeline: 'Initial response: 24–48 hours; full report: 1–3 weeks',
    relatedServices: [
      { category: 'health-safety', slug: 'health-safety-audits' },
      { category: 'business-risk', slug: 'crisis-management' },
    ],
  }),
  defineService({
    slug: 'safety-management-systems',
    category: 'health-safety',
    title: 'Health & Safety Management',
    subtitle:
      'Protecting Your Workforce. Strengthening Your Safety Management.',
    icon: 'ClipboardList',
    summary:
      'Practical health and safety advice, management systems, policies, procedures and compliance support to help protect your workforce and meet legal responsibilities.',
    overview: [
      'We help organisations strengthen health and safety management through practical advice, clear policies and effective management systems.',
      'Support is tailored to your size, risk profile and operational needs — from foundational compliance through to stronger safety leadership.',
    ],
    objectives: [
      'Policy development and review',
      'Management systems',
      'Regulatory compliance assessments',
      'Workplace risk assessments',
      'Safe systems of work',
      'Method statements',
      'Contractor health and safety management',
      'Workplace inspections',
      'Management advice',
      'Safety leadership',
    ],
    keyBenefits: [
      benefit(
        'ClipboardList',
        'Structured Approach',
        'Clear framework for managing safety across the organisation.',
      ),
      benefit(
        'Award',
        'Compliance Confidence',
        'Practical arrangements that support legal duties and audit readiness.',
      ),
      benefit(
        'Users',
        'Culture Enablement',
        'Systems and advice that support behaviour and leadership, not just paperwork.',
      ),
    ],
    industrySlugs: ['manufacturing', 'construction', 'healthcare', 'retail'],
    regulations: [
      'ISO 45001:2018 Occupational Health and Safety Management Systems',
      'Health and Safety at Work etc. Act 1974',
    ],
    featured: true,
    relatedServices: [
      { category: 'iso-management', slug: 'iso-45001' },
      { category: 'health-safety', slug: 'safety-policies-procedures' },
    ],
  }),
  defineService({
    slug: 'cdm-consultancy',
    category: 'health-safety',
    title: 'CDM Consultancy',
    subtitle:
      'Supporting Safe Construction Projects and Effective Compliance.',
    icon: 'Building2',
    summary:
      'Support with Construction (Design and Management) Regulations 2015, including client duties, project arrangements and contractor coordination.',
    overview: [
      'Construction projects require clear CDM arrangements, competent duty holder support and robust documentation.',
      'We support clients, principal contractors and contractors with practical CDM 2015 compliance, including PCI and CPP reviews, construction risk management and contractor coordination.',
    ],
    objectives: [
      'CDM 2015 client duties support',
      'Pre-construction information (PCI) reviews',
      'Construction phase plan (CPP) reviews',
      'Principal contractor and contractor support',
      'Construction risk management',
      'Contractor coordination',
      'Documentation reviews',
      'CDM compliance assessments',
    ],
    keyBenefits: [
      benefit(
        'Building2',
        'Construction Expertise',
        'Consultants with live site and CDM experience.',
      ),
      benefit(
        'FileCheck',
        'Documentation Support',
        'PCI, CPP, and H&S file development and review.',
      ),
      benefit(
        'ShieldCheck',
        'Client Assurance',
        'Defensible CDM compliance for developers and contractors.',
      ),
    ],
    industrySlugs: ['construction'],
    regulations: ['Construction (Design and Management) Regulations 2015'],
    featured: true,
    relatedServices: [
      { category: 'health-safety', slug: 'risk-assessments' },
      { category: 'compliance-regulatory', slug: 'contractor-management' },
    ],
  }),
  defineService({
    slug: 'fire-risk-assessments',
    category: 'health-safety',
    title: 'Fire Risk Assessments',
    subtitle:
      'Compliant fire risk assessments under the Regulatory Reform (Fire Safety) Order 2005.',
    icon: 'Flame',
    summary:
      'Fire risk assessments, emergency planning support, and fire safety management guidance for UK workplaces.',
    overview: [
      'Responsible persons must ensure suitable fire risk assessments are in place. We deliver assessments proportionate to your premises and occupancy.',
      'Reports include clear action plans for fire prevention, protection, and emergency arrangements.',
    ],
    objectives: [
      'Identify fire hazards and people at risk',
      'Evaluate existing fire precautions and emergency plans',
      'Recommend proportionate improvements and maintenance regimes',
      'Support fire warden training and drill programmes',
    ],
    keyBenefits: [
      benefit(
        'Flame',
        'FRA Expertise',
        'Assessments by competent fire safety consultants.',
      ),
      benefit(
        'Shield',
        'Compliance Assurance',
        'Aligned to RRFSO 2005 and current guidance.',
      ),
      benefit(
        'Users',
        'Occupant Safety',
        'Practical improvements protecting people and property.',
      ),
    ],
    industrySlugs: ['retail', 'healthcare', 'manufacturing', 'construction'],
    regulations: [
      'Regulatory Reform (Fire Safety) Order 2005',
      'Fire Safety Act 2021',
    ],
    relatedServices: [
      { category: 'health-safety', slug: 'workplace-inspections' },
      { category: 'compliance-regulatory', slug: 'competent-person-services' },
    ],
    relatedTraining: [
      {
        slug: 'fire-warden',
        title: 'Fire Warden Training',
        href: '/training/health-safety/fire-warden',
      },
    ],
  }),
  defineService({
    slug: 'safety-policies-procedures',
    category: 'health-safety',
    title: 'Safety Policies & Procedures',
    subtitle:
      'Development and review of health and safety policies, procedures, and safe systems of work.',
    icon: 'BookOpen',
    summary:
      'Clear, compliant safety documentation tailored to your operations — from policy statements to detailed procedures.',
    overview: [
      'Effective documentation underpins safety culture and regulatory compliance. We develop policies that reflect how your organisation actually works.',
      'Documentation is reviewed for legal alignment, usability, and integration with your management system.',
    ],
    objectives: [
      'Draft or revise health and safety policy statements',
      'Develop procedures for high-risk and routine activities',
      'Ensure documentation reflects legal and best practice requirements',
      'Support communication and training roll-out',
    ],
    keyBenefits: [
      benefit(
        'BookOpen',
        'Clear Documentation',
        'Policies your teams can understand and apply.',
      ),
      benefit(
        'Scale',
        'Legal Alignment',
        'Content reviewed against current UK legislation.',
      ),
      benefit(
        'Lightbulb',
        'Practical Focus',
        'Procedures designed for operational use, not shelf-ware.',
      ),
    ],
    industrySlugs: ['manufacturing', 'logistics', 'healthcare', 'retail'],
    regulations: [
      'Health and Safety at Work etc. Act 1974',
      'Management of Health and Safety at Work Regulations 1999',
    ],
    relatedServices: [
      { category: 'compliance-regulatory', slug: 'policy-development' },
      { category: 'health-safety', slug: 'safety-management-systems' },
    ],
  }),
];
