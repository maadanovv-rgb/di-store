"use client";

import dynamic from "next/dynamic";

const HomeClient = dynamic(() => import("@/components/home-client"), {
  ssr: false,
  loading: () => (
    <div className="pt-10 text-sm text-black/60">Loading…</div>
  ),
});

export default function Page() {
  return <HomeClient />;
}
