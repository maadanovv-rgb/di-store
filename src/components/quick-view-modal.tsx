"use client";

import { X, Star, Heart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import type { Product } from "@/lib/products";

export default function QuickViewModal({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  const add = useCart((s) => s.add);
  const [liked, setLiked] = useState(false);

  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl rounded-3xl bg-white p-6 shadow-2xl">
        {/* close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 hover:bg-black/5"
        >
          <X size={18} />
        </button>

        <div className="grid gap-8 md:grid-cols-2">
          {/* image */}
          <div className="aspect-square rounded-3xl bg-powder-200" />

          {/* info */}
          <div>
            <div className="text-sm font-semibold text-black/60">
              {product.brand}
            </div>

            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              {product.title}
            </h2>

            <div className="mt-3 flex items-center gap-2 text-sm">
              <Star size={16} className="fill-black" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-black/60">
                ({product.reviews} reviews)
              </span>
            </div>

            <div className="mt-5 text-2xl font-semibold">
              {product.price}с
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => add(product)}
                className="flex-1 rounded-2xl bg-ink py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Добавить в корзину
              </button>

              <button
                onClick={() => setLiked((v) => !v)}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white hover:bg-powder-100"
              >
                <Heart size={18} className={liked ? "fill-black" : ""} />
              </button>
            </div>

            <p className="mt-6 text-sm text-black/70 leading-relaxed">
              Premium formula designed for smooth finish and long-lasting wear.
              DI Store curated selection with soft powder aesthetic.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
