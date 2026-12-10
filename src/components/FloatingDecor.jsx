import { useMemo } from "react";
import "./FloatingDecor.css";

/**
 * FloatingDecor – golden sparkles, soft glows and slowly falling petals.
 * Pure code (no images). Drop it as the FIRST child of any section:
 *
 *   <section ...>
 *     <FloatingDecor seed={2} />
 *     ...your content...
 *   </section>
 *
 * seed   : different number = different positions on each page
 * petals / sparkles / glows : how many of each (0 to hide)
 */

// small seeded random, so positions stay the same on every re-render
function rng(seed) {
  let t = seed * 99991 + 12345;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const PETAL_COLORS = [
  ["#f6c4a6", "#fbd9c3"],
  ["#f2b390", "#f8cdb0"],
  ["#fbdcc7", "#fff0e4"],
  ["#f4b999", "#fbd2b9"],
];

export default function FloatingDecor({
  seed = 1,
  petals = 9,
  sparkles = 16,
  glows = 5,
}) {
  const items = useMemo(() => {
    const r = rng(seed);
    const between = (a, b) => a + r() * (b - a);

    return {
      glows: Array.from({ length: glows }, (_, i) => ({
        left: between(0, 100),
        top: between(0, 100),
        size: between(60, 150),
        dur: between(8, 15),
        delay: -between(0, 10),
        more: i >= 3,
      })),
      sparkles: Array.from({ length: sparkles }, (_, i) => ({
        left: between(2, 98),
        top: between(2, 98),
        size: between(3, 7),
        dur: between(2.6, 5.5),
        delay: -between(0, 5),
        more: i >= 8,
      })),
      petals: Array.from({ length: petals }, (_, i) => {
        const [c1, c2] = PETAL_COLORS[Math.floor(r() * PETAL_COLORS.length)];
        return {
          left: between(0, 100),
          size: between(10, 18),
          dur: between(15, 28),
          delay: -between(0, 28),
          sway: between(3, 6),
          c1,
          c2,
          more: i >= 5,
        };
      }),
    };
  }, [seed, petals, sparkles, glows]);

  return (
    <div className="fd fd-layer" aria-hidden="true">
      {items.glows.map((g, i) => (
        <span
          key={`g${i}`}
          className={`fd-glow${g.more ? " fd-more" : ""}`}
          style={{
            left: `${g.left}%`,
            top: `${g.top}%`,
            width: g.size,
            height: g.size,
            "--dur": `${g.dur}s`,
            "--delay": `${g.delay}s`,
          }}
        />
      ))}

      {items.sparkles.map((s, i) => (
        <span
          key={`s${i}`}
          className={`fd-sparkle${s.more ? " fd-more" : ""}`}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            "--dur": `${s.dur}s`,
            "--delay": `${s.delay}s`,
          }}
        />
      ))}

      {items.petals.map((p, i) => (
        <span
          key={`p${i}`}
          className={`fd-petal${p.more ? " fd-more" : ""}`}
          style={{
            left: `${p.left}%`,
            "--size": `${p.size}px`,
            "--dur": `${p.dur}s`,
            "--delay": `${p.delay}s`,
            "--sway": `${p.sway}s`,
            "--c1": p.c1,
            "--c2": p.c2,
          }}
        >
          <i />
        </span>
      ))}
    </div>
  );
}