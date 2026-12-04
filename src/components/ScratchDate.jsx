import { useRef, useState } from "react";

function ScratchDate() {
  const canvasRef = useRef(null);
  const [scratching, setScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const startScratch = (e) => {
    if (revealed) return;

    const canvas = canvasRef.current;
    canvas.setPointerCapture(e.pointerId);
    setScratching(true);
    scratch(e);
  };

  const scratch = (e) => {
    if (!scratching && e.type === "pointermove") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");

    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 27, 0, Math.PI * 2);
    ctx.fill();

    // Check how much of the scratch surface has been removed.
    const pixels = ctx.getImageData(
      0, 0, canvas.width, canvas.height
    ).data;

    let transparent = 0;
    let total = 0;

    for (let i = 3; i < pixels.length; i += 16) {
      total++;
      if (pixels[i] === 0) transparent++;
    }

    if (transparent / total > 0.38) {
      setRevealed(true);
    }
  };

  const stopScratch = () => {
    setScratching(false);
  };

  const resetScratch = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#c49a55";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    setRevealed(false);
  };

  return (
    <section id="scratch-date" className="section-padding scratch-section">

      <p className="small-heading">A LITTLE SURPRISE FOR YOU</p>

      <h2 className="section-title">
        Discover Our Special Day
      </h2>

      <p className="section-description">
        Scratch the golden card to reveal our wedding date.
      </p>

      <div className="scratch-card">

        <div className="scratch-reveal">
          <p>OUR WEDDING DAY</p>
          <h3>26 MAY 2027</h3>
          <p>Save the Date ♡</p>
        </div>

        {!revealed && (
          <canvas
            ref={canvasRef}
            width={600}
            height={260}
            className="scratch-canvas"
            onPointerDown={startScratch}
            onPointerMove={scratch}
            onPointerUp={stopScratch}
            onPointerCancel={stopScratch}
            onLostPointerCapture={stopScratch}
          />
        )}

        {!revealed && (
          <div className="scratch-instruction">
            ✨ Scratch Here ✨
          </div>
        )}

      </div>

      {revealed && (
        <button onClick={resetScratch} className="gold-button mt-6">
          Scratch Again
        </button>
      )}

    </section>
  );
}

export default ScratchDate;