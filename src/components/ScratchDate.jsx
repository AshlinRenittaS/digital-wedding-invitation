import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./ScratchDate.css";
import FloatingDecor from "./FloatingDecor";

/* ---- edit your details here ---- */
const DATE = {
  label: "OUR WEDDING DAY",
  day: "26",
  monthYear: "MAY 2027",
  note: "Save the Date ♡",
};

/* text inside the pop-up that appears after scratching */
const POPUP = {
  title: "Save the Date",
  names: "Mira & Arjun",
  message: "We can't wait to celebrate this special day with you.",
  button: "Okay, Got it ♡",
};

const CONFETTI = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 8) * 0.18}s`,
  dur: `${2.6 + (i % 5) * 0.4}s`,
  size: 6 + (i % 4) * 3,
  hue: ["#d9a15a", "#f2b390", "#fbdcc7", "#b8742f"][i % 4],
}));

const W = 600; // canvas drawing size (CSS scales it to any screen)
const H = 260;
const BRUSH = 56;
const REVEAL_AT = 0.4; // 40 % scratched -> reveal

/* gold scratch-off layer */
function paintCover(ctx) {
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;

  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#e6c07e");
  g.addColorStop(0.5, "#c49a55");
  g.addColorStop(1, "#e2b86e");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // soft diagonal shine
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 14;
  for (let x = -H; x < W; x += 46) {
    ctx.beginPath();
    ctx.moveTo(x, H);
    ctx.lineTo(x + H, 0);
    ctx.stroke();
  }

  // glitter speckles
  ctx.globalAlpha = 1;
  for (let i = 0; i < 320; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const r = Math.random() * 1.8 + 0.4;
    ctx.fillStyle =
      Math.random() > 0.5
        ? `rgba(255,255,255,${Math.random() * 0.4})`
        : `rgba(120,80,20,${Math.random() * 0.14})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // inner frame
  ctx.strokeStyle = "rgba(255,248,230,0.75)";
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, W - 24, H - 24);
}

function ScratchDate() {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const last = useRef(null);
  const moves = useRef(0);
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const revealedRef = useRef(false);

  // paint the gold layer before the first screen paint (date stays hidden)
  useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) paintCover(ctx);
  }, []);

  // close pop-up with Esc, and lock page scroll while it is open
  useEffect(() => {
    if (!showPopup) return;
    const onKey = (e) => e.key === "Escape" && setShowPopup(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [showPopup]);

  const point = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (W / rect.width),
      y: (e.clientY - rect.top) * (H / rect.height),
    };
  };

  const erase = (a, b) => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = BRUSH;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  const checkProgress = () => {
    const ctx = canvasRef.current.getContext("2d");
    const data = ctx.getImageData(0, 0, W, H).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 32) {
      total++;
      if (data[i] === 0) clear++;
    }
    if (clear / total > REVEAL_AT && !revealedRef.current) {
      revealedRef.current = true;
      drawing.current = false;
      setRevealed(true);
      setTimeout(() => setShowPopup(true), 700); // let the gold fade first
    }
  };

  const onDown = (e) => {
    if (revealedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    setStarted(true);
    const p = point(e);
    last.current = p;
    erase(p, p);
  };

  const onMove = (e) => {
    if (!drawing.current || revealedRef.current) return;
    const p = point(e);
    erase(last.current, p);
    last.current = p;
    moves.current += 1;
    if (moves.current % 6 === 0) checkProgress();
  };

  const onUp = () => {
    if (!drawing.current) return;
    drawing.current = false;
    last.current = null;
    checkProgress();
  };

  return (
    <section id="scratch-date" className="section-padding scratch-section">
      <FloatingDecor seed={1} />
      <p className="small-heading">A LITTLE SURPRISE FOR YOU</p>

      <h2 className="section-title">Discover Our Special Day</h2>

      <div className="scratch-divider" aria-hidden="true">
        <i />
        <b>♡</b>
        <i />
      </div>

      <p className="section-description">
        Scratch the golden card to reveal our wedding date.
      </p>

      <div className="scratch-card">
        {/* hidden date (only seen after scratching) */}
        <div className={`scratch-reveal ${revealed ? "is-revealed" : ""}`}>
          <p className="reveal-label">{DATE.label}</p>
          <h3 className="reveal-date">
            <span className="reveal-day">{DATE.day}</span>
            <span className="reveal-month">{DATE.monthYear}</span>
          </h3>
          <p className="reveal-note">{DATE.note}</p>
        </div>

        {/* gold scratch layer */}
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className={`scratch-canvas ${revealed ? "is-hidden" : ""}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          aria-label="Scratch card hiding the wedding date"
        />

        <div
          className={`scratch-instruction ${
            started || revealed ? "is-hidden" : ""
          }`}
        >
          ✨ Scratch Here ✨
        </div>
      </div>

      {showPopup &&
        createPortal(
          <div
            className="sd-popup-overlay"
            onClick={() => setShowPopup(false)}
            role="presentation"
          >
            <div
              className="sd-popup"
              role="dialog"
              aria-modal="true"
              aria-labelledby="sd-popup-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sd-confetti" aria-hidden="true">
                {CONFETTI.map((c, i) => (
                  <span
                    key={i}
                    style={{
                      left: c.left,
                      width: c.size,
                      height: c.size,
                      background: c.hue,
                      animationDelay: c.delay,
                      animationDuration: c.dur,
                    }}
                  />
                ))}
              </div>

              <p className="sd-popup-heart" aria-hidden="true">♡</p>
              <h3 id="sd-popup-title" className="sd-popup-title">
                {POPUP.title}
              </h3>
              <p className="sd-popup-names">{POPUP.names}</p>

              <div className="sd-popup-date">
                <span className="sd-popup-day">{DATE.day}</span>
                <span className="sd-popup-month">{DATE.monthYear}</span>
              </div>

              <p className="sd-popup-message">{POPUP.message}</p>

              <button
                type="button"
                className="sd-popup-button"
                onClick={() => setShowPopup(false)}
                autoFocus
              >
                {POPUP.button}
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export default ScratchDate;