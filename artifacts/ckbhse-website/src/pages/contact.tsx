import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'wouter';
import { submitContactEnquiry } from '@workspace/api-client-react';
import { Button } from '@workspace/ui/components/button';
import { Input } from '@workspace/ui/components/input';
import { Textarea } from '@workspace/ui/components/textarea';
import { Label } from '@workspace/ui/components/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@workspace/ui/components/select';
import { SectionReveal } from '@/components/section-reveal';
import { PageShell } from '@/components/page-shell';
import { PageContainer } from '@/components/page-container';
import { contentLoader } from '@/lib/content';
import heroConsulting from '@/assets/hero-consulting.jpg';

interface ContactFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  serviceInterest: string;
  message: string;
}

const initialFormState: ContactFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  serviceInterest: '',
  message: '',
};

function fieldLabel(label: string, required: boolean) {
  return required ? `${label} *` : label;
}

export default function Contact() {
  const content = contentLoader.getContactPage();
  const siteConfig = contentLoader.getSiteConfig();
  const fields = content.form.fields;
  const [form, setForm] = useState<ContactFormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const updateField =
    (field: keyof ContactFormState) =>
    (value: string) => {
      setForm((current) => ({ ...current, [field]: value }));
    };

  const openMailtoEnquiry = (selectedService: string) => {
    const lines = [
      `Name: ${form.firstName} ${form.lastName}`,
      `Email: ${form.email}`,
      form.phone ? `Telephone: ${form.phone}` : null,
      `Company: ${form.company}`,
      `How can we help: ${selectedService}`,
      '',
      'Requirements:',
      form.message,
    ].filter(Boolean);

    const subject = encodeURIComponent(
      `Free consultation request — ${form.company}`,
    );
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const selectedService =
      content.form.serviceOptions.find(
        (option) => option.value === form.serviceInterest,
      )?.label ?? form.serviceInterest;

    try {
      await submitContactEnquiry({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        ...(form.phone ? { phone: form.phone } : {}),
        company: form.company,
        serviceInterest: selectedService,
        message: form.message,
      });
      setSubmitted(true);
      setForm(initialFormState);
      setTimeout(() => setSubmitted(false), 12000);
    } catch {
      setErrorMessage(
        `We could not send your request automatically. Please email ${siteConfig.contact.email} or call ${siteConfig.contact.phone}, or use the button below to open your email app.`,
      );
      openMailtoEnquiry(selectedService);
    } finally {
      setSubmitting(false);
    }
  };

  const [disclaimerBefore, disclaimerAfter] =
    content.form.disclaimer.split('Privacy Notice');

  return (
    <PageShell seo={content.seo} path="/contact" withNavOffset={false}>
      <section className="page-hero py-28 md:py-32">
        <div className="absolute inset-0 z-0">
          <img
            src={heroConsulting}
            alt="CKBHSE consultation discussion"
            className="h-full w-full object-cover opacity-25"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2447] via-[#0b2447]/88 to-[#0b2447]/6" />
        </div>
        <PageContainer className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
            className="max-w-4xl"
          >
            {content.hero.badge ? (
              <p className="section-kicker text-cyan-300/90 mb-5">
                {content.hero.badge}
              </p>
            ) : (
              <p className="section-kicker text-cyan-300/90 mb-5">Contact</p>
            )}
            <h1
              id="page-title"
              tabIndex={-1}
              className="font-display font-bold text-5xl md:text-6xl lg:text-[4.25rem] tracking-tight mb-6 outline-none"
            >
              {content.hero.title}
            </h1>
            <p className="text-lg md:text-xl text-secondary-foreground/85 leading-relaxed max-w-3xl">
              {content.hero.description}
            </p>
          </motion.div>
        </PageContainer>
      </section>

      <section className="py-20 md:py-24 bg-background">
        <PageContainer>
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
            <div className="lg:col-span-2">
              <SectionReveal>
                <p className="section-kicker">Direct lines</p>
                <h2 className="section-title text-3xl md:text-4xl mb-8">
                  {content.contactHeading}
                </h2>

                <div className="space-y-5 mb-8">
                  <div className="premium-surface premium-outline rounded-2xl p-5 flex items-start gap-4">
                    <div className="icon-mark flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        Mobile
                      </h3>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="text-muted-foreground hover:text-primary transition-colors"
                        data-testid="link-phone-contact"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="premium-surface premium-outline rounded-2xl p-5 flex items-start gap-4">
                    <div className="icon-mark flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        Email
                      </h3>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-muted-foreground hover:text-primary transition-colors"
                        data-testid="link-email-contact"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="premium-surface premium-outline rounded-2xl p-5 flex items-start gap-4">
                    <div className="icon-mark flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">
                        {content.office.mapLabel}
                      </h3>
                      <address className="not-italic text-sm text-muted-foreground leading-relaxed space-y-0.5">
                        {content.office.lines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </address>
                      <a
                        href={content.office.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                        data-testid="link-directions-contact"
                      >
                        Get directions
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="premium-surface rounded-2xl p-6">
                  <h3 className="font-display font-semibold text-lg tracking-tight text-foreground mb-4">
                    {content.officeHours.title}
                  </h3>
                  <div className="space-y-3 text-sm">
                    {content.officeHours.schedule.map((entry, index) => (
                      <div
                        key={index}
                        className="flex justify-between gap-4 border-b border-border/60 pb-3 last:border-0 last:pb-0"
                      >
                        <span className="text-muted-foreground">
                          {entry.days}
                        </span>
                        <span className="font-medium text-foreground">
                          {entry.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            </div>

            <div className="lg:col-span-3">
              <SectionReveal delay={0.12}>
                <div className="premium-surface premium-outline rounded-2xl p-7 md:p-9">
                  <p className="section-kicker">Consultation</p>
                  <h2 className="section-title text-3xl md:text-4xl mb-4">
                    {content.form.title}
                  </h2>
                  <div className="space-y-4 text-muted-foreground mb-8 leading-relaxed">
                    {content.form.intro.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-primary/10 border border-primary/20 rounded-2xl p-8 text-center"
                    >
                      <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-4" />
                      <h3 className="font-display font-bold text-2xl tracking-tight text-foreground mb-2">
                        {content.form.successTitle}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {content.form.successMessage}
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <h3 className="font-display font-semibold text-xl tracking-tight text-foreground">
                        {content.form.detailsHeading}
                      </h3>

                      {errorMessage !== null && (
                        <div
                          className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 flex gap-3 text-sm text-destructive"
                          role="alert"
                        >
                          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                          <p>{errorMessage}</p>
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="firstName">
                            {fieldLabel(
                              fields.firstName.label,
                              fields.firstName.required,
                            )}
                          </Label>
                          <Input
                            id="firstName"
                            type="text"
                            required={fields.firstName.required}
                            value={form.firstName}
                            onChange={(event) =>
                              updateField('firstName')(event.target.value)
                            }
                            placeholder={fields.firstName.placeholder}
                            className="mt-2 rounded-xl"
                            data-testid="input-first-name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">
                            {fieldLabel(
                              fields.lastName.label,
                              fields.lastName.required,
                            )}
                          </Label>
                          <Input
                            id="lastName"
                            type="text"
                            required={fields.lastName.required}
                            value={form.lastName}
                            onChange={(event) =>
                              updateField('lastName')(event.target.value)
                            }
                            placeholder={fields.lastName.placeholder}
                            className="mt-2 rounded-xl"
                            data-testid="input-last-name"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="email">
                            {fieldLabel(
                              fields.email.label,
                              fields.email.required,
                            )}
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            required={fields.email.required}
                            value={form.email}
                            onChange={(event) =>
                              updateField('email')(event.target.value)
                            }
                            placeholder={fields.email.placeholder}
                            className="mt-2 rounded-xl"
                            data-testid="input-email"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">
                            {fieldLabel(
                              fields.phone.label,
                              fields.phone.required,
                            )}
                          </Label>
                          <Input
                            id="phone"
                            type="tel"
                            required={fields.phone.required}
                            value={form.phone}
                            onChange={(event) =>
                              updateField('phone')(event.target.value)
                            }
                            placeholder={fields.phone.placeholder}
                            className="mt-2 rounded-xl"
                            data-testid="input-phone"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="company">
                          {fieldLabel(
                            fields.company.label,
                            fields.company.required,
                          )}
                        </Label>
                        <Input
                          id="company"
                          type="text"
                          required={fields.company.required}
                          value={form.company}
                          onChange={(event) =>
                            updateField('company')(event.target.value)
                          }
                          placeholder={fields.company.placeholder}
                          className="mt-2 rounded-xl"
                          data-testid="input-company"
                        />
                      </div>

                      <div>
                        <Label htmlFor="service">
                          {fieldLabel(
                            fields.serviceInterest.label,
                            fields.serviceInterest.required,
                          )}
                        </Label>
                        <Select
                          required={fields.serviceInterest.required}
                          value={form.serviceInterest}
                          onValueChange={updateField('serviceInterest')}
                        >
                          <SelectTrigger
                            id="service"
                            className="mt-2 rounded-xl"
                            data-testid="select-service"
                          >
                            <SelectValue
                              placeholder={fields.serviceInterest.placeholder}
                            />
                          </SelectTrigger>
                          <SelectContent>
                            {content.form.serviceOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="message">
                          {fieldLabel(
                            fields.message.label,
                            fields.message.required,
                          )}
                        </Label>
                        <Textarea
                          id="message"
                          required={fields.message.required}
                          rows={5}
                          value={form.message}
                          onChange={(event) =>
                            updateField('message')(event.target.value)
                          }
                          className="mt-2 rounded-xl"
                          placeholder={fields.message.placeholder}
                          data-testid="textarea-message"
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full font-semibold group shadow-lg shadow-primary/20 rounded-xl"
                        disabled={submitting}
                        data-testid="button-submit-enquiry"
                      >
                        {submitting
                          ? content.form.submittingLabel
                          : content.form.submitLabel}
                        <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>

                      <p className="text-xs text-muted-foreground text-center leading-relaxed">
                        {disclaimerBefore}
                        <Link
                          href="/privacy-policy"
                          className="underline underline-offset-2 hover:text-foreground"
                        >
                          Privacy Notice
                        </Link>
                        {disclaimerAfter}
                      </p>
                    </form>
                  )}
                </div>
              </SectionReveal>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="pb-20 md:pb-24 bg-background" aria-labelledby="office-map-heading">
        <PageContainer>
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <div>
                <p className="section-kicker">Find us</p>
                <h2
                  id="office-map-heading"
                  className="section-title text-3xl md:text-4xl"
                >
                  {content.office.mapLabel}
                </h2>
                <p className="mt-2 text-muted-foreground max-w-2xl">
                  {content.office.mapAddress}
                </p>
              </div>
              <a
                href={content.office.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                data-testid="link-directions-map"
              >
                Open in Google Maps
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="premium-outline overflow-hidden rounded-2xl bg-muted/40 shadow-sm">
              <iframe
                title={`Map showing ${content.office.mapAddress}`}
                src={content.office.mapEmbedUrl}
                className="h-[320px] w-full border-0 sm:h-[420px] lg:h-[480px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                data-testid="iframe-office-map"
              />
            </div>
          </SectionReveal>
        </PageContainer>
      </section>
    </PageShell>
  );
}
