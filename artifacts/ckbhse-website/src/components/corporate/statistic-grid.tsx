import type { StatItem } from '@workspace/content/schemas';
import { resolveIcon } from '@/lib/icons';

interface StatisticGridProps {
  items: StatItem[];
}

export function StatisticGrid({ items }: StatisticGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
      {items.map((stat) => {
        const Icon = resolveIcon(stat.icon);
        return (
          <div
            key={stat.label}
            className="premium-surface premium-outline rounded-2xl p-6 text-center"
          >
            <div className="icon-mark mx-auto mb-4">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="font-display font-bold text-3xl tracking-tight text-foreground mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
