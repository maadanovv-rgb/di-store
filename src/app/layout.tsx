import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Sparkles from "@/components/Sparkles";

export const metadata: Metadata = {
  title: "DI Store",
  description: "Beauty storefront",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="relative bg-transparent text-ink antialiased">
        <Sparkles />
        <Header />
        <main className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 pb-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
