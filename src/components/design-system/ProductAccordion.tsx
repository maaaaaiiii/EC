import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export interface AccordionSection {
  id: string;
  title: string;
  content: string;
}

export interface ProductAccordionProps {
  sections: AccordionSection[];
  defaultOpen?: string;
  className?: string;
}

/**
 * ProductAccordion — collapsible detail sections on the product page.
 *
 * Matches ATELIER design: full-width, borderless dividers, first item open by default.
 * Uses shadcn/ui Accordion (radix-ui) for accessible expand/collapse.
 */
export function ProductAccordion({
  sections,
  defaultOpen,
  className,
}: ProductAccordionProps) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultOpen ?? sections[0]?.id}
      className={cn("w-full border-t border-gray-200", className)}
    >
      {sections.map((section) => (
        <AccordionItem
          key={section.id}
          value={section.id}
          className="border-b border-gray-200"
        >
          <AccordionTrigger className="text-sm font-medium text-gray-900 py-4 hover:no-underline hover:text-gray-600 text-left">
            {section.title}
          </AccordionTrigger>
          <AccordionContent className="text-sm text-gray-600 leading-relaxed pb-4">
            {section.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
