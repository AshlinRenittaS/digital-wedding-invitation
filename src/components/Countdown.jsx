import { useEffect, useState } from "react";
import "./Countdown.css";
import FloatingDecor from "./FloatingDecor";

/* ---- edit your date here ---- */
const WEDDING_DATE = new Date("2027-05-26T09:30:00");

const calculateTime = () => {
  const difference = WEDDING_DATE.getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

/* one circular box: gold ring + live progress arc + number + label */
function Ring({ value, label, max }) {
  const R = 46;
  const C = 2 * Math.PI * R;
  const fraction = Math.min(1, value / max);
  const gradId = `cd-grad-${label}`;

  return (
    <div className="countdown-box">
      <svg viewBox="0 0 100 100" className="countdown-svg" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c98a43" />
            <stop offset="55%" stopColor="#e3b878" />
            <stop offset="100%" stopColor="#a8601f" />
          </linearGradient>
        </defs>

        {/* full soft ring */}
        <circle
          cx="50"
          cy="50"
          r={R}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeOpacity="0.35"
          strokeWidth="3"
        />
        {/* live progress arc */}
        <circle
          cx="50"
          cy="50"
          r={R}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - fraction)}
          transform="rotate(-90 50 50)"
          className={fraction > 0.02 ? "countdown-arc smooth" : "countdown-arc"}
        />
      </svg>

      <div className="countdown-inner">
        <h3>{String(value).padStart(2, "0")}</h3>
        <p>{label}</p>
      </div>
    </div>
  );
}

function Countdown() {
  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(calculateTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Days", value: time.days, max: 365 },
    { label: "Hours", value: time.hours, max: 24 },
    { label: "Minutes", value: time.minutes, max: 60 },
    { label: "Seconds", value: time.seconds, max: 60 },
  ];

  return (
    <section className="section-padding countdown-section">
      <FloatingDecor seed={2} />
      <p className="small-heading">COUNTING EVERY MOMENT</p>

      <h2 className="section-title">The Big Day Is Coming!</h2>

      <div className="countdown-divider" aria-hidden="true">
        <i />
        <b>♡</b>
        <i />
      </div>

      <p className="section-description">Our forever journey begins in...</p>

      <div className="countdown-grid">
        {items.map((item) => (
          <Ring key={item.label} {...item} />
        ))}
      </div>

      <p className="countdown-message">
        We can't wait to celebrate with you! ♡
      </p>
    </section>
  );
}

export default Countdown;