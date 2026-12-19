"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { categories, products } from "@/lib/products";
import { waLink } from "@/lib/site";
import { ProductCard } from "./product-card";
import { SearchIcon, WhatsAppIcon } from "./icons";

export function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const active = params.get("category") ?? "all";
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter(
      (p) =>
        (active === "all" || p.category === active) &&
        (!term ||
          [p.name, p.subtitle, p.summary, ...p.useFor].join(" ").toLowerCase().includes(term)),
    );
  }, [active, q]);

  const setCat = (slug: string) =>
    router.replace(slug === "all" ? "/machines" : `/machines?category=${slug}`, { scroll: false });

  const activeCat = categories.find((c) => c.slug === active);

  return (
    <>
      <div className="sticky top-16 z-30 -mx-5 bg-cream/95 px-5 pt-3 pb-3 backdrop-blur">
        <label className="flex items-center gap-2 rounded-2xl border border-maroon/15 bg-white px-4 py-3 focus-within:border-maroon">
          <SearchIcon className="size-5 text-maroon/50" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search: sev, chips, dryer…"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink/40"
          />
        </label>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5">
          {[{ slug: "all", name: "All" }, ...categories].map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCat(c.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === c.slug
                  ? "bg-maroon text-brand"
                  : "border border-maroon/15 bg-white text-maroon"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 mb-4 text-sm text-ink/55">
        Showing {list.length} machine{list.length === 1 ? "" : "s"}
        {activeCat ? ` in ${activeCat.name}` : ""}
      </p>

      {list.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 2} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border-2 border-dashed border-maroon/20 bg-white p-8 text-center">
          <p className="font-display text-xl font-bold text-maroon">
            {activeCat ? `${activeCat.name}: launching soon` : "No machine found"}
          </p>
          <p className="mt-1 text-sm text-ink/60">
            Tell us what you need. We also build machines to order.
          </p>
          <a
            href={waLink(
              `Hello Hariom Food Machinery, I am looking for ${activeCat ? activeCat.name : q || "a machine"}. Do you have this?`,
            )}
            target="_blank"
            rel="noopener"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-wa px-5 py-3 font-bold text-white"
          >
            <WhatsAppIcon className="size-4" /> Ask on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
