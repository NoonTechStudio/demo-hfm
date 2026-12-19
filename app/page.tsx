import Image from "next/image";
import Link from "next/link";
import { categories, getProduct, products } from "@/lib/products";
import { site, waLink } from "@/lib/site";
import { ProductCard } from "@/components/product-card";
import { SectionHead } from "@/components/section";
import { SavingsCalculator } from "@/components/savings-calculator";
import {
  ArrowRight,
  CategoryIcon,
  CheckIcon,
  GlobeIcon,
  InstagramIcon,
  ShieldIcon,
  TruckIcon,
  WhatsAppIcon,
  WrenchIcon,
} from "@/components/icons";

const snacks = ["Sev", "Bhujia", "Gathiya", "Ratlami Sev", "Potato Chips", "Banana Chips", "Farsan", "Mixture", "Papdi", "Chakli"];

const line = [
  { step: "Extrude", slug: "sev-machine-8-5-inch", note: "Shape dough into sev & namkeen" },
  { step: "Fry", slug: "namkeen-batch-fryer", note: "Even, golden frying" },
  { step: "Heat", slug: "biomass-pellet-burner", note: "Cut fuel bills by up to 50%" },
  { step: "De-oil", slug: "dryer-machine", note: "Remove extra oil in 3–5 min" },
];

const faqs = [
  {
    q: "How do I get the price of a machine?",
    a: "Tap the green WhatsApp button on any machine. Your enquiry reaches us directly and we reply with the latest price, delivery time and options.",
  },
  {
    q: "Do you deliver outside Indore and export?",
    a: "Yes. We supply across India and we are IEC registered for export. Share your city or country on WhatsApp for a freight quote.",
  },
  {
    q: "Can machines be customised to my capacity?",
    a: "Yes. Discs, motor, capacity and material grade can be adjusted to your product and production target.",
  },
  {
    q: "Do you help with installation and spares?",
    a: "We guide you on setup and keep discs, jali and common spares available, so your production keeps running.",
  },
];

