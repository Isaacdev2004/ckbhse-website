import { renderDetail, renderParagraph, templateLayoutOptions, withLayout } from '../layout.js';
import {
  EmailTemplateKey,
  type InternalNewEnquiryData,
  type RenderedEmail,
} from '../types.js';

export function renderInternalNewEnquiry(data: InternalNewEnquiryData): RenderedEmail {
  const subject = `New website enquiry — ${data.contactName}`;
  const phone =
    data.phone !== null && data.phone !== undefined && data.phone !== ''
      ? data.phone
      : 'Not provided';
  const company =
    data.company !== null && data.company !== undefined && data.company !== ''
      ? data.company
      : 'Not provided';

  const text = [
    'A new consultation request has been submitted on the public website.',
    '',
    `Name: ${data.contactName}`,
    `Email: ${data.email}`,
    `Phone: ${phone}`,
    `Company: ${company}`,
    `Service interest: ${data.serviceInterest}`,
    '',
    'Message:',
    data.message,
    '',
    `Review in portal: ${data.portalUrl}`,
  ].join('\n');

  const bodyHtml = [
    renderParagraph(
      'A new consultation request has been submitted on the public website.',
    ),
    renderDetail('Name', data.contactName),
    renderDetail('Email', data.email),
    renderDetail('Phone', phone),
    renderDetail('Company', company),
    renderDetail('Service interest', data.serviceInterest),
    renderParagraph(`Message: ${data.message}`),
  ].join('');

  return withLayout(subject, text, templateLayoutOptions(data, {
    title: 'New consultation request',
    preheader: `${data.contactName} submitted an enquiry.`,
    bodyHtml,
    cta: { label: 'Open in CRM', href: data.portalUrl },
  }));
}

export const internalNewEnquiryKey = EmailTemplateKey.InternalNewEnquiry;
