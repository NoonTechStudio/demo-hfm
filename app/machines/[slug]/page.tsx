import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery";
import { InquiryForm } from "@/components/inquiry-form";
import { SavingsCalculator } from "@/components/savings-calculator";
import { ProductCard } from "@/components/product-card";
import { CheckIcon, ChevronLeft, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { getCategory, getProduct, products } from "@/lib/products";
import { productInquiry, site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/machines/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name}: ${p.subtitle}. ${p.summary}`,
    openGraph: { images: [p.images[0].src] },
  };
}

export default function ProductPage({ params }: PageProps<"/machines/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-5 pt-4">
      <div className="h-5 w-40 rounded bg-maroon/10" />
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div className="aspect-square rounded-3xl bg-white sm:aspect-[4/3]" />
        <div className="space-y-4">
          <div className="h-9 w-3/4 rounded-lg bg-maroon/10" />
          <div className="h-5 w-1/2 rounded bg-maroon/10" />
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-16 rounded-2xl bg-brand/50" />
            ))}
          </div>
          <div className="h-24 rounded-2xl bg-maroon/5" />
        </div>
      </div>
    </div>
  );
}

async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const related = products.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <div className="pb-24 md:pb-0">
      <div className="mx-auto max-w-6xl px-5 pt-4">
        <nav className="flex items-center gap-1 text-sm text-ink/55">
          <Link href="/machines" className="flex items-center gap-1 font-semibold text-maroon">
            <ChevronLeft className="size-4" /> Machines
          </Link>
          {cat && (
            <>
              <span>/</span>
              <Link href={`/machines?category=${cat.slug}`} className="truncate hover:text-maroon">
                {cat.name}
              </Link>
            </>
          )}
        </nav>

        <div className="mt-4 grid gap-8 md:grid-cols-2">
          <Gallery images={p.images} badge={p.badge} />

          <div>
            <h1 className="font-display text-3xl font-extrabold leading-tight text-maroon sm:text-4xl">{p.name}</h1>
            <p className="mt-1 text-lg font-medium text-maroon-soft">{p.subtitle}</p>

            <dl className="mt-5 grid grid-cols-3 gap-2">
              {p.highlights.map((h) => (
                <div key={h.label} className="rounded-2xl bg-brand p-3 text-center">
                  <dt className="text-[10px] font-bold tracking-wider text-maroon/65 uppercase">{h.label}</dt>
                  <dd className="mt-0.5 font-display text-base font-extrabold text-maroon sm:text-lg">{h.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 leading-relaxed text-ink/75">{p.summary}</p>

            <div className="mt-5">
              <p className="text-xs font-bold tracking-[0.18em] text-maroon-soft">IDEAL FOR</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.useFor.map((u) => (
                  <span key={u} className="rounded-full border border-maroon/15 bg-white px-3 py-1 text-sm font-semibold text-maroon">
                    {u}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 hidden gap-3 md:flex">
              <a
                href={productInquiry(p.name)}
                target="_blank"
                rel="noopener"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-wa py-4 font-bold text-white shadow-md"
              >
                <WhatsAppIcon className="size-5" /> Enquire on WhatsApp
              </a>
              <a href={site.phoneHref} className="flex items-center gap-2 rounded-2xl bg-maroon px-6 py-4 font-bold text-brand">
                <PhoneIcon className="size-5" /> Call
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-maroon">Technical Specifications</h2>
              <div className="mt-3 overflow-hidden rounded-2xl border border-maroon/10 bg-white">
                <table className="w-full text-[15px]">
                  <tbody>
                    {p.specs.map((s, i) => (
                      <tr key={s.label} className={i % 2 ? "bg-brand-soft/40" : ""}>
                        <th className="w-2/5 border-r border-maroon/10 bg-maroon/[0.04] px-4 py-3 text-left align-top font-semibold text-maroon">
                          {s.label}
                        </th>
                        <td className="px-4 py-3 text-ink/80">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {p.catalog && (
                <a
                  href={p.catalog}
                  target="_blank"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-maroon underline decoration-brand-deep decoration-2 underline-offset-4"
                >
                  View export catalogue sheet →
                </a>
              )}
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-maroon">Key Features</h2>
              <ul className="mt-3 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 rounded-2xl bg-white p-3.5">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-maroon">
                      <CheckIcon className="size-3.5" />
                    </span>
                    <span className="text-ink/80">{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="md:sticky md:top-24 md:self-start">
            <div id="enquire" className="rounded-3xl border-2 border-brand bg-brand-soft/50 p-5">
              <h2 className="font-display text-xl font-bold text-maroon">Get best price</h2>
              <p className="mb-4 text-sm text-ink/60">Fill in two details, we reply on WhatsApp.</p>
              <InquiryForm product={p.name} />
            </div>
          </aside>
        </div>

        {p.slug === "biomass-pellet-burner" && (
          <section id="savings" className="mx-auto mt-14 max-w-xl scroll-mt-24">
            <SavingsCalculator />
          </section>
        )}

        <section className="mt-14">
          <h2 className="mb-4 font-display text-2xl font-bold text-maroon">You may also need</h2>
          <div className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:px-0">
            {related.map((r) => (
              <div key={r.slug} className="w-72 shrink-0 snap-start md:w-auto">
                <ProductCard product={r} />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Mobile sticky inquiry bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-maroon/10 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a
          href={site.phoneHref}
          aria-label="Call"
          className="grid w-14 place-items-center rounded-2xl bg-maroon text-brand"
        >
          <PhoneIcon className="size-5" />
        </a>
        <a
          href={productInquiry(p.name)}
          target="_blank"
          rel="noopener"
          className="wa-pulse flex flex-1 items-center justify-center gap-2 rounded-2xl bg-wa py-3.5 font-bold text-white"
        >
          <WhatsAppIcon className="size-5" /> Enquire on WhatsApp
        </a>
      </div>
    </div>
  );
}
