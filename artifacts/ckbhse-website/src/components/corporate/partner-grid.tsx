import type { PartnerItem } from '@workspace/content/schemas';

interface PartnerGridProps {
  items: PartnerItem[];
}

const categoryLabels: Record<PartnerItem['category'], string> = {
  technology: 'Technology',
  industry: 'Industry',
  strategic: 'Strategic',
  training: 'Training',
};

export function PartnerGrid({ items }: PartnerGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item) => (
        <article
          key={item.slug}
          className="premium-surface premium-outline rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
          aria-labelledby={`partner-${item.slug}`}
        >
          <p className="text-xs font-semibold text-primary uppercase tracking-[0.14em] mb-2">
            {categoryLabels[item.category]} Partner
          </p>
          <h3
            id={`partner-${item.slug}`}
            className="font-display font-semibold text-xl tracking-tight text-foreground mb-3"
          >
            {item.name}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}
