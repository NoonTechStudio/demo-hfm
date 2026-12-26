// Illustrated sev: strands falling from the extruder, and the heap they land in.

const GOLD = ["#f8d147", "#e9b820", "#fbe08a", "#dba514"];

// Fixed-seed random so server and client draw the same heap.
function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

const PERIOD = 120;
const LENGTH = 1800;

function strand(x: number, sway: number) {
  let d = `M${x} ${-PERIOD}`;
  for (let y = -PERIOD; y < LENGTH; y += PERIOD) {
    d += `q${sway} ${PERIOD / 4} 0 ${PERIOD / 2}q${-sway} ${PERIOD / 4} 0 ${PERIOD / 2}`;
  }
  return d;
}

export function SevFall({ className }: { className?: string }) {
  const count = 15;
  return (
    <div aria-hidden className={`overflow-hidden ${className ?? ""}`}>
      <svg
        viewBox={`0 0 100 ${LENGTH - PERIOD}`}
        className="block w-full overflow-visible"
      >
        <g className="sev-fall" fill="none" strokeWidth="4.2">
          {Array.from({ length: count }, (_, i) => (
            <path
              key={i}
              d={strand(5 + (i * 90) / (count - 1), i % 2 ? 4 : -3)}
              stroke={GOLD[(i * 3) % GOLD.length]}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

export function SevHeap({ className }: { className?: string }) {
  const r = random(77);
  const curls = Array.from({ length: 260 }, (_, i) => {
    const across = r() * 2 - 1;
    const x = 300 + across * 290;
    const height = 118 * Math.exp(-across * across * 3.2);
    const y = 150 - r() * height;
    const w = 24 + r() * 46;
    const bend = (r() - 0.5) * 46;
    const tilt = (r() - 0.5) * 26;
    return (
      <path
        key={i}
        d={`M${(x - w / 2).toFixed(1)} ${y.toFixed(1)}q${(w / 2).toFixed(1)} ${bend.toFixed(1)} ${w.toFixed(1)} ${tilt.toFixed(1)}`}
        stroke={GOLD[Math.floor(r() * GOLD.length)]}
      />
    );
  });
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 150"
      className={className}
      fill="none"
      strokeWidth="4.6"
      strokeLinecap="round"
    >
      {curls}
    </svg>
  );
}
