"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/product-card";
import { PRODUCTS } from "@/lib/products";
import clsx from "clsx";

const CATS = [
  { key: "all", label: "All" },
  { key: "makeup", label: "Makeup" },
  { key: "skincare", label: "Skincare" },
  { key: "fragrance", label: "Fragrance" },
  { key: "hair", label: "Hair" },
  { key: "bath-body", label: "Bath & Body" },
  { key: "tools", label: "Tools" },
] as const;

type SortKey = "featured" | "price_asc" | "price_desc" | "rating_desc";

export default function ProductsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]["key"]>("all");
  const [min, setMin] = useState<number>(0);
  const [max, setMax] = useState<number>(20000);
  const [sort, setSort] = useState<SortKey>("featured");
  const [mobileFilters, setMobileFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesQ =
        q.trim().length === 0 ||
        (p.brand + " " + p.title).toLowerCase().includes(q.toLowerCase());
      const matchesCat = cat === "all" ? true : p.category === cat;
const matchesPrice = p.price >= min && p.price <= max;
      console.log({ cat, min, max, q, first: PRODUCTS[0] });

      return matchesQ && matchesCat && matchesPrice;
    });

    switch (sort) {
      case "price_asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating_desc":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        // featured = как есть
        break;
    }
    return list;
  }, [q, cat, min, max, sort]);

  const Filters = (
    <div className="space-y-6">
      <div>
        <div className="text-sm font-semibold">Category</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCat(c.key)}
              className={clsx(
                "rounded-full px-3 py-1.5 text-sm font-medium",
                cat === c.key ? "bg-powder-300 shadow-sm" : "bg-white border border-black/10 hover:bg-powder-100"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-semibold">Price</div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(Number(e.target.value || 0))}
            className="h-11 rounded-2xl border border-black/10 bg-white px-4 text-sm outline-none focus:border-black/30"
            placeholder="Min"
          />
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(Number(e.target.value || 0))}
            className="h-11 rounded-2xl border border-black/10 bg-white px-4 text-sm outline-none focus:border-black/30"
            placeholder="Max"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setMin(0);
            setMax(200);
          }}
          className="mt-2 text-xs font-semibold text-black/60 hover:text-black"
        >
          Reset price
        </button>
      </div>
    </div>
  );

  return (
    <div className="pt-6 pb-16">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <p className="mt-1 text-sm text-black/60">DI Store catalog — фильтры как у большого ритейла</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 lg:w-[420px]">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products..."
              className="h-11 w-full rounded-full border border-black/10 bg-white px-4 text-sm outline-none focus:border-black/30"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileFilters(true)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-black/10 bg-white px-4 text-sm font-semibold hover:bg-powder-100 lg:hidden"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-11 rounded-full border border-black/10 bg-white px-4 text-sm font-semibold outline-none focus:border-black/30"
          >
            <option value="featured">Sort: Featured</option>
            <option value="rating_desc">Rating (high)</option>
            <option value="price_asc">Price (low)</option>
            <option value="price_desc">Price (high)</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Desktop filters */}
        <aside className="hidden lg:block">
          <div className="rounded-3xl border border-black/10 bg-milk-50 p-5 shadow-sm">
            <div className="text-sm font-semibold">Filters</div>
            <div className="mt-4">{Filters}</div>
          </div>
        </aside>

        {/* Grid */}
        <section>
          <div className="mb-3 text-sm text-black/60">
            Showing <span className="font-semibold text-black">{filtered.length}</span> items
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile filters bottom-sheet */}
      <div className={clsx("fixed inset-0 z-[80] lg:hidden", mobileFilters ? "pointer-events-auto" : "pointer-events-none")}>
        <div
          className={clsx("absolute inset-0 bg-black/35 transition-opacity", mobileFilters ? "opacity-100" : "opacity-0")}
          onClick={() => setMobileFilters(false)}
        />
        <div
          className={clsx(
            "absolute inset-x-0 bottom-0 rounded-t-3xl bg-milk-100 shadow-sm transition-transform",
            mobileFilters ? "translate-y-0" : "translate-y-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-black/10 p-4">
            <div className="text-base font-semibold">Filters</div>
            <button
              type="button"
              onClick={() => setMobileFilters(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          <div className="max-h-[70vh] overflow-auto p-4">
            {Filters}
            <button
              type="button"
              onClick={() => setMobileFilters(false)}
              className="mt-6 w-full rounded-2xl bg-ink py-3 text-sm font-semibold text-white"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
