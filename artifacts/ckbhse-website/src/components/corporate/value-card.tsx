import { createElement } from 'react';
import type { ValueCard as ValueCardContent } from '@workspace/content/schemas';
import { resolveIcon } from '@/lib/icons';

interface ValueCardProps {
  item: ValueCardContent;
}

export function ValueCard({ item }: ValueCardProps) {
  return (
    <article className="premium-surface premium-outline rounded-2xl p-8 h-full transition-transform duration-300 hover:-translate-y-1">
      <div className="icon-mark mb-6">
        {createElement(resolveIcon(item.icon), {
          className: 'w-5 h-5',
          'aria-hidden': true,
        })}
      </div>
      <h3 className="font-display font-semibold text-xl tracking-tight text-foreground mb-3">
        {item.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed mb-4">
        {item.description}
      </p>
      {item.supportingStatement && (
        <p className="text-sm text-foreground/80 border-t border-border/70 pt-4 leading-relaxed">
          {item.supportingStatement}
        </p>
      )}
    </article>
  );
}
