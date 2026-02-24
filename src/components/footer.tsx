import Link from "next/link";

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block text-sm text-black/70 hover:text-black"
    >
      {label}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/10 bg-milk-50">
      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-lg font-semibold">Shop</div>
            <div className="mt-4 space-y-3">
              <FooterLink href="/category/makeup" label="Makeup" />
              <FooterLink href="/category/skincare" label="Skincare" />
              <FooterLink href="/category/fragrance" label="Fragrance" />
              <FooterLink href="/sale" label="Sale" />
            </div>
          </div>

          <div>
            <div className="text-lg font-semibold">Help</div>
            <div className="mt-4 space-y-3">
              <FooterLink href="/faq" label="FAQ" />
              <FooterLink href="/contacts" label="Contacts" />
              <FooterLink href="/shipping" label="Shipping & Returns" />
            </div>
          </div>

          <div>
            <div className="text-lg font-semibold">About</div>
            <div className="mt-4 space-y-3">
              <FooterLink href="/about" label="About DI Store" />
              <FooterLink href="/privacy" label="Privacy Policy" />
              <FooterLink href="/terms" label="Terms" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-black/60">© 2026 DI Store</div>
          <div className="text-sm text-black/60">Powder pink • Milk aesthetic</div>
        </div>
      </div>
    </footer>
  );
}