export default function Home() {
  const featured = products.filter((p) => p.featured);
  const hero = getProduct("sev-machine-8-5-inch")!;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand">
        <div className="dot-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-24 -bottom-24 size-72 rounded-full bg-brand-deep/60 blur-2xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pt-6 pb-10 md:grid-cols-2 md:py-16">
          <div className="rise">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-1 text-[11px] font-bold tracking-wide text-brand">
              <GlobeIcon className="size-3.5" /> EXPORT QUALITY · MADE IN INDORE
            </span>
            <h1 className="mt-4 font-display text-[2.35rem] font-extrabold leading-[1.05] text-maroon sm:text-5xl lg:text-6xl">
              Machines that make <span className="relative whitespace-nowrap">
                <span className="relative z-10">namkeen</span>
                <span className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded bg-white/70" />
              </span>{" "}
              faster & better.
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-maroon/80">
              Sev machines, fryers, dryers & biomass burners. Everything for snacks processing,
              built in food-grade stainless steel.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink("Hello Hariom Food Machinery, please share your machine catalogue & prices.")}
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center gap-2 rounded-2xl bg-wa px-6 py-4 font-bold text-white shadow-lg shadow-green-900/20"
              >
                <WhatsAppIcon className="size-5" /> Get Price on WhatsApp
              </a>
              <Link
                href="/machines"
                className="flex items-center justify-center gap-2 rounded-2xl bg-maroon px-6 py-4 font-bold text-brand"
              >
                Explore Machines <ArrowRight className="size-5" />
              </Link>
            </div>
          </div>

          <div className="rise relative" style={{ animationDelay: "120ms" }}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl shadow-maroon/25">
              <Image
                src={hero.images[0].src}
                alt={hero.images[0].alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain p-2"
                preload
              />
            </div>
            <div className="absolute -bottom-4 left-3 rounded-2xl bg-maroon px-4 py-2.5 text-brand shadow-xl">
              <p className="text-[10px] font-bold tracking-widest text-brand/70">CAPACITY</p>
              <p className="font-display text-lg font-extrabold">100–180 kg/hr</p>
            </div>
            <Link
              href={`/machines/${hero.slug}`}
              className="absolute -top-3 right-3 rounded-2xl bg-white px-4 py-2 text-sm font-bold text-maroon shadow-lg"
            >
              {hero.name} →
            </Link>
          </div>
        </div>

        {/* trust strip */}
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-2 px-5 pb-6 sm:grid-cols-4">
          {[
            { Icon: ShieldIcon, t: "SS 304 Food Grade" },
            { Icon: GlobeIcon, t: "IEC Export Registered" },
            { Icon: WrenchIcon, t: "Spares & Support" },
            { Icon: TruckIcon, t: "Pan-India Supply" },
          ].map(({ Icon, t }) => (
            <div key={t} className="flex items-center gap-2 rounded-2xl bg-white/60 px-3 py-2.5 text-[13px] font-semibold text-maroon backdrop-blur">
              <Icon className="size-5 shrink-0" /> {t}
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden bg-maroon py-3 text-brand">
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-lg font-bold">
          {[...snacks, ...snacks].map((s, i) => (
            <span key={i} className="flex items-center gap-8">
              {s} <span className="text-brand/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-6xl px-5 pt-12">
        <SectionHead eyebrow="BROWSE BY CATEGORY" title="What are you making?" />
        <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-6 md:px-0">
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/machines?category=${c.slug}`}
                className="group w-36 shrink-0 snap-start rounded-3xl border border-maroon/10 bg-white p-4 transition hover:border-maroon/40 md:w-auto"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-brand text-maroon transition group-hover:bg-maroon group-hover:text-brand">
                  <CategoryIcon name={c.icon} className="size-6" />
                </span>
                <p className="mt-3 text-sm font-bold leading-tight text-maroon">{c.name}</p>
                <p className="mt-1 text-xs text-ink/55">
                  {count > 0 ? `${count} machine${count > 1 ? "s" : ""}` : c.blurb}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <SectionHead
          eyebrow="TOP MACHINES"
          title="Bestsellers this season"
          action={
            <Link href="/machines" className="hidden shrink-0 items-center gap-1 text-sm font-bold text-maroon sm:flex">
              View all <ArrowRight className="size-4" />
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i === 0} />
          ))}
        </div>
        <Link
          href="/machines"
          className="mt-5 flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-maroon/25 py-4 font-bold text-maroon sm:hidden"
        >
          View all {products.length} machines <ArrowRight className="size-4" />
        </Link>
      </section>

      {/* COMPLETE LINE */}
      <section className="mt-16 bg-white py-14">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead
            eyebrow="ONE SUPPLIER, FULL SETUP"
            title={<>Build your complete <span className="text-maroon-soft">namkeen line</span></>}
            sub="From dough to packed snack, get every machine from one trusted maker, sized for your output."
          />
          <ol className="relative grid gap-4 md:grid-cols-4">
            {line.map((l, i) => {
              const p = getProduct(l.slug)!;
              return (
                <li key={l.step}>
                  <Link
                    href={`/machines/${p.slug}`}
                    className="group flex items-center gap-4 rounded-3xl bg-cream p-3 pr-4 md:flex-col md:items-start md:p-4"
                  >
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-white md:aspect-square md:size-auto md:w-full">
                      <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="(min-width:768px) 25vw, 80px" className="object-contain p-1 transition group-hover:scale-105" />
                      <span className="absolute top-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-maroon text-xs font-bold text-brand">
                        {i + 1}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold tracking-[0.18em] text-maroon-soft">
                        STEP {i + 1} · {l.step.toUpperCase()}
                      </p>
                      <p className="font-display text-lg font-bold text-maroon">{p.name}</p>
                      <p className="text-sm text-ink/60">{l.note}</p>
                    </div>
                    <ArrowRight className="ml-auto size-5 shrink-0 text-maroon/40 md:hidden" />
                  </Link>
                </li>
              );
            })}
          </ol>
          <a
            href={waLink("Hello Hariom Food Machinery, I want to set up a complete namkeen production line. Please guide me.")}
            target="_blank"
            rel="noopener"
            className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-maroon py-4 font-bold text-brand md:mx-auto md:w-fit md:px-8"
          >
            <WhatsAppIcon className="size-5" /> Plan my full production line
          </a>
        </div>
      </section>

      {/* CALCULATOR + WHY */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pt-14 md:grid-cols-2 md:items-center">
        <SavingsCalculator />
        <div>
          <SectionHead eyebrow="WHY HARIOM" title="Built for Indian snack makers" />
          <ul className="space-y-3">
            {[
              ["Food-grade steel", "SS 304 contact parts for hygiene and long life."],
              ["Branded motors", "Crompton Greaves & three-phase motors you can trust."],
              ["Multi-product", "10 discs with the Sev Machine: one machine, many namkeens."],
              ["Direct from maker", "No middlemen. Talk directly to the manufacturer on WhatsApp."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3 rounded-2xl bg-white p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-maroon">
                  <CheckIcon className="size-4" />
                </span>
                <div>
                  <p className="font-bold text-maroon">{t}</p>
                  <p className="text-sm text-ink/60">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <SectionHead eyebrow="SIMPLE PROCESS" title="Order in 4 easy steps" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["Pick a machine", "Browse the catalogue & specs"],
            ["WhatsApp us", "One tap: your enquiry reaches us"],
            ["Get your quote", "Price, options & delivery date"],
            ["Start producing", "Dispatch, setup guidance & spares"],
          ].map(([t, d], i) => (
            <div key={t} className="relative rounded-3xl border border-maroon/10 bg-white p-4">
              <span className="font-display text-4xl font-extrabold text-brand-deep">0{i + 1}</span>
              <p className="mt-1 font-bold text-maroon">{t}</p>
              <p className="text-sm text-ink/60">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-maroon to-maroon-deep p-6 text-brand-soft sm:p-10">
          <div className="dot-grid absolute inset-0 opacity-20" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-brand/70">SEE MACHINES IN ACTION</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-brand">Follow @hariom_food_machinery</h2>
              <p className="mt-2 text-sm text-brand-soft/70">
                Live demo videos, new machines and customer installations, every week.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <a href={site.instagram} target="_blank" rel="noopener"
                className="flex items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3.5 font-bold text-maroon">
                <InstagramIcon className="size-5" /> Instagram
              </a>
              <a href={site.facebook} target="_blank" rel="noopener"
                className="flex items-center justify-center gap-2 rounded-2xl border border-brand/40 px-6 py-3.5 font-bold text-brand">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 pt-16">
        <SectionHead eyebrow="FAQ" title="Questions buyers ask" />
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white p-4 open:shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-maroon">
                {f.q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-lg transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="rounded-3xl bg-brand p-6 text-center sm:p-10">
          <h2 className="font-display text-3xl font-extrabold text-maroon">Ready to boost your production?</h2>
          <p className="mx-auto mt-2 max-w-md text-maroon/75">
            Send us your product & daily output. We will suggest the right machines and the best price.
          </p>
          <a
            href={waLink("Hello Hariom Food Machinery, I want a quotation.\n\nProduct I make: \nDaily output needed: \nCity: ")}
            target="_blank"
            rel="noopener"
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-wa px-7 py-4 font-bold text-white shadow-lg"
          >
            <WhatsAppIcon className="size-5" /> {site.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
