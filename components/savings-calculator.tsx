"use client";

import { useEffect, useRef, useState } from "react";
import { productInquiry } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const inr = (n: number) =>
  "₹" + Math.round(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });

export function SavingsCalculator() {
  const root = useRef<HTMLDivElement>(null);
  // The page streams in after navigation, so the browser's own #savings jump finds nothing.
  useEffect(() => {
    if (window.location.hash === "#savings") root.current?.scrollIntoView();
  }, []);
  const [spend, setSpend] = useState(60000);
  const [fuel, setFuel] = useState<"LPG" | "Diesel">("LPG");
  const rate = 0.5; // "up to 50%" per client catalogue
  const monthly = spend * rate;
  const yearly = monthly * 12;

  return (
    <div ref={root} className="scroll-mt-6 overflow-hidden rounded-3xl bg-maroon text-brand-soft shadow-xl">
      <div className="p-5 sm:p-7">
        <p className="text-xs font-bold tracking-[0.2em] text-brand/70">FUEL SAVINGS CALCULATOR</p>
        <h3 className="mt-1 font-display text-2xl font-bold text-brand">
          How much can a Biomass Burner save you?
        </h3>

        <div className="mt-5 inline-flex rounded-full bg-black/20 p-1">
          {(["LPG", "Diesel"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFuel(f)}
              className={`rounded-full px-5 py-1.5 text-sm font-bold transition ${
                fuel === f ? "bg-brand text-maroon" : "text-brand-soft/70"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <label className="mt-6 block">
          <span className="flex items-baseline justify-between text-sm">
            <span>Your monthly {fuel} bill</span>
            <span className="font-display text-xl font-bold text-white">{inr(spend)}</span>
          </span>
          <input
            type="range"
            min={10000}
            max={500000}
            step={5000}
            value={spend}
            onChange={(e) => setSpend(Number(e.target.value))}
            className="mt-3 w-full accent-[#f8d147]"
          />
          <span className="flex justify-between text-[11px] text-brand-soft/50">
            <span>₹10k</span>
            <span>₹5 lakh</span>
          </span>
        </label>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-black/20 p-4">
            <p className="text-xs text-brand-soft/60">Save per month</p>
            <p className="font-display text-2xl font-extrabold text-brand">{inr(monthly)}</p>
          </div>
          <div className="rounded-2xl bg-brand p-4 text-maroon">
            <p className="text-xs font-semibold text-maroon/70">Save per year</p>
            <p className="font-display text-2xl font-extrabold">{inr(yearly)}</p>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-brand-soft/50">
          Estimate based on up to 50% savings vs {fuel}. Actual savings depend on usage & pellet price.
        </p>
      </div>
      <div className="flex gap-2 border-t border-white/10 bg-black/15 p-4">
        <a
          href={productInquiry(
            "Biomass Pellet Burner",
            `My current monthly ${fuel} bill is about ${inr(spend)}. Please suggest the right burner.`,
          )}
          target="_blank"
          rel="noopener"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-wa py-3 text-sm font-bold text-white"
        >
          <WhatsAppIcon className="size-4" /> Get my burner quote
        </a>
      </div>
    </div>
  );
}
