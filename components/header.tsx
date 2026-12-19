"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, waLink } from "@/lib/site";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "./icons";

const nav = [
  { href: "/", label: "Home" },
  { href: "/machines", label: "Machines" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-shadow ${
          scrolled ? "bg-brand/95 shadow-md backdrop-blur" : "bg-brand"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/logo-mark.png"
              alt=""
              width={40}
              height={40}
              className="size-10"
              preload
            />
            <span className="leading-none">
              <span className="block font-display text-xl font-extrabold tracking-tight text-maroon">
                Hariom
              </span>
              <span className="block text-[9px] font-bold tracking-[0.12em] text-maroon/80">
                FOOD MACHINERY & TOOLS
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive(n.href)
                    ? "bg-maroon text-brand"
                    : "text-maroon hover:bg-maroon/10"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <a
              href={waLink(
                "Hello Hariom Food Machinery, I want to know more about your machines.",
              )}
              target="_blank"
              rel="noopener"
              className="ml-3 inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2 text-sm font-bold text-white shadow-sm hover:brightness-95"
            >
              <WhatsAppIcon className="size-4" /> Get Quote
            </a>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={site.phoneHref}
              aria-label="Call us"
              className="grid size-10 place-items-center rounded-full bg-maroon/10 text-maroon"
            >
              <PhoneIcon className="size-5" />
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-full bg-maroon text-brand"
            >
              {open ? (
                <CloseIcon className="size-5" />
              ) : (
                <MenuIcon className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-50 bg-maroon text-brand md:hidden">
          <nav className="flex flex-col gap-1 p-5">
            {nav.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${i * 60}ms` }}
                className={`rise rounded-2xl px-5 py-4 font-display text-2xl font-bold ${
                  isActive(n.href) ? "bg-brand text-maroon" : "hover:bg-white/5"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="absolute inset-x-5 bottom-8 space-y-3">
            <a
              href={waLink(
                "Hello Hariom Food Machinery, I want to know more about your machines.",
              )}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center gap-2 rounded-2xl bg-wa py-4 font-bold text-white"
            >
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
            <p className="text-center text-sm text-brand/70">{site.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
