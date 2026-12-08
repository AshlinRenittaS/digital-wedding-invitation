import { useState, useCallback, useLayoutEffect, useRef } from "react";

/**
 * InvitationOpening – mobile + desktop images, size-independent.
 *
 *   public/images/wedding-opening-bg.png          (portrait  -> phones / portrait tablets)
 *   public/images/wedding-opening-bg-desktop.png  (landscape -> laptops / desktops)
 *
 * Why this version fixes the mobile view
 * - It reads the REAL width/height of whichever image you use (no hard-coded
 *   size), so the picture is never stretched.
 * - Positions (seal, arrow) are percentages of the image, so any image works.
 * - The picture fills the screen ("cover"), but it is never allowed to crop
 *   more than `safeW` / `safeH` (the part with the title), so
 *   "You're Invited" is never cut off. Any leftover space is filled by a
 *   blurred copy of the same image with feathered edges.
 * - The WHOLE screen is the tap target, so opening never depends on aligning
 *   a hotspot with the artwork.
 *
 * Tip: add `debug` to see the seal / arrow markers while you fine-tune:
 *   <InvitationOpening debug onOpen={...} />
 */

const VARIANTS = {
  mobile: {
    src: "/images/wedding-opening-bg.png",
    // centre of the wax seal / arrow circle, as 0-1 fractions of the image
    seal: { x: 0.515, y: 0.577 },
    arrow: { x: 0.51, y: 0.797 },
    // share of the image (centre-weighted) that must always stay visible
    safeW: 0.82,
    safeH: 0.8,
    focusX: 0.5, // when cropped, keep this part: 0 = left/top … 1 = right/bottom
    focusY: 0.5,
  },
  desktop: {
    src: "/images/wedding-opening-bg-desktop.png",
    seal: { x: 0.5, y: 0.52 },
    arrow: { x: 0.5, y: 0.89 },
    safeW: 0.6,
    safeH: 0.9,
    focusX: 0.5,
    focusY: 0.5,
  },
};

const FEATHER =
  "linear-gradient(to bottom, transparent 0, #000 5%, #000 95%, transparent 100%)," +
  "linear-gradient(to right, transparent 0, #000 5%, #000 95%, transparent 100%)";

