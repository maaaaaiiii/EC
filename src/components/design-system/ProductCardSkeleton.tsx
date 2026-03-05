import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProductCardSkeletonProps {
  className?: string;
}

/**
 * ProductCardSkeleton - loading placeholder matching ProductCard layout.
 * Accessible: uses aria-busy and aria-label for screen readers.
 */
export function ProductCardSkeleton({ className }: ProductCardSkeletonProps) {
  return (
    <Card
      className={cn("overflow-hidden border border-border/60 rounded-xl", className)}
      aria-busy="true"
      aria-label="Loading product"
    >
      <Skeleton className="aspect-[3/4] w-full rounded-none" />
      <CardContent className="p-3 pb-2 space-y-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-24" />
      </CardContent>
      <CardFooter className="p-3 pt-0 flex justify-between">
        <Skeleton className="h-4 w-20" />
        <div className="flex gap-1">
          <Skeleton className="w-4 h-4 rounded-full" />
          <Skeleton className="w-4 h-4 rounded-full" />
          <Skeleton className="w-4 h-4 rounded-full" />
        </div>
      </CardFooter>
    </Card>
  );
}
