import Link from "next/link";

const CATS = [
  { name: "Makeup", emoji: "💄", href: "/products" }, //?cat=makeup
  { name: "Skincare", emoji: "🧴", href: "/products" }, //?cat=skincare
  { name: "Fragrance", emoji: "🌸", href: "/products" }, //?cat=fragrance
  { name: "Hair", emoji: "💇‍♀️", href: "/products" }, //?cat=hair
  { name: "Tools", emoji: "🖌️", href: "/products" }, //?cat=tools
  { name: "Bath & Body", emoji: "🫧", href: "/products" }, //?cat=bath-body
  { name: "Mini Size", emoji: "✨", href: "/products" }, //?cat=mini
  { name: "Brands", emoji: "🏷️", href: "/products" }, ///brands
];

export default function CategoryRow() {
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Shop by category</h2>
        <Link href="/products" className="text-sm font-semibold text-black/60 hover:text-black">
          Все товары
        </Link>
      </div>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {CATS.map((c) => (
          <Link
            key={c.name}
            href={`/products`}
            className="min-w-[150px] rounded-3xl border border-black/10 bg-white p-4 shadow-sm hover:bg-powder-100"
          >
            <div className="text-xl">{c.emoji}</div>
            <div className="mt-2 text-sm font-semibold">{c.name}</div>
            <div className="text-xs text-black/60">Explore</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
