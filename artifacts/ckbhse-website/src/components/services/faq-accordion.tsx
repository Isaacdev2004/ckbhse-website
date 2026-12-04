import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@workspace/ui/components/accordion';
import type { FaqItem } from '@workspace/content/schemas';

interface FaqAccordionProps {
  title?: string;
  items: FaqItem[];
}

export function FaqAccordion({
  title = 'Frequently asked questions',
  items,
}: FaqAccordionProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading">
      <p className="section-kicker">FAQ</p>
      <h2
        id="faq-heading"
        className="section-title text-3xl md:text-4xl mb-8"
      >
        {title}
      </h2>
      <Accordion type="single" collapsible className="w-full space-y-3">
        {items.map((item, index) => (
          <AccordionItem
            key={item.question}
            value={`faq-${index}`}
            className="premium-surface rounded-xl border-none px-4"
          >
            <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
