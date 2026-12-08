import "./Home.css";

/* ------------------------------------------------------------------ */
/*  Edit your details here                                             */
/* ------------------------------------------------------------------ */
const WEDDING = {
  intro: "TOGETHER WITH THEIR FAMILIES",
  bride: "Mira",
  groom: "Arjun",
  subtitle: "Joyfully Invite You to Celebrate Their Wedding",
  date: "26 May 2027",
  day: "Wednesday", // change / remove if you like
  venue: "Puthukudi Church",
  place: "Nagercoil",
};

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M12 14h2M16 14h.01M8 17h2M12 17h2" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2Zm0 10.2a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z" />
  </svg>
);

const ArrowDown = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Home                                                               */
/* ------------------------------------------------------------------ */
function Home() {
  return (
    <section id="home" className="home-section">
      {/* main content */}
      <div className="home-content">
        <p className="small-heading">{WEDDING.intro}</p>

        <h1 className="couple-names">
          {WEDDING.bride} <span>&amp;</span> {WEDDING.groom}
        </h1>

        <div className="gold-divider" aria-hidden="true">
          <i />
          <b>♡</b>
          <i />
        </div>

        <h2 className="home-subtitle">{WEDDING.subtitle}</h2>

        <div className="info-cards">
          <div className="info-card">
            <span className="info-icon"><CalendarIcon /></span>
            <div>
              <p className="info-main home-date">{WEDDING.date}</p>
              {WEDDING.day && <p className="info-sub">{WEDDING.day}</p>}
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon"><PinIcon /></span>
            <div>
              <p className="info-main home-location">{WEDDING.venue}</p>
              <p className="info-sub">{WEDDING.place}</p>
            </div>
          </div>
        </div>

        <a href="#scratch-date" className="gold-button" aria-label="Explore invitation">
          <span className="gold-button-text">Explore Invitation</span>
          <span className="gold-button-arrow"><ArrowDown /></span>
        </a>
      </div>
    </section>
  );
}

export default Home;