"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function Gallery({ images, badge }: { images: { src: string; alt: string }[]; badge?: string }) {
  const [idx, setIdx] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const go = (i: number) => {
    setIdx(i);
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border border-maroon/10 bg-gradient-to-b from-white to-[#f1efec]">
        <div
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            const i = Math.round(el.scrollLeft / el.clientWidth);
            if (i !== idx) setIdx(i);
          }}
          className="no-scrollbar flex aspect-square snap-x snap-mandatory overflow-x-auto sm:aspect-[4/3]"
        >
          {images.map((img, i) => (
            <div key={img.src} className="relative w-full shrink-0 snap-center">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain p-3"
                preload={i === 0}
              />
            </div>
          ))}
        </div>
        {badge && (
          <span className="absolute top-4 left-4 rounded-full bg-maroon px-3 py-1 text-xs font-bold text-brand">
            {badge}
          </span>
        )}
        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show image ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${i === idx ? "w-6 bg-maroon" : "w-2 bg-maroon/25"}`}
              />
            ))}
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => go(i)}
              className={`relative size-16 overflow-hidden rounded-xl border-2 bg-white transition ${
                i === idx ? "border-maroon" : "border-transparent opacity-60"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
