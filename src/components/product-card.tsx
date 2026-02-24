"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Star } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import type { Product } from "@/lib/products";

export default function ProductCard({ p }: { p: Product }) {
  const add = useCart((s) => s.add);
  const [liked, setLiked] = useState(false);

  return (
    <Link href={`/product/${p.id}`} className="group block min-w-0 bg-white pb-3 pl-3">
      {/* IMAGE AREA (Sephora tile) */}
      <div className="relative aspect-square bg-white">
        <Image
          src={p.image}
          alt={`${p.brand} ${p.title}`}
          fill
          className="object-contain p-6"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={false}
        />

        {/* badge top-left */}
        {/* {p.badge ? (
          <span className="absolute left-2 top-2 z-10 rounded-md bg-black px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
            {String(p.badge).toUpperCase()}
          </span>
        ) : null} */}

        {/* wishlist top-right */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setLiked((v) => !v);
          }}
          className="absolute right-2 top-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/10"
          aria-label="Wishlist"
        >
          <Heart size={18} className={liked ? "fill-black text-black" : "text-black"} />
        </button>
      </div>

      {/* TEXT */}
      <div className="pt-3">
        <div className="text-[13px] font-extrabold uppercase tracking-wide text-black">
          {p.brand}
        </div>

        <div className="mt-1 text-[14px] leading-snug text-black line-clamp-2 min-h-[2.6rem]">
          {p.title}
        </div>

        <div className="mt-2 flex items-center gap-2 text-[12px] text-black">
          <span className="inline-flex items-center gap-1">
            <Star size={14} className="fill-black text-black" />
            <span className="font-semibold">{p.rating.toFixed(1)}</span>
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="text-[16px] fomt-bold text-black">{p.price}c</div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              add(p);
            }}
            className="h-9 rounded-full bg-powder-200 px-4 text-[13px] font-semibold text-black hover:opacity-90 mr-3"
          >
            Добавить
          </button>
        </div>
      </div>
    </Link>
  );
}
