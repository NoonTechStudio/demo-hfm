import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get a quotation for namkeen machinery on WhatsApp. Hariom Food Machinery, Indore.",
};

export default function ContactPage() {
  const cards = [
    { href: waLink("Hello Hariom Food Machinery!"), Icon: WhatsAppIcon, t: "WhatsApp", d: site.phoneDisplay, cls: "bg-wa text-white", ext: true },
    { href: site.phoneHref, Icon: PhoneIcon, t: "Call us", d: site.phoneDisplay, cls: "bg-maroon text-brand" },
    { href: site.mapsUrl, Icon: PinIcon, t: "Visit factory", d: "Doulat Ganj, Indore", cls: "bg-brand text-maroon", ext: true },
    { href: site.instagram, Icon: InstagramIcon, t: "Instagram", d: "@hariom_food_machinery", cls: "bg-white text-maroon", ext: true },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 pt-6">
      <p className="text-xs font-bold tracking-[0.2em] text-maroon-soft">CONTACT</p>
      <h1 className="mt-1 font-display text-3xl font-extrabold text-maroon sm:text-4xl">Let&apos;s talk machines</h1>
      <p className="mt-1 text-ink/60">The fastest way to reach us is WhatsApp. We usually reply within minutes.</p>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map(({ href, Icon, t, d, cls, ext }) => (
          <a key={t} href={href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}
            className={`rounded-3xl p-4 shadow-sm ${cls}`}>
            <Icon className="size-7" />
            <p className="mt-3 font-display text-lg font-bold">{t}</p>
            <p className="truncate text-xs opacity-80">{d}</p>
          </a>
        ))}
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-maroon">Request a quotation</h2>
          <p className="mb-4 text-sm text-ink/60">Choose a machine and we&apos;ll send the best price on WhatsApp.</p>
          <InquiryForm />
        </div>
        <div className="space-y-4">
          <div className="overflow-hidden rounded-3xl border border-maroon/10 bg-white">
            <iframe
              title="Hariom Food Machinery location"
              src="https://www.google.com/maps?q=Doulat+Ganj+Indore+Madhya+Pradesh+452007&output=embed"
              className="h-64 w-full md:h-80"
              loading="lazy"
            />
            <div className="flex items-start gap-3 p-4">
              <PinIcon className="mt-0.5 size-5 shrink-0 text-maroon" />
              <div className="text-sm">
                <p className="font-bold text-maroon">{site.name}</p>
                <p className="text-ink/65">{site.address}</p>
                <a href={site.mapsUrl} target="_blank" rel="noopener" className="mt-1 inline-block font-bold text-maroon underline">
                  Get directions
                </a>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <a href={site.facebook} target="_blank" rel="noopener" className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white py-3 font-bold text-maroon">
              <FacebookIcon className="size-5" /> Facebook
            </a>
            <a href={site.instagram} target="_blank" rel="noopener" className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white py-3 font-bold text-maroon">
              <InstagramIcon className="size-5" /> Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
