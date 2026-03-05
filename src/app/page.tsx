import Link from "next/link";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/design-system";

export default function Home() {
  const featured = products.filter((p) => p.badges?.includes("bestseller") || p.badges?.includes("new")).slice(0, 4);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative bg-muted/40 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 flex flex-col items-start gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            New Season — 2026
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground max-w-2xl leading-tight">
            Wear What Matters
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-md">
            Timeless essentials, thoughtfully crafted from sustainable materials. Built to last, made to love.
          </p>
          <div className="flex gap-3 mt-2">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/products">Shop the Collection</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/products">Our Story</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Featured Picks
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Our most-loved and new arrivals
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors"
          >
            View all
          </Link>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {featured.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} showQuickAdd />
            </li>
          ))}
        </ul>
      </section>

      {/* Categories strip */}
      <section className="border-t border-border bg-muted/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">
            Shop by Category
          </h2>
          <div className="flex flex-wrap gap-3">
            {["Tops", "Bottoms", "Outerwear", "Footwear", "Accessories"].map(
              (cat) => (
                <Link
                  key={cat}
                  href={`/products?category=${cat.toLowerCase()}`}
                  className="px-5 py-2 rounded-full border border-border text-sm font-medium hover:bg-foreground hover:text-background transition-colors"
                >
                  {cat}
                </Link>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
