import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./SiteNav.css";

/**
 * SiteNav – the ONE navigation bar for the whole website.
 * Render it once in App.jsx (see App.jsx). It is fixed to the top of the
 * screen, so it stays visible on every page/section.
 *
 * Optional: <SiteNav musicSrc="/music/wedding.mp3" />
 */

// ids must match the sections in App.jsx
const NAV = [
  { label: "Home", id: "home" },
  { label: "Our Date", id: "scratch-date" },
  { label: "Countdown", id: "countdown" },
  { label: "Events", id: "events" },
  { label: "Location", id: "location" },
];

const RingsIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <circle cx="18" cy="28" r="11" />
    <circle cx="30" cy="28" r="11" />
    <path d="M13 12l3-4h4l3 4-5 5z" strokeLinejoin="round" />
  </svg>
);

const MusicIcon = ({ muted }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 18V6l10-2v12" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="16.5" cy="16" r="2.5" />
    {muted && <path d="M3 3l18 18" />}
  </svg>
);

export default function SiteNav({ musicSrc = "" }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState("home");

  // underline the link of the section that is on screen
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return setPlaying((p) => !p);
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return createPortal(
    <div className="sitenav" role="banner">
      <a href="#home" className="sitenav-btn" aria-label="Home">
        <RingsIcon />
      </a>

      <div className="sitenav-links" role="navigation" aria-label="Main">
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={active === n.id ? "active" : ""}
          >
            {n.label}
          </a>
        ))}
      </div>

      <button
        type="button"
        className="sitenav-btn"
        onClick={toggleMusic}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <MusicIcon muted={!playing} />
      </button>

      {musicSrc && <audio ref={audioRef} src={musicSrc} loop preload="none" />}
    </div>,
    document.body
  );
}