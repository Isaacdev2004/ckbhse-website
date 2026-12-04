import type { TimelineItem } from '@workspace/content/schemas';

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <ol className="relative border-l border-primary/30 ml-3 space-y-8">
      {items.map((item) => (
        <li key={item.year} className="ml-8 relative">
          <span
            className="absolute -left-[2.4rem] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-primary ring-4 ring-background"
            aria-hidden="true"
          />
          <time
            dateTime={item.year}
            className="text-xs font-bold text-primary uppercase tracking-[0.14em]"
          >
            {item.year}
          </time>
          <h3 className="font-display font-semibold text-lg tracking-tight text-foreground mt-2 mb-2">
            {item.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
