import type { SiteConfig } from '../schemas/pages.js';

export const siteConfigData = {
  brand: {
    name: 'CKBHSE Limited',
    tagline: 'Managing Risk. Protecting People. Supporting Business Excellence.',
    description:
      'Independent Health, Safety and Environmental consultancy providing practical advice, management support and flexible on-site and remote solutions across the UK.',
  },
  contact: {
    email: 'info@ckbhse.co.uk',
    phone: '07454 957496',
    phoneHref: 'tel:+447454957496',
    location:
      '11 Henley Street, Mataab Business Centre, Birmingham, England, B11 1JB',
  },
  cta: {
    label: 'Book Free Consultation',
    href: '/contact',
  },
  navigation: [
    {
      id: 'services',
      label: 'Services',
      href: '/services',
      children: [
        { label: 'All Services', href: '/services', available: true },
        {
          label: 'Health & Safety Management',
          href: '/services/health-safety/safety-management-systems',
          available: true,
        },
        {
          label: 'HSE Auditing & Consultancy',
          href: '/services/health-safety/health-safety-audits',
          available: true,
        },
        {
          label: 'ISO 45001 & ISO 14001',
          href: '/services/iso-management/iso-45001',
          available: true,
        },
        {
          label: 'Retained HSE Support',
          href: '/services/compliance-regulatory/competent-person-services',
          available: true,
        },
        {
          label: 'Facilities & Building Compliance',
          href: '/services/compliance-regulatory/facilities-building-compliance',
          available: true,
        },
      ],
    },
    {
      id: 'industries',
      label: 'Industries',
      href: '/industries',
      children: [
        { label: 'All Industries', href: '/industries', available: true },
        {
          label: 'Construction',
          href: '/industries/construction',
          available: true,
        },
        {
          label: 'Manufacturing',
          href: '/industries/manufacturing',
          available: true,
        },
        {
          label: 'Logistics & Transport',
          href: '/industries/logistics',
          available: true,
        },
        {
          label: 'Healthcare',
          href: '/industries/healthcare',
          available: true,
        },
      ],
    },
    {
      id: 'about',
      label: 'About',
      href: '/about',
      children: [
        { label: 'About CKBHSE', href: '/about', available: true },
        { label: 'Mission', href: '/about/mission', available: true },
        { label: 'Vision', href: '/about/vision', available: true },
        { label: 'Core Values', href: '/about/values', available: true },
        {
          label: 'Leadership',
          href: '/about/leadership',
          available: true,
        },
        {
          label: 'Why Choose CKBHSE',
          href: '/about/why-choose-us',
          available: true,
        },
        {
          label: 'Accreditations',
          href: '/about/accreditations',
          available: true,
        },
        { label: 'Partners', href: '/about/partners', available: true },
        {
          label: 'Corporate Governance',
          href: '/about/governance',
          available: true,
        },
        {
          label: 'Sustainability & ESG',
          href: '/about/sustainability',
          available: true,
        },
        {
          label: 'Health & Safety Commitment',
          href: '/about/health-safety-commitment',
          available: true,
        },
      ],
    },
    {
      id: 'company',
      label: 'Company',
      href: '/contact',
      children: [
        { label: 'Careers', href: '/careers', available: true },
        { label: 'Contact Us', href: '/contact', available: true },
        { label: 'Offices', href: '/about/offices', available: false },
      ],
    },
  ],
  footer: {
    blurb:
      'Independent Health, Safety and Environmental consultancy providing practical advice, management support and flexible on-site and remote solutions across the UK.',
    copyright: '© 2026 CKBHSE Limited. All rights reserved.',
    sections: [
      {
        id: 'services',
        title: 'Services',
        links: [
          { label: 'All Services', href: '/services', available: true },
          {
            label: 'Health & Safety Management',
            href: '/services/health-safety/safety-management-systems',
            available: true,
          },
          {
            label: 'HSE Auditing & Consultancy',
            href: '/services/health-safety/health-safety-audits',
            available: true,
          },
          {
            label: 'ISO 45001 & ISO 14001',
            href: '/services/iso-management/iso-45001',
            available: true,
          },
          {
            label: 'Retained HSE Support',
            href: '/services/compliance-regulatory/competent-person-services',
            available: true,
          },
          {
            label: 'Facilities & Building Compliance',
            href: '/services/compliance-regulatory/facilities-building-compliance',
            available: true,
          },
        ],
      },
      {
        id: 'industries',
        title: 'Industries',
        links: [
          { label: 'All Industries', href: '/industries', available: true },
          {
            label: 'Construction',
            href: '/industries/construction',
            available: true,
          },
          {
            label: 'Manufacturing',
            href: '/industries/manufacturing',
            available: true,
          },
          {
            label: 'Logistics & Transport',
            href: '/industries/logistics',
            available: true,
          },
          {
            label: 'Healthcare',
            href: '/industries/healthcare',
            available: true,
          },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { label: 'About Us', href: '/about', available: true },
          {
            label: 'Leadership',
            href: '/about/leadership',
            available: true,
          },
          {
            label: 'Why Choose CKBHSE',
            href: '/about/why-choose-us',
            available: true,
          },
          { label: 'Careers', href: '/careers', available: true },
          { label: 'Contact', href: '/contact', available: true },
          { label: 'FAQ', href: '/faq', available: true },
        ],
      },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy-policy', available: true },
      { label: 'Cookie Policy', href: '/cookie-policy', available: true },
      {
        label: 'Terms & Conditions',
        href: '/terms-conditions',
        available: true,
      },
    ],
    utility: [{ label: 'FAQ', href: '/faq', available: true }],
    accreditations: [],
    social: [],
  },
} satisfies SiteConfig;
