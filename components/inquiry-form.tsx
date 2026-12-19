"use client";

import { useState } from "react";
import { products } from "@/lib/products";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function InquiryForm({ product, compact }: { product?: string; compact?: boolean }) {
  const [form, setForm] = useState({
    name: "",
    city: "",
    machine: product ?? products[0].name,
    qty: "1",
    need: "",
  });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "Hello Hariom Food Machinery 👋",
      "",
      "*New Enquiry*",
      `Machine: ${form.machine}`,
      `Quantity: ${form.qty}`,
      form.name && `Name: ${form.name}`,
      form.city && `City: ${form.city}`,
      form.need && `Requirement: ${form.need}`,
      "",
      "Please share price & delivery details.",
    ]
      .filter((l) => typeof l === "string")
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  const input =
    "w-full rounded-xl border border-maroon/15 bg-white px-4 py-3 text-[15px] outline-none focus:border-maroon";

  return (
    <form onSubmit={submit} className="space-y-3">
      {!product && (
        <label className="block">
          <span className="mb-1 block text-xs font-bold text-maroon/70">Machine</span>
          <select value={form.machine} onChange={set("machine")} className={input}>
            {products.map((p) => (
              <option key={p.slug}>{p.name}</option>
            ))}
            <option>Complete Namkeen Line</option>
            <option>Other / Custom Machine</option>
          </select>
        </label>
      )}
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1 block text-xs font-bold text-maroon/70">Your name</span>
          <input value={form.name} onChange={set("name")} placeholder="Name" className={input} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-bold text-maroon/70">City</span>
          <input value={form.city} onChange={set("city")} placeholder="City" className={input} />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-xs font-bold text-maroon/70">Quantity</span>
        <div className="flex gap-2">
          {["1", "2", "3-5", "5+"].map((q) => (
            <button
              type="button"
              key={q}
              onClick={() => setForm((f) => ({ ...f, qty: q }))}
              className={`flex-1 rounded-xl py-2.5 text-sm font-bold transition ${
                form.qty === q ? "bg-maroon text-brand" : "border border-maroon/15 bg-white text-maroon"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </label>
      {!compact && (
        <label className="block">
          <span className="mb-1 block text-xs font-bold text-maroon/70">Requirement (optional)</span>
          <textarea
            value={form.need}
            onChange={set("need")}
            rows={3}
            placeholder="e.g. Need 150 kg/hr sev production, 3-phase power available"
            className={input}
          />
        </label>
      )}
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-wa py-4 font-bold text-white shadow-md hover:brightness-95"
      >
        <WhatsAppIcon className="size-5" /> Send Enquiry on WhatsApp
      </button>
      <p className="text-center text-[11px] text-ink/45">Opens WhatsApp with your details filled in. No sign-up needed.</p>
    </form>
  );
}
