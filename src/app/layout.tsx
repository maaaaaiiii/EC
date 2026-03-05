import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ATTIRE — Clothing Store",
  description: "Timeless essentials, thoughtfully crafted.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        {/* Site header */}
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
            <Link
              href="/"
              className="text-lg font-bold tracking-widest uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              aria-label="ATTIRE — Go to homepage"
            >
              ATTIRE
            </Link>
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
                <li>
                  <Link
                    href="/products"
                    className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                  >
                    Shop
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products"
                    className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                  >
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products"
                    className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                  >
                    Sale
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {children}

        <footer className="border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-xs text-muted-foreground">
            © 2026 ATTIRE. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
