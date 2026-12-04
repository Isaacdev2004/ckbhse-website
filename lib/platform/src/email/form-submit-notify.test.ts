import { afterEach, describe, expect, it, vi } from 'vitest';
import { notifyEnquiryViaFormSubmit } from './form-submit-notify.js';

describe('notifyEnquiryViaFormSubmit', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('posts enquiry details and autoresponse to FormSubmit', async () => {
    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const result = await notifyEnquiryViaFormSubmit({
      supportEmail: 'info@ckbhse.co.uk',
      contactName: 'Alex Morgan',
      email: 'alex@example.com',
      phone: '07454 957496',
      company: 'Example Ltd',
      serviceInterest: 'ISO 45001',
      message: 'Need retained support.',
      autoresponse: 'Thank you for contacting CKBHSE.',
    });

    expect(result.success).toBe(true);
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(
      'https://formsubmit.co/ajax/info%40ckbhse.co.uk',
    );
    expect(init?.method).toBe('POST');
    const body = JSON.parse(String(init?.body)) as Record<string, string>;
    expect(body.email).toBe('alex@example.com');
    expect(body.company).toBe('Example Ltd');
    expect(body._autoresponse).toContain('Thank you');
  });
});
