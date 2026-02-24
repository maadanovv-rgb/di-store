"use client";

import Link from "next/link";
import clsx from "clsx";

type MegaItem = { label: string; href: string };
type MegaSection = { title: string; items: MegaItem[] };

export type MegaCategory = {
  label: string;
  href: string;
  sections: MegaSection[];
  promo: { title: string; desc: string; cta: string; href: string };
};

export const MEGA: MegaCategory[] = [
  {
    label: "Makeup",
    href: "/category/makeup",
    sections: [
      {
        title: "Face",
        items: [
          { label: "Foundation", href: "/products?cat=makeup&q=foundation" },
          { label: "Concealer", href: "/products?cat=makeup&q=concealer" },
          { label: "Blush", href: "/products?cat=makeup&q=blush" },
          { label: "Highlighter", href: "/products?cat=makeup&q=highlighter" },
        ],
      },
      {
        title: "Lips",
        items: [
          { label: "Lip Oil", href: "/products?cat=makeup&q=lip%20oil" },
          { label: "Lipstick", href: "/products?cat=makeup&q=lipstick" },
          { label: "Gloss", href: "/products?cat=makeup&q=gloss" },
        ],
      },
      {
        title: "Eyes",
        items: [
          { label: "Mascara", href: "/products?cat=makeup&q=mascara" },
          { label: "Eyeliner", href: "/products?cat=makeup&q=liner" },
          { label: "Brows", href: "/products?cat=makeup&q=brow" },
        ],
      },
    ],
    promo: {
      title: "Soft blush season",
      desc: "Пудровые оттенки и лёгкий glow — подборка недели.",
      cta: "Shop Blush",
      href: "/products?cat=makeup&q=blush",
    },
  },
  {
    label: "Skincare",
    href: "/category/skincare",
    sections: [
      {
        title: "Treat",
        items: [
          { label: "Serums", href: "/products?cat=skincare&q=serum" },
          { label: "Toners", href: "/products?cat=skincare&q=toner" },
          { label: "Masks", href: "/products?cat=skincare&q=mask" },
        ],
      },
      {
        title: "Protect",
        items: [
          { label: "SPF", href: "/products?cat=skincare&q=spf" },
          { label: "Moisturizers", href: "/products?cat=skincare&q=moisturizer" },
        ],
      },
      {
        title: "Cleanse",
        items: [
          { label: "Cleansers", href: "/products?cat=skincare&q=cleanser" },
          { label: "Exfoliants", href: "/products?cat=skincare&q=exfoliant" },
        ],
      },
    ],
    promo: {
      title: "Glass skin routine",
      desc: "Сыворотки + SPF — база для идеальной кожи.",
      cta: "Shop SPF",
      href: "/products?cat=skincare&q=spf",
    },
  },
  {
    label: "Fragrance",
    href: "/category/fragrance",
    sections: [
      { title: "Type", items: [{ label: "Eau de Parfum", href: "/products?cat=fragrance&q=parfum" }, { label: "Mists", href: "/products?cat=fragrance&q=mist" }] },
      { title: "Mood", items: [{ label: "Fresh", href: "/products?cat=fragrance&q=fresh" }, { label: "Warm", href: "/products?cat=fragrance&q=warm" }] },
      { title: "Sets", items: [{ label: "Discovery Sets", href: "/products?cat=fragrance&q=set" }] },
    ],
    promo: {
      title: "Signature scent",
      desc: "Подбери аромат под настроение.",
      cta: "Explore",
      href: "/products?cat=fragrance",
    },
  },
];

export default function MegaMenu({
  open,
  categoryIndex,
  onClose,
}: {
  open: boolean;
  categoryIndex: number;
  onClose: () => void;
}) {
  const cat = MEGA[categoryIndex];

  return (
    <div
      className={clsx(
        "absolute left-0 right-0 top-full hidden lg:block",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
      onMouseLeave={onClose}
    >
      {/* overlay */}
      <div
        className={clsx(
          "fixed inset-0 top-[112px] bg-black/20 transition-opacity",
          open ? "opacity-100" : "opacity-0"
        )}
        onMouseEnter={onClose}
      />

      {/* panel */}
      <div
        className={clsx(
          "relative mx-auto max-w-[1320px] px-6 lg:px-8",
          open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
          "transition-all"
        )}
      >
        <div className="mt-2 rounded-3xl border border-black/10 bg-white shadow-lg">
          <div className="grid gap-6 p-6 lg:grid-cols-[1fr_1fr_1fr_340px]">
            {/* sections */}
            {cat.sections.slice(0, 3).map((s) => (
              <div key={s.title}>
                <div className="text-sm font-semibold">{s.title}</div>
                <div className="mt-3 space-y-2">
                  {s.items.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      className="block text-sm text-black/60 hover:text-black"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* promo */}
            <div className="relative overflow-hidden rounded-3xl bg-powder-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wide text-black/60">
                Featured
              </div>
              <div className="mt-2 text-lg font-semibold">{cat.promo.title}</div>
              <p className="mt-2 text-sm text-black/70">{cat.promo.desc}</p>
              <Link
                href={cat.promo.href}
                className="mt-4 inline-flex rounded-2xl bg-ink px-4 py-2.5 text-sm font-semibold text-white"
              >
                {cat.promo.cta}
              </Link>

              <div className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
            </div>
          </div>

          <div className="border-t border-black/10 px-6 py-4">
            <Link href={cat.href} className="text-sm font-semibold hover:underline">
              Shop all {cat.label} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
