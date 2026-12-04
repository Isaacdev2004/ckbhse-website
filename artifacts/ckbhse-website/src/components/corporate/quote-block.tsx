interface QuoteBlockProps {
  text: string;
  attribution?: string | undefined;
}

export function QuoteBlock({ text, attribution }: QuoteBlockProps) {
  return (
    <figure className="relative">
      <span
        className="font-display text-6xl md:text-7xl text-cyan-300/30 leading-none absolute -top-4 left-0"
        aria-hidden="true"
      >
        “
      </span>
      <blockquote className="font-display text-2xl md:text-3xl tracking-tight text-secondary-foreground leading-snug pt-8">
        {text}
      </blockquote>
      {attribution && (
        <figcaption className="mt-6 text-sm font-medium text-cyan-200/80">
          — {attribution}
        </figcaption>
      )}
    </figure>
  );
}
