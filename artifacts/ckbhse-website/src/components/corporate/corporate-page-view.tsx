import type { CorporatePageContent } from '@workspace/content/schemas';
import { PageShell } from '@/components/page-shell';
import { CorporateHeroBanner } from '@/components/corporate/hero-banner';
import { CorporateSectionRenderer } from '@/components/corporate/corporate-section-renderer';
import { CtaBanner } from '@/components/corporate/cta-banner';
import heroConsulting from '@/assets/hero-consulting.jpg';
import heroIndustrial from '@/assets/hero-industrial.jpg';

interface CorporatePageViewProps {
  page: CorporatePageContent;
}

function heroImageForPath(path: string): { src: string; alt: string } | null {
  if (path === '/about' || path === '/about/leadership') {
    return {
      src: heroConsulting,
      alt: 'CKBHSE consultant in professional discussion',
    };
  }
  if (
    path === '/about/why-choose-us' ||
    path === '/about/health-safety-commitment' ||
    path === '/about/sustainability'
  ) {
    return {
      src: heroIndustrial,
      alt: 'Industrial workplace environment',
    };
  }
  return null;
}

export function CorporatePageView({ page }: CorporatePageViewProps) {
  const hasInlineCta = page.sections.some((section) => section.type === 'cta');
  const heroImage = heroImageForPath(page.path);

  return (
    <PageShell
      seo={page.seo}
      path={page.path}
      breadcrumbs={page.breadcrumbs}
      withNavOffset={false}
    >
      <CorporateHeroBanner
        hero={page.hero}
        {...(heroImage
          ? { imageSrc: heroImage.src, imageAlt: heroImage.alt }
          : {})}
      />
      {page.sections.map((section, index) => (
        <CorporateSectionRenderer
          key={`${section.type}-${index}`}
          section={section}
          index={index}
        />
      ))}
      {page.cta && !hasInlineCta && (
        <CtaBanner
          title={page.cta.title}
          description={page.cta.description}
          buttonLabel={page.cta.buttonLabel}
          buttonHref={page.cta.buttonHref}
        />
      )}
    </PageShell>
  );
}
