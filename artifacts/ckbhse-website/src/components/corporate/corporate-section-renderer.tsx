import type { CorporateSection } from '@workspace/content/schemas';
import { SectionReveal } from '@/components/section-reveal';
import { PageContainer } from '@/components/page-container';
import { ValueCard } from '@/components/corporate/value-card';
import { Timeline } from '@/components/corporate/timeline';
import { LeadershipCard } from '@/components/corporate/leadership-card';
import { StatisticGrid } from '@/components/corporate/statistic-grid';
import { FeatureGrid } from '@/components/corporate/feature-grid';
import { AccreditationGrid } from '@/components/corporate/accreditation-grid';
import { PartnerGrid } from '@/components/corporate/partner-grid';
import { GovernanceCards } from '@/components/corporate/governance-cards';
import { QuoteBlock } from '@/components/corporate/quote-block';
import { CtaBanner } from '@/components/corporate/cta-banner';

interface CorporateSectionRendererProps {
  section: CorporateSection;
  index?: number;
}

function SectionHeading({
  title,
  description,
  kicker = 'About CKBHSE',
}: {
  title: string;
  description?: string | undefined;
  kicker?: string;
}) {
  return (
    <div className="mb-10">
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title text-3xl md:text-4xl mb-4">{title}</h2>
      {description && (
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          {description}
        </p>
      )}
    </div>
  );
}

function bandClass(index: number | undefined, mutedFirst = false) {
  const i = index ?? 0;
  const muted = mutedFirst ? i % 2 === 0 : i % 2 === 1;
  return muted ? 'py-20 bg-muted/20' : 'py-20 bg-background';
}

export function CorporateSectionRenderer({
  section,
  index,
}: CorporateSectionRendererProps) {
  switch (section.type) {
    case 'prose':
      return (
        <SectionReveal className={bandClass(index)}>
          <PageContainer variant="narrow">
            <SectionHeading title={section.title} />
            <div className="space-y-5">
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="text-muted-foreground leading-relaxed text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </PageContainer>
        </SectionReveal>
      );

    case 'values':
      return (
        <SectionReveal className={bandClass(index, true)}>
          <PageContainer>
            <SectionHeading
              title={section.title}
              description={section.description}
              kicker="Values"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((item) => (
                <ValueCard key={item.title} item={item} />
              ))}
            </div>
          </PageContainer>
        </SectionReveal>
      );

    case 'timeline':
      return (
        <SectionReveal className={bandClass(index)}>
          <PageContainer variant="narrow">
            <SectionHeading title={section.title} kicker="Journey" />
            <Timeline items={section.items} />
          </PageContainer>
        </SectionReveal>
      );

    case 'stats':
      return (
        <SectionReveal className={bandClass(index, true)}>
          <PageContainer>
            {section.title && (
              <SectionHeading title={section.title} kicker="At a glance" />
            )}
            <StatisticGrid items={section.items} />
          </PageContainer>
        </SectionReveal>
      );

    case 'leadership':
      return (
        <SectionReveal className={bandClass(index)}>
          <PageContainer>
            <SectionHeading
              title={section.title}
              description={section.description}
              kicker="Leadership"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.members.map((member) => (
                <LeadershipCard key={member.slug} member={member} />
              ))}
            </div>
          </PageContainer>
        </SectionReveal>
      );

    case 'features':
      return (
        <SectionReveal className={bandClass(index)}>
          <PageContainer>
            <SectionHeading
              title={section.title}
              description={section.description}
              kicker="Approach"
            />
            <FeatureGrid items={section.items} />
          </PageContainer>
        </SectionReveal>
      );

    case 'accreditations':
      return (
        <SectionReveal className={bandClass(index, true)}>
          <PageContainer>
            <SectionHeading
              title={section.title}
              description={section.description}
              kicker="Credentials"
            />
            <AccreditationGrid items={section.items} />
          </PageContainer>
        </SectionReveal>
      );

    case 'partners':
      return (
        <SectionReveal className={bandClass(index)}>
          <PageContainer>
            <SectionHeading
              title={section.title}
              description={section.description}
              kicker="Partners"
            />
            <PartnerGrid items={section.items} />
          </PageContainer>
        </SectionReveal>
      );

    case 'governance':
      return (
        <SectionReveal className={bandClass(index)}>
          <PageContainer>
            <SectionHeading
              title={section.title}
              description={section.description}
              kicker="Governance"
            />
            <GovernanceCards items={section.items} />
          </PageContainer>
        </SectionReveal>
      );

    case 'quote':
      return (
        <SectionReveal className="page-hero py-20 md:py-24">
          <PageContainer variant="narrow" className="relative z-10">
            <QuoteBlock text={section.text} attribution={section.attribution} />
          </PageContainer>
        </SectionReveal>
      );

    case 'list':
      return (
        <SectionReveal className={bandClass(index)}>
          <PageContainer variant="narrow">
            <SectionHeading title={section.title} kicker="Key points" />
            <ul className="space-y-4">
              {section.items.map((item) => (
                <li
                  key={item}
                  className="premium-surface rounded-xl px-5 py-4 text-muted-foreground text-base md:text-lg leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </PageContainer>
        </SectionReveal>
      );

    case 'cta':
      return (
        <CtaBanner
          title={section.title}
          description={section.description}
          buttonLabel={section.buttonLabel}
          buttonHref={section.buttonHref}
        />
      );

    default: {
      const _exhaustive: never = section;
      return _exhaustive;
    }
  }
}
