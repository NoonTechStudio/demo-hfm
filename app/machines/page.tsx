import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Machines",
  description: "Sev machines, dryers, fryers & biomass burners for namkeen and snack processing.",
};

export default function MachinesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-6">
      <p className="text-xs font-bold tracking-[0.2em] text-maroon-soft">PRODUCT CATALOGUE</p>
      <h1 className="mt-1 font-display text-3xl font-extrabold text-maroon sm:text-4xl">Our Machines</h1>
      <p className="mt-1 text-[15px] text-ink/60">
        Tap any machine for full specs, or send an enquiry on WhatsApp.
      </p>
      <Suspense
        fallback={
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        }
      >
        <Catalog />
      </Suspense>
    </div>
  );
}
