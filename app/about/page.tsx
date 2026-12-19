import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { CheckIcon, GlobeIcon, ShieldIcon, WhatsAppIcon, WrenchIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About Us",
  description: "Hariom Food Machinery & Tools: namkeen and snacks processing machine manufacturer from Indore.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 py-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-maroon/70">ABOUT US</p>
            <h1 className="mt-1 font-display text-4xl font-extrabold leading-tight text-maroon sm:text-5xl">
              Indore&apos;s home for <br className="hidden sm:block" /> namkeen machinery
            </h1>
            <p className="mt-3 max-w-lg text-maroon/80">
              {site.name} designs and manufactures machines for the snacks & namkeen industry, from
              small units to export-scale factories.
            </p>
          </div>
          <Image src="/logo-512.png" alt="Hariom Food Machinery logo" width={220} height={220} className="mx-auto hidden md:block" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { Icon: ShieldIcon, t: "Quality first", d: "Food-grade SS 304 contact parts and branded motors in every machine." },
            { Icon: WrenchIcon, t: "Made to fit", d: "Capacity, discs and build adjusted to your product and space." },
            { Icon: GlobeIcon, t: "Export ready", d: `IEC ${site.iec} registered. We ship across India and abroad.` },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="rounded-3xl bg-white p-5">
              <span className="grid size-12 place-items-center rounded-2xl bg-maroon text-brand">
                <Icon className="size-6" />
              </span>
              <h2 className="mt-3 font-display text-xl font-bold text-maroon">{t}</h2>
              <p className="mt-1 text-sm text-ink/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pt-14">
        <h2 className="font-display text-3xl font-extrabold text-maroon">Our promise</h2>
        <ul className="mt-4 space-y-3">
          {[
            "Honest pricing, direct from the manufacturer",
            "Clear specifications: what you see is what you get",
            "Quick replies on WhatsApp, in Hindi or English",
            "Spares and after-sales guidance whenever you need it",
          ].map((t) => (
            <li key={t} className="flex gap-3 text-ink/80">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-maroon">
                <CheckIcon className="size-3.5" />
              </span>
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-3xl border border-maroon/10 bg-white p-5 text-sm">
          <p className="font-display text-lg font-bold text-maroon">Business details</p>
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-ink/75">
            <dt className="font-semibold text-maroon">Address</dt><dd>{site.address}</dd>
            <dt className="font-semibold text-maroon">GST</dt><dd>{site.gst}</dd>
            <dt className="font-semibold text-maroon">IEC</dt><dd>{site.iec}</dd>
          </dl>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={waLink("Hello Hariom Food Machinery!")} target="_blank" rel="noopener"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-wa py-4 font-bold text-white">
            <WhatsAppIcon className="size-5" /> Talk to us
          </a>
          <Link href="/machines" className="flex flex-1 items-center justify-center rounded-2xl bg-maroon py-4 font-bold text-brand">
            See machines
          </Link>
        </div>
      </section>
    </>
  );
}
