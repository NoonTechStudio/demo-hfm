"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, waLink } from "@/lib/site";
import { GridIcon, HomeIcon, InfoIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export function BottomNav() {
  const pathname = usePathname();
  // Product pages have their own sticky inquiry bar.
  if (/^\/machines\/.+/.test(pathname)) return null;

  const item = (href: string, label: string, Icon: typeof HomeIcon) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return (
      <Link
        href={href}
        className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${
          active ? "text-maroon" : "text-ink/50"
        }`}
      >
        <Icon className="size-6" />
        {label}
      </Link>
    );
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-maroon/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className="flex items-end">
        {item("/", "Home", HomeIcon)}
        {item("/machines", "Machines", GridIcon)}
        <a
          href={waLink("Hello Hariom Food Machinery, I want to know more about your machines.")}
          target="_blank"
          rel="noopener"
          className="-mt-6 flex flex-1 flex-col items-center gap-0.5 pb-2 text-[11px] font-bold text-[#128c4a]"
        >
          <span className="wa-pulse grid size-14 place-items-center rounded-full border-4 border-white bg-wa text-white shadow-lg">
            <WhatsAppIcon className="size-7" />
          </span>
          WhatsApp
        </a>
        {item("/about", "About", InfoIcon)}
        <a
          href={site.phoneHref}
          className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-ink/50"
        >
          <PhoneIcon className="size-6" />
          Call
        </a>
      </div>
    </nav>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hello Hariom Food Machinery, I want to know more about your machines.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="wa-pulse fixed right-6 bottom-6 z-40 hidden size-14 place-items-center rounded-full bg-wa text-white shadow-xl md:grid"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
