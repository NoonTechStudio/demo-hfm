import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { productInquiry } from "@/lib/site";
import { ArrowRight, WhatsAppIcon } from "./icons";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-maroon/10 bg-white shadow-[0_2px_20px_-8px_rgb(107_21_25/0.25)] transition hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgb(107_21_25/0.35)]">
      <Link href={`/machines/${product.slug}`} className="relative block aspect-[4/3] bg-gradient-to-b from-white to-[#f1efec]">
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-contain p-3 transition duration-500 group-hover:scale-105"
          preload={priority}
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-maroon px-3 py-1 text-[11px] font-bold tracking-wide text-brand">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/machines/${product.slug}`}>
          <h3 className="font-display text-lg font-bold leading-tight text-maroon">{product.name}</h3>
          <p className="mt-0.5 text-sm text-ink/60">{product.subtitle}</p>
        </Link>
        <dl className="mt-3 grid grid-cols-3 gap-1.5">
          {product.highlights.map((h) => (
            <div key={h.label} className="rounded-xl bg-brand-soft/70 px-2 py-1.5 text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-maroon/60">{h.label}</dt>
              <dd className="text-[13px] font-bold text-maroon">{h.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex gap-2 pt-1">
          <a
            href={productInquiry(product.name)}
            target="_blank"
            rel="noopener"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-wa py-2.5 text-sm font-bold text-white hover:brightness-95"
          >
            <WhatsAppIcon className="size-4" /> Enquire
          </a>
          <Link
            href={`/machines/${product.slug}`}
            className="flex items-center justify-center gap-1 rounded-xl border border-maroon/20 px-4 py-2.5 text-sm font-bold text-maroon hover:bg-maroon hover:text-brand"
          >
            Details <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