export default function InvitationOpening({ onOpen, debug = false }) {
  const rootRef = useRef(null);
  const [opening, setOpening] = useState(false);
  const [screen, setScreen] = useState({ vw: 0, vh: 0 });
  const [sizes, setSizes] = useState({}); // natural size per image src

  // watch the screen size
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const update = () =>
      setScreen({ vw: el.clientWidth, vh: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { vw, vh } = screen;
  const key = vw > vh && vw >= 768 ? "desktop" : "mobile";
  const v = VARIANTS[key];
  const nat = sizes[v.src]; // { w, h } once the image has loaded

  const handleOpen = useCallback(() => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onOpen?.(), 1400);
  }, [opening, onOpen]);

  const onLoad = (e) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
    setSizes((s) => (s[v.src] ? s : { ...s, [v.src]: { w, h } }));
  };

  // ---- layout maths (only once we know the image size) -------------------
  let layout = null;
  if (nat && vw && vh) {
    const { w, h } = nat;
    const cover = Math.max(vw / w, vh / h);
    const scale = Math.min(cover, vw / (w * v.safeW), vh / (h * v.safeH));
    const dw = w * scale;
    const dh = h * scale;
    // position of the scaled image on screen (centred, or cropped to focus)
    const left = dw >= vw ? -(dw - vw) * v.focusX : (vw - dw) / 2;
    const top = dh >= vh ? -(dh - vh) * v.focusY : (vh - dh) / 2;
    layout = {
      w,
      h,
      scale,
      left,
      top,
      letterboxed: dw < vw - 1 || dh < vh - 1,
    };
  }

  const sealPx = layout && {
    x: layout.w * v.seal.x,
    y: layout.h * v.seal.y,
  };
  const arrowPx = layout && {
    x: layout.w * v.arrow.x,
    y: layout.h * v.arrow.y,
  };
  const unit = layout ? layout.w : 1000; // 1 "unit" = image width

  return (
    <section
      ref={rootRef}
      className="relative h-dvh w-full overflow-hidden bg-[#3a2410]"
      aria-label="Wedding invitation"
    >
      {/* Blurred fill, always covers the whole screen */}
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-125 bg-cover bg-center blur-2xl brightness-90"
        style={{ backgroundImage: `url(${v.src})` }}
      />

      {/* Art space */}
      <div
        className="absolute"
        style={{
          width: layout ? layout.w : 0,
          height: layout ? layout.h : 0,
          left: 0,
          top: 0,
          transformOrigin: "0 0",
          opacity: layout ? 1 : 0,
          transform: layout
            ? `translate(${layout.left}px, ${layout.top}px) scale(${layout.scale})`
            : "none",
        }}
      >
        <div
          className={`invite-stage relative h-full w-full ${
            opening ? "invite-stage--opening" : ""
          }`}
          style={sealPx ? { transformOrigin: `${sealPx.x}px ${sealPx.y}px` } : undefined}
        >
          <img
            src={v.src}
            alt="You're invited. A cream envelope sealed with a golden heart wax seal, surrounded by roses."
            draggable={false}
            className="absolute inset-0 h-full w-full select-none"
            style={
              layout?.letterboxed
                ? {
                    WebkitMaskImage: FEATHER,
                    maskImage: FEATHER,
                    WebkitMaskComposite: "source-in",
                    maskComposite: "intersect",
                  }
                : undefined
            }
          />

          {layout && (
            <>
              {/* seal glow */}
              <span
                aria-hidden="true"
                className={`seal-glow pointer-events-none absolute rounded-full ${
                  opening ? "seal-glow--burst" : ""
                }`}
                style={{
                  left: sealPx.x,
                  top: sealPx.y,
                  width: unit * 0.19,
                  height: unit * 0.19,
                }}
              />

              {/* sparkles around the seal */}
              {SPARKLES.map((s, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="sparkle pointer-events-none absolute rounded-full"
                  style={{
                    left: sealPx.x + s.dx * unit,
                    top: sealPx.y + s.dy * unit,
                    width: s.size * unit,
                    height: s.size * unit,
                    animationDelay: s.delay,
                    animationDuration: s.dur,
                  }}
                />
              ))}

              {/* arrow ring */}
              <span
                aria-hidden="true"
                className="arrow-ring pointer-events-none absolute rounded-full"
                style={{
                  left: arrowPx.x - unit * 0.038,
                  top: arrowPx.y - unit * 0.038,
                  width: unit * 0.076,
                  height: unit * 0.076,
                  borderWidth: Math.max(2, unit * 0.0025),
                }}
              />

              {debug && (
                <>
                  <Marker x={sealPx.x} y={sealPx.y} size={unit * 0.02} />
                  <Marker x={arrowPx.x} y={arrowPx.y} size={unit * 0.02} />
                </>
              )}
            </>
          )}

          {/* light bloom on open */}
          <div
            aria-hidden="true"
            className={`bloom pointer-events-none absolute inset-0 ${
              opening ? "bloom--on" : ""
            }`}
            style={
              sealPx
                ? {
                    background: `radial-gradient(circle at ${sealPx.x}px ${sealPx.y}px, rgba(255,244,210,.95) 0%, rgba(255,226,160,.5) 40%, rgba(255,226,160,0) 70%)`,
                  }
                : undefined
            }
          />
        </div>
      </div>

      {/* Hidden loader so we learn the image's real size */}
      <img
        src={v.src}
        alt=""
        aria-hidden="true"
        onLoad={onLoad}
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />

      {/* Whole screen = tap target */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Open invitation"
        className="absolute inset-0 z-10 h-full w-full cursor-pointer bg-transparent outline-none focus-visible:ring-8 focus-visible:ring-inset focus-visible:ring-amber-300/80"
      />
    </section>
  );
}

function Marker({ x, y, size }) {
  return (
    <span
      className="pointer-events-none absolute rounded-full border-2 border-red-500 bg-red-500/40"
      style={{ left: x - size / 2, top: y - size / 2, width: size, height: size }}
    />
  );
}

// offsets / sizes are fractions of the image width
const SPARKLES = [
  { dx: -0.048, dy: -0.064, size: 0.0075, delay: "0s", dur: "3.2s" },
  { dx: 0.061, dy: -0.043, size: 0.005, delay: "0.8s", dur: "2.8s" },
  { dx: -0.078, dy: 0.045, size: 0.0065, delay: "1.4s", dur: "3.6s" },
  { dx: 0.082, dy: 0.057, size: 0.0075, delay: "0.4s", dur: "3s" },
  { dx: -0.167, dy: -0.25, size: 0.006, delay: "1.1s", dur: "3.4s" },
  { dx: 0.2, dy: -0.217, size: 0.005, delay: "1.9s", dur: "2.9s" },
  { dx: -0.25, dy: -0.083, size: 0.0065, delay: "0.6s", dur: "3.3s" },
  { dx: 0.267, dy: -0.067, size: 0.0075, delay: "1.6s", dur: "3.1s" },
];