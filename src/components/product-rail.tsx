"use client";

import Link from "next/link";
import ProductCard from "@/components/product-card";
import { PRODUCTS } from "@/lib/products";

export default function ProductRail({
  title,
  subtitle,
  href = "/products",
  filter,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  filter?: (p: (typeof PRODUCTS)[number]) => boolean;
}) {
  const list = (filter ? PRODUCTS.filter(filter) : PRODUCTS).slice(0, 10);

  return (
    <section className="mt-10">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {subtitle ? <div className="text-sm text-black/60">{subtitle}</div> : null}
        </div>
        <Link href={href} className="text-sm font-semibold text-black/60 hover:text-black">
          See more
        </Link>
      </div>

      <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
        {list.map((p) => (
          <div key={p.id} className="min-w-[240px]">
            <ProductCard p={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
