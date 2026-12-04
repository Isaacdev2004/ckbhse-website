import { Link } from 'wouter';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { contentLoader } from '@/lib/content';
import { SkipNavLink } from '@/components/skip-link';
import { BrandLogo } from '@/components/brand-logo';

export function Footer() {
  const site = contentLoader.getSiteConfig();
  const { brand, contact, cta, footer } = site;

  return (
    <footer className="bg-gradient-to-br from-secondary via-[#0f284a] to-secondary text-secondary-foreground">
      <SkipNavLink />

      <div className="border-b border-secondary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-secondary-foreground">
              {brand.tagline}
            </p>
            <p className="mt-2 text-sm text-secondary-foreground/70 leading-relaxed">
              Speak with CKBHSE about practical HSE support for your organisation.
            </p>
          </div>
          <Link
            href={cta.href}
            className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/20 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="link-footer-cta"
          >
            {cta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="mb-5 inline-flex rounded-xl bg-white/95 p-3 shadow-lg shadow-black/20">
              <BrandLogo
                href="/"
                size="lg"
                variant="full"
                data-testid="link-footer-logo"
              />
            </div>
            <p className="font-display font-semibold text-lg text-secondary-foreground">
              {brand.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/75 max-w-sm">
              {footer.blurb}
            </p>

            <ul className="mt-8 space-y-4">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex items-start gap-3 text-sm text-secondary-foreground/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  data-testid="link-footer-email"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="group inline-flex items-start gap-3 text-sm text-secondary-foreground/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  data-testid="link-footer-phone"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{contact.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-3 text-sm text-secondary-foreground/80">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="max-w-xs leading-relaxed">{contact.location}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-10">
            {footer.sections.map((section) => (
              <div key={section.id}>
                <h3 className="font-display font-semibold text-sm tracking-wide uppercase text-secondary-foreground/55 mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) =>
                    link.available ? (
                      <li key={link.href + link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                          data-testid={`link-footer-${section.id}-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="font-display font-semibold text-sm tracking-wide uppercase text-secondary-foreground/55 mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5">
                {footer.legal.map((link) =>
                  link.available ? (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                        data-testid={`link-footer-legal-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-secondary-foreground/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-secondary-foreground/55">
            {footer.copyright}
          </p>
          {footer.utility.some((link) => link.available) ? (
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-secondary-foreground/55">
              {footer.utility.map((link) =>
                link.available ? (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    data-testid={`link-footer-utility-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                ) : null,
              )}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
