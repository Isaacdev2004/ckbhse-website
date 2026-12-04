import { AppError } from '../errors/index.js';
import {
  assertValidEmailMessage,
  type EmailAddress,
  type EmailMessage,
  type EmailProvider,
  type EmailSendResult,
} from './index.js';

export interface ResendEmailProviderConfig {
  readonly apiKey: string;
  readonly from: EmailAddress;
  readonly apiBaseUrl?: string;
}

interface ResendSuccessResponse {
  readonly id?: string;
}

function formatAddress(address: EmailAddress): string {
  return address.name === undefined
    ? address.email
    : `${address.name} <${address.email}>`;
}

function formatAddressList(
  addresses: readonly EmailAddress[] | undefined,
): string[] | undefined {
  if (addresses === undefined || addresses.length === 0) {
    return undefined;
  }
  return addresses.map(formatAddress);
}

/**
 * Production email adapter using Resend's HTTPS API.
 *
 * Prefer this over SMTP on hosts (including Render free tiers) that block
 * outbound ports 25/465/587.
 */
export class ResendEmailProvider implements EmailProvider {
  readonly name = 'resend';

  private readonly apiKey: string;
  private readonly from: EmailAddress;
  private readonly apiBaseUrl: string;

  constructor(config: ResendEmailProviderConfig) {
    this.apiKey = config.apiKey;
    this.from = config.from;
    this.apiBaseUrl = (config.apiBaseUrl ?? 'https://api.resend.com').replace(
      /\/+$/,
      '',
    );
  }

  async send(message: EmailMessage): Promise<EmailSendResult> {
    assertValidEmailMessage(message);

    const from = message.from ?? this.from;
    const payload = {
      from: formatAddress(from),
      to: message.to.map(formatAddress),
      subject: message.subject,
      text: message.text,
      ...(message.html !== undefined ? { html: message.html } : {}),
      ...(formatAddressList(message.cc) !== undefined
        ? { cc: formatAddressList(message.cc) }
        : {}),
      ...(formatAddressList(message.bcc) !== undefined
        ? { bcc: formatAddressList(message.bcc) }
        : {}),
      ...(message.replyTo !== undefined
        ? { reply_to: formatAddress(message.replyTo) }
        : {}),
      ...(message.tags !== undefined
        ? {
            tags: Object.entries(message.tags).map(([name, value]) => ({
              name,
              value,
            })),
          }
        : {}),
    };

    let response: Response;
    try {
      response = await fetch(`${this.apiBaseUrl}/emails`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          ...(message.idempotencyKey !== undefined
            ? { 'Idempotency-Key': message.idempotencyKey }
            : {}),
        },
        body: JSON.stringify(payload),
      });
    } catch {
      throw AppError.serviceUnavailable('Email provider is unavailable');
    }

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      if (response.status === 401 || response.status === 403) {
        throw AppError.serviceUnavailable(
          'Email provider rejected the API credentials',
        );
      }
      if (response.status >= 500) {
        throw AppError.serviceUnavailable('Email provider is unavailable');
      }
      throw AppError.internal(
        `Resend rejected the message (${response.status})${
          detail ? `: ${detail.slice(0, 200)}` : ''
        }`,
      );
    }

    const body = (await response.json().catch(() => ({}))) as ResendSuccessResponse;
    const accepted = message.to.map((recipient) => recipient.email);

    return {
      providerMessageId:
        typeof body.id === 'string' && body.id.length > 0
          ? body.id
          : `resend-${Date.now()}`,
      accepted,
      rejected: [],
    };
  }
}
