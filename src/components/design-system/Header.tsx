"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/products?category=mens", label: "メンズ" },
  { href: "/products?category=ladies", label: "レディース" },
  { href: "/products?badge=new", label: "新着" },
  { href: "/products?badge=sale", label: "セール" },
];

export interface HeaderProps {
  cartCount?: number;
  className?: string;
}

/**
 * Header — site-wide navigation for ATELIER clothing EC.
 *
 * Features:
 * - Logo + horizontal nav (desktop)
 * - Hamburger menu (mobile)
 * - Search, account, cart icon buttons
 * - Cart badge count
 *
 * Accessibility:
 * - `<header>` landmark with `role="banner"`
 * - `<nav>` with `aria-label`
 * - Mobile menu toggle uses `aria-expanded` / `aria-controls`
 * - Cart button shows item count via `aria-label`
 */
export function Header({ cartCount = 0, className }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      role="banner"
      className={cn(
        "sticky top-0 z-50 bg-white border-b border-gray-200",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Mobile hamburger */}
          <button
            className="sm:hidden flex items-center justify-center w-8 h-8 text-gray-700 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
            aria-label={mobileOpen ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="text-sm font-bold tracking-[0.25em] uppercase text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
            aria-label="ATELIER — ホームへ"
          >
            ATELIER
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="メインナビゲーション"
            className="hidden sm:flex items-center gap-6 absolute left-1/2 -translate-x-1/2"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Icon actions */}
          <div className="flex items-center gap-3" role="group" aria-label="アクション">
            <button
              className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
              aria-label="検索"
            >
              <Search className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
            <button
              className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
              aria-label="アカウント"
            >
              <User className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
            <button
              className="relative w-8 h-8 flex items-center justify-center text-gray-700 hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
              aria-label={
                cartCount > 0
                  ? `カート — ${cartCount}点`
                  : "カート"
              }
            >
              <ShoppingBag className="w-4.5 h-4.5" aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gray-900 text-white text-[9px] font-bold flex items-center justify-center leading-none"
                  aria-hidden="true"
                >
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="モバイルナビゲーション"
          className="sm:hidden border-t border-gray-200 bg-white"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-6 py-3.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors border-b border-gray-100 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
