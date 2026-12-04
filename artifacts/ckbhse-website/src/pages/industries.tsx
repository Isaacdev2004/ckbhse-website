import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { createElement } from 'react';
import { Button } from '@workspace/ui/components/button';
import { Input } from '@workspace/ui/components/input';
import {
  SectionReveal,
  StaggerContainer,
  staggerItem,
} from '@/components/section-reveal';
import { PageShell } from '@/components/page-shell';
import { PageContainer } from '@/components/page-container';
import { StatisticGrid } from '@/components/corporate/statistic-grid';
import { CtaBanner } from '@/components/corporate/cta-banner';
import { FaqAccordion } from '@/components/services/faq-accordion';
import { PageStructuredData } from '@/components/page-structured-data';
import { contentLoader } from '@/lib/content';
import { filterIndustryCatalog } from '@workspace/content/industries/catalog';
import type { IndustrySectorId } from '@workspace/content/schemas';
import { resolveIcon } from '@/lib/icons';
import { buildFaqSchema } from '@/lib/seo';

function useQueryParams() {
  const [location] = useLocation();
  return useMemo(
    () => new URLSearchParams(location.split('?')[1] ?? ''),
    [location],
  );
}

export default function Industries() {
  const content = contentLoader.getIndustriesHubPage();
  const catalog = contentLoader.getIndustryCatalog();
  const allPages = contentLoader.getIndustryPages();
  const queryParams = useQueryParams();

  const initialSector = queryParams.get('sector') ?? 'all';
  const [activeSector, setActiveSector] = useState<string>(initialSector);
  const [activeTheme, setActiveTheme] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCatalog = useMemo(
    () =>
      filterIndustryCatalog(catalog, {
        sector: activeSector as IndustrySectorId | 'all',
        regulatoryTheme: activeTheme,
        query: searchQuery,
      }),
    [catalog, activeSector, activeTheme, searchQuery],
  );

  const featuredPages = useMemo(
    () =>
      content.featuredIndustries
        .map((slug) => allPages.find((p) => p.slug === slug))
        .filter((p): p is NonNullable<typeof p> => p !== undefined),
    [content.featuredIndustries, allPages],
  );

  const hubFaqSchema = useMemo(
    () => (content.faqs.length > 0 ? [buildFaqSchema(content.faqs)] : []),
    [content.faqs],
  );

  return (
    <PageShell
      seo={content.seo}
      path="/industries"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
      ]}
      withNavOffset={false}
    >
      {hubFaqSchema.length > 0 && <PageStructuredData data={hubFaqSchema} />}

      <section className="page-hero py-28 md:py-32">
        <PageContainer className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
            className="max-w-4xl"
          >
            {content.hero.badge && (
              <p className="section-kicker text-cyan-300/90 mb-5">
                {content.hero.badge}
              </p>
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

      <SectionReveal className="py-20 bg-background">
        <PageContainer variant="narrow">
          <p className="section-kicker">Sector focus</p>
          <h2 className="section-title text-3xl md:text-4xl mb-6">
            {content.overview.title}
          </h2>
          {content.overview.paragraphs.map((p) => (
            <p
              key={p.slice(0, 40)}
              className="text-lg text-muted-foreground leading-relaxed mb-4"
            >
              {p}
            </p>
          ))}
        </PageContainer>
      </SectionReveal>

      <SectionReveal className="py-16 bg-muted/20">
        <PageContainer>
          <StatisticGrid items={content.industryStatistics} />
        </PageContainer>
      </SectionReveal>

      {featuredPages.length > 0 && (
        <SectionReveal className="py-20 bg-background">
          <PageContainer>
            <p className="section-kicker">Featured</p>
            <h2 className="section-title text-3xl md:text-4xl mb-10">
              Priority sectors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPages.map((industry) => (
                <Link
                  key={industry.path}
                  href={industry.path}
                  className="group premium-surface premium-outline rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="icon-mark mb-5">
                    {createElement(resolveIcon(industry.icon), {
                      className: 'w-5 h-5',
                      'aria-hidden': true,
                    })}
                  </div>
                  <h3 className="font-display font-semibold text-xl tracking-tight text-foreground group-hover:text-primary mb-2">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {industry.hero.description}
                  </p>
                </Link>
              ))}
            </div>
          </PageContainer>
        </SectionReveal>
      )}

      <div className="bg-background/90 backdrop-blur-xl border-b border-border/70 sticky top-20 z-40">
        <PageContainer className="space-y-4 py-4">
          <div className="relative max-w-md">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search industries…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-xl"
              aria-label="Search industries"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveSector('all')}
              className={`filter-chip px-4 py-2 text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                activeSector === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
              aria-pressed={activeSector === 'all'}
            >
              All Sectors
            </button>
            {content.sectors.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveSector(sector.id)}
                className={`filter-chip px-4 py-2 text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeSector === sector.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
                aria-pressed={activeSector === sector.id}
              >
                {sector.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTheme('all')}
              className={`filter-chip px-3 py-1.5 text-xs whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                activeTheme === 'all'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'bg-muted/60 text-muted-foreground'
              }`}
              aria-pressed={activeTheme === 'all'}
            >
              All Themes
            </button>
            {content.regulatoryThemes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => setActiveTheme(theme.id)}
                className={`filter-chip px-3 py-1.5 text-xs whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeTheme === theme.id
                    ? 'bg-secondary text-secondary-foreground'
                    : 'bg-muted/60 text-muted-foreground'
                }`}
                aria-pressed={activeTheme === theme.id}
              >
                {theme.label}
              </button>
            ))}
          </div>
        </PageContainer>
      </div>

      <section className="py-20 bg-background" aria-live="polite">
        <PageContainer>
          <p className="text-sm text-muted-foreground mb-8">
            Showing {filteredCatalog.length} industr
            {filteredCatalog.length !== 1 ? 'ies' : 'y'}
          </p>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredCatalog.map((item) => {
              const path = `/industries/${item.slug}`;
              return (
                <motion.article
                  key={path}
                  variants={staggerItem}
                  className="premium-surface premium-outline rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="icon-mark flex-shrink-0">
                      {createElement(resolveIcon(item.icon), {
                        className: 'w-5 h-5',
                        'aria-hidden': true,
                      })}
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-2xl tracking-tight text-foreground mb-2">
                        {item.name}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.topics.slice(0, 4).map((topic) => (
                      <span
                        key={topic}
                        className="text-xs px-2.5 py-1 bg-muted/80 rounded-md text-muted-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <Link href={path}>
                    <Button variant="outline" className="w-full group rounded-xl">
                      Explore {item.name}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </motion.article>
              );
            })}
          </StaggerContainer>
          {filteredCatalog.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              No industries match your filters.
            </p>
          )}
        </PageContainer>
      </section>

      <SectionReveal className="py-16 bg-muted/20">
        <PageContainer variant="narrow">
          <h2 className="font-display font-bold text-3xl text-foreground mb-4">
            {content.regulatoryLandscape.title}
          </h2>
          <p className="text-muted-foreground mb-8">
            {content.regulatoryLandscape.description}
          </p>
          <div className="space-y-4">
            {content.regulatoryLandscape.items.map((item) => (
              <article
                key={item.name}
                className="bg-card border border-card-border rounded-xl p-6"
              >
                <h3 className="font-semibold text-foreground mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </PageContainer>
      </SectionReveal>

      <SectionReveal className="py-16 bg-background">
        <PageContainer variant="narrow">
          <h2 className="font-display font-bold text-3xl text-foreground mb-8">
            {content.clientJourney.title}
          </h2>
          <ol className="space-y-6">
            {content.clientJourney.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </PageContainer>
      </SectionReveal>

      <SectionReveal className="py-16 bg-muted/20">
        <PageContainer variant="narrow">
          <h2 className="font-display font-bold text-3xl text-foreground mb-6">
            Related resources
          </h2>
          <ul className="space-y-3">
            {content.relatedResources
              .filter((r) => r.available !== false)
              .map((resource) => (
                <li key={resource.slug}>
                  <Link
                    href={resource.href}
                    className="text-primary hover:underline"
                  >
                    {resource.title}
                  </Link>
                </li>
              ))}
          </ul>
        </PageContainer>
      </SectionReveal>

      <SectionReveal className="py-16 bg-background">
        <PageContainer variant="narrow">
          <FaqAccordion items={content.faqs} />
        </PageContainer>
      </SectionReveal>

      <CtaBanner
        title={content.cta.title}
        description={content.cta.description}
        buttonLabel={content.cta.buttonLabel}
        buttonHref={content.cta.buttonHref}
      />
    </PageShell>
  );
}
