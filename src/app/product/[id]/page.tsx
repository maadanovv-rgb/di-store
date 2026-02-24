"use client";

import { useParams } from "next/navigation";
import { PRODUCTS } from "@/lib/products";
import { Star, Heart } from "lucide-react";
import { useState } from "react";
import ProductCard from "@/components/product-card";
import { useCart } from "@/lib/cart-store";
import Image from "next/image";



export default function ProductPage() {
  const params = useParams();
  const product = PRODUCTS.find((p) => p.id === params.id);

  const [liked, setLiked] = useState(false);

  const add = useCart((s) => s.add);

  if (!product) {
    return <div className="pt-10">Product not found</div>;
  }

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  return (
    <div className="pt-8 pb-20">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="relative w-full overflow-hidden rounded-3xl bg-white aspect-square">
            <Image
                src={product.image}
                alt={`${product.brand} ${product.title}`}
                fill
                className="object-contain p-8 transition-transform duration-300 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
            />
        </div>


        {/* Info */}
        <div>
          <div className="text-sm font-semibold text-black/60">
            {product.brand}
          </div>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1">
              <Star size={16} className="fill-black" />
              <span className="font-semibold">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-black/60">
              ({new Intl.NumberFormat("en-US").format(product.reviews)} reviews)
            </span>
          </div>

          <div className="mt-8 text-sm text-black/70 leading-relaxed">
            Назначение: Интенсивное увлажнение для сухой и обезвоженной кожи.
            Действие:
            Мгновенный эффект: Устраняет чувство стянутости сразу после нанесения.
            Долгосрочный результат: Разглаживает мелкие морщины за счет глубокого увлажнения при регулярном использовании.
            Уход: Повышает эластичность, защищает от потери влаги.
            Преимущества: Легкая текстура, быстро впитывается, не оставляет липкого слоя.
            Применение: Наносить 2-3 капли на очищенную кожу лица перед кремом. 
          </div>

          <div className="mt-6 text-2xl font-semibold">
            {product.price}с
          </div>

          <div className="mt-6 flex gap-3">
            <button onClick={() => add(product)} className="flex-1 rounded-2xl bg-ink py-4 text-sm font-semibold text-white hover:opacity-90">
              Добвить в корзину
            </button>

            <button
              onClick={() => setLiked((v) => !v)}
              className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-black/10 bg-white hover:bg-powder-100"
            >
              <Heart size={20} className={liked ? "fill-black" : ""} />
            </button>
          </div>

          <div className="mt-8 text-sm text-black/70 leading-relaxed">
            Premium formula designed for smooth finish and long-lasting wear.
            Loved by thousands. DI Store curated selection.
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight">
          You may also like
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {related.slice(0, 4).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
