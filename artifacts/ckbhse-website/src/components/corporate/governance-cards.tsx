import type { GovernanceItem } from '@workspace/content/schemas';
import { resolveIcon } from '@/lib/icons';

interface GovernanceCardsProps {
  items: GovernanceItem[];
}

export function GovernanceCards({ items }: GovernanceCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item) => {
        const Icon = resolveIcon(item.icon);
        return (
          <article
            key={item.title}
            className="premium-surface premium-outline rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="icon-mark flex-shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg tracking-tight text-foreground mb-2">
                  {item.title}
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
