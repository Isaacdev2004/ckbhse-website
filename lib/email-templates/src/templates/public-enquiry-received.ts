import { renderDetail, renderParagraph, templateLayoutOptions, withLayout } from '../layout.js';
import {
  EmailTemplateKey,
  type PublicEnquiryReceivedData,
  type RenderedEmail,
} from '../types.js';

export function renderPublicEnquiryReceived(
  data: PublicEnquiryReceivedData,
): RenderedEmail {
  const name = data.recipientName ?? 'there';
  const subject = 'Thank you for contacting CKBHSE';
  const text = [
    `Hello ${name},`,
    '',
    'Thank you for submitting your consultation request. We have received your details and a member of the CKBHSE team will get back to you shortly.',
    '',
    `Service interest: ${data.serviceInterest}`,
    '',
    'If your matter is urgent, call us on 07454 957496 or email info@ckbhse.co.uk.',
    '',
    'CKBHSE Limited',
  ].join('\n');

  const bodyHtml = [
    renderParagraph(`Hello ${name},`),
    renderParagraph(
      'Thank you for submitting your consultation request. We have received your details and a member of the CKBHSE team will get back to you shortly.',
    ),
    renderDetail('Service interest', data.serviceInterest),
    renderParagraph(
      'If your matter is urgent, call us on 07454 957496 or email info@ckbhse.co.uk.',
    ),
  ].join('');

  return withLayout(subject, text, templateLayoutOptions(data, {
    title: 'Thank you',
    preheader: 'We have received your consultation request.',
    bodyHtml,
  }));
}

export const publicEnquiryReceivedKey = EmailTemplateKey.PublicEnquiryReceived;
