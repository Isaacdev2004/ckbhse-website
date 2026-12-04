import type { AccreditationItem } from '@workspace/content/schemas';
import { resolveIcon } from '@/lib/icons';

interface AccreditationGridProps {
  items: AccreditationItem[];
}

const categoryLabels: Record<AccreditationItem['category'], string> = {
  iso: 'ISO Certification',
  membership: 'Membership',
  award: 'Award',
  'professional-body': 'Professional Body',
};

export function AccreditationGrid({ items }: AccreditationGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => {
        const Icon = resolveIcon(item.icon);
        return (
          <article
            key={item.slug}
            className="premium-surface premium-outline rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            aria-labelledby={`accreditation-${item.slug}`}
          >
            <div className="flex items-start gap-4">
              <div className="icon-mark flex-shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-[0.14em] mb-2">
                  {categoryLabels[item.category]}
                </p>
                <h3
                  id={`accreditation-${item.slug}`}
                  className="font-display font-semibold text-lg tracking-tight text-foreground mb-2"
                >
                  {item.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
