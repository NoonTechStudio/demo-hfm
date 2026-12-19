import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/lib/products";
import { site, waLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="mt-16 bg-maroon-deep pb-28 text-brand-soft/80 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <span className="grid size-14 place-items-center rounded-full bg-brand">
              <Image src="/logo-mark.png" alt="Hariom logo" width={44} height={44} />
            </span>
            <div>
              <p className="font-display text-xl font-extrabold text-brand">Hariom</p>
              <p className="text-[10px] font-bold tracking-widest text-brand/70">
                FOOD MACHINERY & TOOLS
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Manufacturer & exporter of namkeen and snack processing machinery from Indore, India.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-brand hover:bg-brand hover:text-maroon">
              <InstagramIcon className="size-5" />
            </a>
            <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-brand hover:bg-brand hover:text-maroon">
              <FacebookIcon className="size-5" />
            </a>
            <a href={waLink("Hello Hariom Food Machinery!")} target="_blank" rel="noopener" aria-label="WhatsApp"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-brand hover:bg-wa hover:text-white">
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-2">
          <div>
            <h3 className="font-display font-bold text-brand">Machines</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/machines/${p.slug}`} className="hover:text-brand">{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display font-bold text-brand">Categories</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {categories.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/machines?category=${c.slug}`} className="hover:text-brand">{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h3 className="font-display font-bold text-brand">Reach Us</h3>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex gap-2">
              <PinIcon className="mt-0.5 size-4 shrink-0 text-brand" />
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="hover:text-brand">{site.address}</a>
            </li>
            <li className="flex gap-2">
              <PhoneIcon className="mt-0.5 size-4 shrink-0 text-brand" />
              <a href={site.phoneHref} className="hover:text-brand">{site.phoneDisplay}</a>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
            <span className="rounded-md border border-brand/40 px-2 py-1">GST: {site.gst}</span>
            <span className="rounded-md border border-brand/40 px-2 py-1">IEC: {site.iec}</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 text-xs text-brand-soft/50">
        © 2026 {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
