import "./Location.css";
import FloatingDecor from "./FloatingDecor";

/* ---- edit your venues here ----
   photo: put a picture in public/images/ and write its path,
          e.g. "/images/puthukudi-church.jpg"
          (leave "" to show a simple illustration instead)               */
const LOCATIONS = [
  {
    key: "ceremony",
    title: "Wedding Ceremony",
    name: "Puthukudi Church,",
    city: "Nagercoil",
    query: "Puthukudi Church Nagercoil",
    photo: "/images/church.jpg",
    kind: "church",
  },
  {
    key: "lunch",
    title: "Wedding Lunch",
    name: "Abrayan Mahal,",
    city: "Nagercoil",
    query: "Abrayan Mahal Nagercoil",
    photo: "/images/mrg_hall.jpg",
    kind: "hall",
  },
];

/* ---- icons ---- */
const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2Zm0 10.2a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z" />
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3.4 11.2 20 3.6c.8-.4 1.6.4 1.2 1.2L13.6 21c-.4.9-1.7.8-2-.1l-1.7-5.5L4 13.1c-.9-.3-1-1.5-.1-1.9l-.5 0Zm7.9 2.4 1.3 4 5.2-10.9-8.6 5.2 2.1 1.7Z" />
  </svg>
);

/* simple illustration shown when no photo is set */
function Illustration({ kind }) {
  return (
    <svg viewBox="0 0 160 120" className="loc-illus" aria-hidden="true">
      <defs>
        <linearGradient id={`sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde6d3" />
          <stop offset="100%" stopColor="#fbd3b4" />
        </linearGradient>
      </defs>
      <rect width="160" height="120" fill={`url(#sky-${kind})`} />
      <rect y="98" width="160" height="22" fill="#e9c9a6" />
      {kind === "church" ? (
        <g fill="#fffaf4" stroke="#b8742f" strokeWidth="1.6" strokeLinejoin="round">
          <rect x="34" y="58" width="92" height="42" />
          <rect x="62" y="34" width="36" height="66" />
          <path d="M62 34 80 14l18 20Z" fill="#f2c9a2" />
          <path d="M80 4v14M74 9h12" fill="none" strokeLinecap="round" />
          <path d="M72 100V80a8 8 0 0 1 16 0v20Z" fill="#c98a43" />
          <path d="M44 100V84a5 5 0 0 1 10 0v16ZM106 100V84a5 5 0 0 1 10 0v16Z" fill="#f2c9a2" />
          <circle cx="80" cy="50" r="5" fill="#f2c9a2" />
        </g>
      ) : (
        <g fill="#fffaf4" stroke="#b8742f" strokeWidth="1.6" strokeLinejoin="round">
          <rect x="30" y="62" width="100" height="38" />
          <path d="M52 62a28 28 0 0 1 56 0Z" fill="#f2c9a2" />
          <path d="M80 26v8" fill="none" strokeLinecap="round" />
          <circle cx="80" cy="24" r="3" fill="#c98a43" />
          <path d="M70 100V82a10 10 0 0 1 20 0v18Z" fill="#c98a43" />
          <path d="M40 100V78M52 100V78M108 100V78M120 100V78" fill="none" />
        </g>
      )}
    </svg>
  );
}

function Location() {
  return (
    <section id="location" className="section-padding location-section">
      <FloatingDecor seed={4} />
      <h2 className="section-title">Venue Location</h2>

      <div className="location-divider" aria-hidden="true">
        <i />
        <b>♡</b>
        <i />
      </div>

      <div className="location-list">
        {LOCATIONS.map((place) => {
          const q = encodeURIComponent(place.query);
          const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${q}`;

          return (
            <article className="location-card" key={place.key}>
              {/* photo */}
              <div className="loc-photo">
                {place.photo ? (
                  <img src={place.photo} alt={place.name} loading="lazy" />
                ) : (
                  <Illustration kind={place.kind} />
                )}
              </div>

              {/* text */}
              <div className="loc-info">
                <span className="loc-pin">
                  <PinIcon />
                </span>
                <p className="loc-label">{place.title}</p>
                <h3>
                  {place.name}
                  <br />
                  {place.city}
                </h3>
              </div>

              {/* map (tap to open Google Maps) */}
              <a
                className="loc-map"
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${place.title} location in Google Maps`}
              >
                <iframe
                  title={`${place.title} map`}
                  src={`https://maps.google.com/maps?q=${q}&output=embed`}
                  loading="lazy"
                  tabIndex={-1}
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </a>

              {/* directions button, sits on the bottom edge of the card */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="loc-button"
              >
                <span className="loc-button-icon">
                  <SendIcon />
                </span>
                Get Directions
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Location;