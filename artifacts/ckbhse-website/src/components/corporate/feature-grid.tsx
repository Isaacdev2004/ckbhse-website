import type { FeatureItem } from '@workspace/content/schemas';
import { resolveIcon } from '@/lib/icons';

interface FeatureGridProps {
  items: FeatureItem[];
  title?: string | undefined;
  description?: string | undefined;
}

export function FeatureGrid({ items, title, description }: FeatureGridProps) {
  return (
    <div>
      {(title || description) && (
        <div className="mb-10 max-w-3xl">
          {title && (
            <h2 className="section-title text-3xl md:text-4xl mb-3">{title}</h2>
          )}
          {description && (
            <p className="text-muted-foreground text-lg leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => {
          const Icon = resolveIcon(item.icon);
          return (
            <article
              key={item.title}
              className="premium-surface premium-outline rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="icon-mark mb-5">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-semibold text-lg tracking-tight text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
