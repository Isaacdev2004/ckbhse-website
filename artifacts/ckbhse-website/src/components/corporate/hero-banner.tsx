import { motion } from 'framer-motion';
import type { PageHero } from '@workspace/content/schemas';
import { PageContainer } from '@/components/page-container';

interface CorporateHeroBannerProps {
  hero: PageHero;
  imageSrc?: string;
  imageAlt?: string;
}

export function CorporateHeroBanner({
  hero,
  imageSrc,
  imageAlt = 'CKBHSE consultancy',
}: CorporateHeroBannerProps) {
  return (
    <section className="page-hero py-28 md:py-32">
      {imageSrc ? (
        <div className="absolute inset-0 z-0">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover opacity-20"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2447] via-[#0b2447]/85 to-[#0b2447]/55" />
        </div>
      ) : null}
      <PageContainer className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
          className="max-w-4xl"
        >
          {hero.badge && (
            <p className="section-kicker text-cyan-300/90 mb-5">
              {hero.badge}
            </p>
          )}
          <h1
            id="page-title"
            tabIndex={-1}
            className="font-display font-bold text-5xl md:text-6xl lg:text-[4.25rem] tracking-tight mb-6 outline-none"
          >
            {hero.title}
          </h1>
          <p className="text-lg md:text-xl text-secondary-foreground/85 leading-relaxed max-w-3xl">
            {hero.description}
          </p>
        </motion.div>
      </PageContainer>
    </section>
  );
}
