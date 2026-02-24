"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function PromoCard({
  title,
  desc,
  href,
}: {
  title: string;
  desc: string;
  href: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // пока не смонтировалось — показываем стабильную заглушку (одинаково везде)
  if (!mounted) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
        <div className="h-4 w-24 rounded bg-black/10" />
        <div className="mt-3 h-3 w-40 rounded bg-black/10" />
        <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-powder-200/70 blur-2xl" />
      </div>
    );
  }

  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-sm hover:bg-powder-100"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold">{title}</div>
          <div className="mt-1 text-sm text-black/60">{desc}</div>
        </div>

        {/* вместо svg */}
        <div className="h-10 w-10 rounded-full bg-powder-200 shadow" />
      </div>

      <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-powder-200/70 blur-2xl" />
    </Link>
  );
}
