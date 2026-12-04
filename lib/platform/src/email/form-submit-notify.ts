import { AppError } from '../errors/index.js';

export interface FormSubmitEnquiryNotifyInput {
  readonly supportEmail: string;
  readonly contactName: string;
  readonly email: string;
  readonly phone?: string | null;
  readonly company?: string | null;
  readonly serviceInterest: string;
  readonly message: string;
  readonly autoresponse: string;
  readonly subject?: string;
  readonly apiBaseUrl?: string;
}

export interface FormSubmitEnquiryNotifyResult {
  readonly success: boolean;
  readonly providerMessageId: string;
}

/**
 * Delivers a contact enquiry to the business inbox and a thank-you auto-response
 * to the visitor via FormSubmit's HTTPS endpoint.
 *
 * Used as a production fallback when Resend/SMTP is not configured. The first
 * delivery to a new inbox requires the owner to confirm via FormSubmit's
 * activation email.
 */
export async function notifyEnquiryViaFormSubmit(
  input: FormSubmitEnquiryNotifyInput,
): Promise<FormSubmitEnquiryNotifyResult> {
  const apiBaseUrl = (
    input.apiBaseUrl ?? 'https://formsubmit.co/ajax'
  ).replace(/\/+$/, '');
  const endpoint = `${apiBaseUrl}/${encodeURIComponent(input.supportEmail)}`;

  const payload: Record<string, string> = {
    name: input.contactName,
    email: input.email,
    serviceInterest: input.serviceInterest,
    message: input.message,
    _subject:
      input.subject ?? `New website enquiry — ${input.contactName}`,
    _template: 'table',
    _captcha: 'false',
    _autoresponse: input.autoresponse,
  };

  if (input.phone !== null && input.phone !== undefined && input.phone !== '') {
    payload.phone = input.phone;
  }
  if (
    input.company !== null &&
    input.company !== undefined &&
    input.company !== ''
  ) {
    payload.company = input.company;
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw AppError.serviceUnavailable('Enquiry email delivery is unavailable');
  }

  const raw = await response.text().catch(() => '');
  if (!response.ok) {
    throw AppError.serviceUnavailable(
      `Enquiry email delivery failed (${response.status})${
        raw ? `: ${raw.slice(0, 200)}` : ''
      }`,
    );
  }

  return {
    success: true,
    providerMessageId: `formsubmit-${Date.now()}`,
  };
}
