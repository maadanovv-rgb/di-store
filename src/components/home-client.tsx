"use client";

import Hero from "@/components/hero";
import CategoryRow from "@/components/category-row";
import ProductRail from "@/components/product-rail";

export default function Page() {
  return (
    <div className="pb-16">
      <Hero />
      <CategoryRow />

      <div className="mt-10 space-y-12">
        <ProductRail title="New" subtitle="Свежие поступления" />
        <ProductRail title="Bestsellers" subtitle="Хиты продаж" />
        <ProductRail title="Sale" subtitle="Скидки и наборы" />
      </div>
    </div>
  );
}
