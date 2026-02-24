"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import Image from "next/image";


export default function CartPage() {
  const items = useCart((s) => s.items);
  const inc = useCart((s) => s.inc);
  const dec = useCart((s) => s.dec);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const subtotal = useCart((s) => s.subtotal());

  return (
    <div className="pt-6 pb-16">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Корзина</h1>
        </div>
        {items.length ? (
          <button
            type="button"
            onClick={clear}
            className="text-sm font-semibold text-black/60 hover:text-black"
          >
            Очистить
          </button>
        ) : null}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="text-lg font-semibold">Your cart is empty</div>
          <p className="mt-2 text-sm text-black/60">
            Go back to the catalog and add something cute ✨
          </p>
          <Link
            href="/products"
            className="mt-5 inline-flex rounded-2xl bg-ink px-5 py-3 text-sm font-semibold text-white"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-3">

            {items.map((it) => (
              <div
                key={it.id}
                className="flex gap-4 rounded-3xl border border-black/10 bg-white p-4 shadow-sm"
              >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">

                 <Image
                    src={it.product.image}
                    alt={`${it.product.brand} ${it.product.title}`}
                    fill
                    className="object-contain p-2"
                    sizes="80px"
                />
                </div>

                <div className="flex-1">
                  <div className="text-xs font-semibold text-black/60">
                    {it.product.brand}
                  </div>
                  <div className="mt-1 text-sm font-semibold">
                    {it.product.title}
                  </div>
                  <div className="mt-2 text-sm font-semibold">
                    {(it.qty * it.product.price)}с
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => dec(it.id)}
                      className="h-10 w-10 rounded-2xl border border-black/10 bg-white text-lg font-semibold hover:bg-powder-100"
                    >
                      −
                    </button>
                    <div className="min-w-10 text-center text-sm font-semibold">
                      {it.qty}
                    </div>
                    <button
                      type="button"
                      onClick={() => inc(it.id)}
                      className="h-10 w-10 rounded-2xl border border-black/10 bg-white text-lg font-semibold hover:bg-powder-100"
                    >
                      +
                    </button>

                    <button
                      type="button"
                      onClick={() => remove(it.id)}
                      className="ml-auto text-sm font-semibold text-black/60 hover:text-black"
                    >
                      Удалить
                    </button>
                  </div>
                </div>

                {/* <div className="text-sm font-semibold">
                  {(it.qty * it.product.price).toFixed(2)}с
                </div> */}
              </div>
            ))}
          </div>

          <aside className="h-fit mt-10 rounded-3xl border border-black/10 bg-milk-50 p-5 shadow-sm">
            <div className="text-sm font-semibold">Summary</div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-black/60">Subtotal</span>
                <span className="font-semibold">{subtotal.toFixed(2)}с</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Shipping</span>
                <span className="font-semibold">0с</span>
              </div>
              <div className="border-t border-black/10 pt-2 flex justify-between">
                <span className="text-black/60">Total</span>
                <span className="text-base font-semibold">
                  {subtotal.toFixed(2)}с
                </span>
              </div>
            </div>

            <button className="mt-5 w-full rounded-2xl bg-ink py-3 text-sm font-semibold text-white hover:opacity-90">
              Checkout
            </button>

          </aside>
        </div>
      )}
    </div>
  );
}
