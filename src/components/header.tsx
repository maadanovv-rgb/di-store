"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { Menu, Search, ShoppingBag, User, X, Heart } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import MegaMenu, { MEGA } from "@/components/mega-menu";




const CATEGORIES = [
//   { label: "Makeup", href: "/category/makeup" },
//   { label: "Skincare", href: "/category/skincare" },
//   { label: "Fragrance", href: "/category/fragrance" },
//   { label: "Hair", href: "/category/hair" },
//   { label: "Tools & Brushes", href: "/category/tools" },
//   { label: "Bath & Body", href: "/category/bath-body" },
//   { label: "Mini Size", href: "/category/mini" },
//   { label: "Brands", href: "/brands" },
//   { label: "Gifts & Sets", href: "/gifts" },
//   { label: "Sale", href: "/sale" },
{ label: "Makeup", href: "/products" },
  { label: "Skincare", href: "/products" },
  { label: "Fragrance", href: "/products" },
  { label: "Hair", href: "/products" },
  { label: "Tools & Brushes", href: "/products" },
  { label: "Bath & Body", href: "/products-body" },
  { label: "Mini Size", href: "/products" },
  { label: "Brands", href: "/products" },
  { label: "Gifts & Sets", href: "/products" },
  { label: "Sale", href: "/products" },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);

  const topCats = useMemo(() => CATEGORIES, []);

  const cartCount = useCart((s) => s.count());

  const [megaOpen, setMegaOpen] = useState(false);
  const [megaIndex, setMegaIndex] = useState(0);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);




  useEffect(() => {
    document.body.style.overflow = openMenu || openSearch ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu, openSearch]);

  return (
    <header className="sticky top-0 z-50">

      {/* Main header */}
      <div className="border-b border-black/10 bg-milk-100/90 backdrop-blur">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          {/* Row 1 */}
          <div className="flex h-16 items-center gap-3">
            {/* Mobile menu */}
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 lg:hidden"
              onClick={() => setOpenMenu(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-powder-300 shadow-sm" />
              <span className="text-base font-semibold tracking-tight sm:text-lg">
                DI <span className="text-black/60">Store</span>
              </span>
            </Link>

            {/* Desktop search */}
            <div className="hidden flex-1 lg:flex">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/50" size={18} />
                <input
                  placeholder="Search (blush, spf, serum, brands...)"
                  className="h-11 w-full rounded-full border border-black/10 bg-white px-10 text-sm outline-none focus:border-black/30"
                />
              </div>
            </div>

            {/* Mobile search */}
              <Link
                href="/cart"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 ml-10 lg:hidden"
                aria-label="Cart">
                    <div>
                    <ShoppingBag size={18} />
                    </div>
                    <div>
                        {mounted && cartCount > 0 ? (
                        <span className="inline-flex h-3 min-w-3 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">
                            {cartCount}
                        </span>
                        ) : null}
                    </div>
                </Link>
            <button
              type="button"
              className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 lg:hidden"
              onClick={() => setOpenSearch(true)}
              aria-label="Open search"
            >
              <div className="mr-5">
                <Search size={20} />
              </div>
            </button>

            {/* Desktop actions */}
            <div className="hidden items-center gap-1 lg:flex">
              <Link
                href="/account"
                className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium hover:bg-black/5"
              >
                <User size={18} />
                Sign in
              </Link>

              <Link
                href="/wishlist"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
                aria-label="Wishlist"
              >
                <Heart size={18} />
              </Link>

              <Link
                href="/cart"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
                aria-label="Cart"
              >
                  <ShoppingBag size={18} />
                {mounted && cartCount > 0 ? (
                <span className="inline-flex h-3 min-w-3 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">
                    {cartCount}
                </span>
                ) : null}
              </Link>
            </div>
          </div>

          {/* Row 2: categories (desktop) */}
          <nav className="hidden h-12 items-center gap-1 overflow-x-auto lg:flex">
            {MEGA.map((c, idx) => (
                <Link
                key={c.href}
                href={c.href}
                onMouseEnter={() => {
                    setMegaIndex(idx);
                    setMegaOpen(true);
                }}
                className={clsx(
                    "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium",
                    c.label === "Sale"
                    ? "bg-powder-300 shadow-sm hover:bg-powder-200"
                    : "hover:bg-powder-100"
                )}
                >
                {c.label}
                </Link>
            ))}

            <Link
                href="/products"
                className="ml-auto whitespace-nowrap rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold hover:bg-powder-100"
                onMouseEnter={() => setMegaOpen(false)}
            >
                All products
            </Link>
        </nav>
            <MegaMenu
                open={megaOpen}
                categoryIndex={megaIndex}
                onClose={() => setMegaOpen(false)}
            />

        </div>
      </div>

      {/* Mobile menu drawer */}
      <div className={clsx("fixed inset-0 z-[60] lg:hidden", openMenu ? "pointer-events-auto" : "pointer-events-none")}>
        <div
          className={clsx("absolute inset-0 bg-black/35 transition-opacity", openMenu ? "opacity-100" : "opacity-0")}
          onClick={() => setOpenMenu(false)}
        />
        <div
          className={clsx(
            "absolute left-0 top-0 h-full w-[86%] max-w-sm bg-milk-100 shadow-sm transition-transform",
            openMenu ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-black/10 p-4">
            <Link href="/" className="flex items-center gap-2" onClick={() => setOpenMenu(false)}>
              <div className="h-9 w-9 rounded-full bg-powder-300 shadow-sm" />
              <span className="text-base font-semibold">DI Store</span>
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
              onClick={() => setOpenMenu(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/account"
                onClick={() => setOpenMenu(false)}
                className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-center"
              >
                Sign in
              </Link>
              <Link
                href="/cart"
                onClick={() => setOpenMenu(false)}
                className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-center"
              >
                Корзина
              </Link>
            </div>

            <div className="mt-4 space-y-1">
              {CATEGORIES.map((c) => (
                <Link
                  key={`${c.href}-${c.label}`} 
                  href={c.href}
                  onClick={() => setOpenMenu(false)}
                  className={clsx(
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium",
                    c.label === "Sale" ? "bg-powder-300" : "hover:bg-powder-100"
                  )}
                >
                  {c.label}
                  <span className="text-black/40">›</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile search overlay */}
      <div
        className={clsx("fixed inset-0 z-[70] lg:hidden", openSearch ? "pointer-events-auto" : "pointer-events-none")}
      >
        <div
          className={clsx("absolute inset-0 bg-black/35 transition-opacity", openSearch ? "opacity-100" : "opacity-0")}
          onClick={() => setOpenSearch(false)}
        />
        <div
          className={clsx(
            "absolute inset-x-0 top-0 bg-milk-100 shadow-sm transition-transform",
            openSearch ? "translate-y-0" : "-translate-y-full"
          )}
        >
          <div className="flex items-center gap-3 p-4">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
              onClick={() => setOpenSearch(false)}
              aria-label="Close search"
            >
              <X size={20} />
            </button>

            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/50" size={18} />
              <input
                autoFocus
                placeholder="Search products..."
                className="h-11 w-full rounded-full border border-black/10 bg-white px-10 text-sm outline-none focus:border-black/30"
              />
            </div>
          </div>

          <div className="px-4 pb-5 text-xs text-black/60">
            Try: “blush”, “lip oil”, “spf”, “serum”
          </div>
        </div>
      </div>
    </header>
  );
}
