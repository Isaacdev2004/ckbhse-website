import { motion } from 'framer-motion';
import { Briefcase, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@workspace/ui/components/button';
import { Badge } from '@workspace/ui/components/badge';
import {
  SectionReveal,
  StaggerContainer,
  staggerItem,
} from '@/components/section-reveal';
import { PageShell } from '@/components/page-shell';
import { PageContainer } from '@/components/page-container';
import { contentLoader } from '@/lib/content';
import { resolveIcon } from '@/lib/icons';
import { MapPin } from 'lucide-react';

export default function Careers() {
  const content = contentLoader.getCareersPage();
  const hasOpenPositions = content.positions.length > 0;

  return (
    <PageShell seo={content.seo} path="/careers" withNavOffset={false}>
      <section className="page-hero py-28 md:py-32">
        <PageContainer className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
            className="max-w-4xl"
          >
            <p className="section-kicker text-cyan-300/90 mb-5">Careers</p>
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

      <SectionReveal className="py-20 bg-muted/20">
        <PageContainer>
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <p className="section-kicker">Culture</p>
            <h2 className="section-title text-3xl md:text-4xl mb-4">
              {content.benefitsHeading.title}
            </h2>
            <p className="text-lg text-muted-foreground">
              {content.benefitsHeading.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.benefits.map((benefit, index) => {
              const Icon = resolveIcon(benefit.icon);
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="premium-surface premium-outline rounded-2xl p-6 text-center"
                >
                  <div className="icon-mark mx-auto mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-lg tracking-tight text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </PageContainer>
      </SectionReveal>

      <section className="py-20 bg-background">
        <PageContainer>
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <p className="section-kicker">Vacancies</p>
            <h2 className="section-title text-3xl md:text-4xl mb-4">
              {content.positionsHeading.title}
            </h2>
            <p className="text-lg text-muted-foreground">
              {content.positionsHeading.description}
            </p>
          </div>

          {hasOpenPositions ? (
            <StaggerContainer className="space-y-6">
              {content.positions.map((position) => (
                <motion.div
                  key={position.slug}
                  variants={staggerItem}
                  className="premium-surface premium-outline rounded-2xl p-8"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="font-display font-bold text-2xl tracking-tight text-foreground">
                          {position.title}
                        </h3>
                        <Badge>{position.type}</Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {position.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {position.salary}
                        </span>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {position.description}
                      </p>

                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-2">
                          Key Requirements:
                        </h4>
                        <ul className="space-y-1">
                          {position.requirements.map((req) => (
                            <li
                              key={req}
                              className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:w-48">
                      <Link
                        href="/contact"
                        data-testid={`button-apply-${position.slug}`}
                      >
                        <Button className="w-full group rounded-xl">
                          Apply Now
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </StaggerContainer>
          ) : (
            <div className="premium-surface premium-outline rounded-2xl p-10 md:p-14 text-center max-w-3xl mx-auto">
              <div className="icon-mark mx-auto mb-5">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-2xl tracking-tight text-foreground mb-3">
                No vacancies at present
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
                CKBHSE Limited is not currently recruiting. When a role opens, it
                will be listed on this page with clear details and an application
                route.
              </p>
            </div>
          )}
        </PageContainer>
      </section>

      <SectionReveal className="page-hero py-24 md:py-28">
        <PageContainer variant="narrow" className="relative z-10 text-center">
          <p className="section-kicker text-cyan-300/90">Future roles</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-secondary-foreground mb-5">
            {content.generalApplicationCta.title}
          </h2>
          <p className="text-lg text-secondary-foreground/80 mb-9 leading-relaxed">
            {content.generalApplicationCta.description}
          </p>
          <Link href="/contact" data-testid="button-general-application">
            <Button
              size="lg"
              className="font-semibold group shadow-xl shadow-cyan-500/20 rounded-xl"
            >
              Contact CKBHSE
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </PageContainer>
      </SectionReveal>
    </PageShell>
  );
}
