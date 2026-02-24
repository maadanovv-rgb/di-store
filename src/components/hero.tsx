import { Link } from "lucide-react";
import PromoCard from "@/components/promo-card";


export default function Hero() {
  return (
    <section className="mt-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl bg-powder-200 p-6 shadow-sm lg:col-span-2">
          <div className="max-w-md">
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Di Store — Мир макияжа и ухода
            </h1>
            <p className="mt-2 text-sm text-black/70">
              Идеальные подборки ухода и макияжа — быстро и со вкусом.
            </p>
            <div className="mt-5 flex gap-3">
              <Link
                href="/products"
                className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-90"
              >
                Shop New
              </Link>
              <Link
                href="/sale"
                className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold hover:bg-black/5"
              >
                Browse Offers
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 left-16 h-72 w-72 rounded-full bg-powder-300/50 blur-2xl" />
        </div>

        <div className="grid gap-4">
          <PromoCard title="Skincare" desc="Сыворотки, SPF, маски" href="/products" />
          <PromoCard title="Makeup" desc="Блаш, тинты, lip oils" href="/products" />
        </div>
      </div>
    </section>
  );
}

// function PromoCard({
//   title,
//   desc,
//   href,
// }: {
//   title: string;
//   desc: string;
//   href: string;
// }) {
//   return (
//     <Link
//       href={href}
//       className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-sm hover:bg-powder-100"
//     >
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <div className="text-base font-semibold">{title}</div>
//           <div className="mt-1 text-sm text-black/60">{desc}</div>
//         </div>

//         {/* decorative bubble (вместо svg) */}
//         <div className="h-10 w-10 rounded-full bg-powder-200 shadow" />
//       </div>

//       <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-powder-200/70 blur-2xl" />
//     </Link>
//   );
// }
