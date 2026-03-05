import { cn } from "@/lib/utils";
import type { ProductColor } from "@/types/product";

interface ColorSwatchProps {
  colors: ProductColor[];
  max?: number;
  className?: string;
}

/**
 * ColorSwatch - shows available color options as small circles.
 * Accessible: each circle has an aria-label with the color name.
 */
export function ColorSwatch({ colors, max = 4, className }: ColorSwatchProps) {
  const visible = colors.slice(0, max);
  const overflow = colors.length - max;

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      role="group"
      aria-label={`Available colors: ${colors.map((c) => c.name).join(", ")}`}
    >
      {visible.map((color) => (
        <span
          key={color.name}
          className="w-4 h-4 rounded-full border border-border shadow-sm flex-shrink-0"
          style={{ backgroundColor: color.hex }}
          aria-label={color.name}
          role="img"
          title={color.name}
        />
      ))}
      {overflow > 0 && (
        <span className="text-xs text-muted-foreground" aria-hidden="true">
          +{overflow}
        </span>
      )}
    </div>
  );
}
