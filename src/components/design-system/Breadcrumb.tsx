import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Breadcrumb — site navigation trail.
 *
 * Accessibility:
 * - `<nav aria-label="パンくずリスト">` landmark
 * - `<ol>` with `aria-label`
 * - Current page has `aria-current="page"`
 */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="パンくずリスト" className={cn(className)}>
      <ol className="flex items-center gap-1 flex-wrap">
        {items.map((item, i) => {
          const isCurrent = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && (
                <ChevronRight
                  className="w-3 h-3 text-gray-400 flex-shrink-0"
                  aria-hidden="true"
                />
              )}
              {isCurrent ? (
                <span
                  aria-current="page"
                  className="text-xs text-gray-500 truncate max-w-[160px]"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href ?? "#"}
                  className="text-xs text-gray-500 hover:text-gray-800 hover:underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
