import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@workspace/ui/components/button';
import { SectionReveal } from '@/components/section-reveal';
import { PageContainer } from '@/components/page-container';

interface CtaBannerProps {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export function CtaBanner({
  title,
  description,
  buttonLabel,
  buttonHref,
}: CtaBannerProps) {
  return (
    <SectionReveal className="page-hero py-24 md:py-28">
      <PageContainer variant="narrow" className="relative z-10 text-center">
        <p className="section-kicker text-cyan-300/90">Next step</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-secondary-foreground mb-5">
          {title}
        </h2>
        <p className="text-lg text-secondary-foreground/80 mb-9 leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
        <Link href={buttonHref}>
          <Button
            size="lg"
            className="font-semibold group shadow-xl shadow-cyan-500/20"
          >
            {buttonLabel}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </PageContainer>
    </SectionReveal>
  );
}
