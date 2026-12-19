import type { ReactNode } from "react";

export function SectionHead({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-maroon-soft">{eyebrow}</p>
        <h2 className="mt-1 font-display text-[1.7rem] font-extrabold leading-tight text-maroon sm:text-4xl">
          {title}
        </h2>
        {sub && <p className="mt-2 max-w-xl text-[15px] text-ink/65">{sub}</p>}
      </div>
      {action}
    </div>
  );
}
