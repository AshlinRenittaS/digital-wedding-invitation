import "./FinalPage.css";

/* ---- edit your details here ---- */
const FINAL = {
  title: "Thank You!",
  message:
    "For being a part of our special day and for your love and blessings.",
  withLove: "With Love,",
  names: "Mira & Arjun",
  share: "Share Invitation ♡",
  copyright: "Made with love | Mira & Arjun",
};

const RingsIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="23" cy="40" r="15" />
    <circle cx="41" cy="40" r="15" />
    <path d="M17 18l4-6h6l4 6-7 7z" />
    <path d="M36 18l3-5h5l3 5-6 5z" />
  </svg>
);

function FinalPage() {
  const invitationLink = window.location.href;

  const shareMessage = encodeURIComponent(
    "You are invited to celebrate the wedding of Mira & Arjun! ❤️ " +
      invitationLink
  );

  return (
    <footer id="final" className="final-section">
      <div className="final-content">
        <h2 className="script-title">{FINAL.title}</h2>

        <div className="final-divider" aria-hidden="true">
          <i />
          <b>♡</b>
          <i />
        </div>

        <p className="final-message">{FINAL.message}</p>

        <p className="final-withlove">{FINAL.withLove}</p>
        <h3 className="final-names">{FINAL.names}</h3>

        <span className="final-rings">
          <RingsIcon />
        </span>

        <a
          href={`https://wa.me/?text=${shareMessage}`}
          target="_blank"
          rel="noreferrer"
          className="final-button"
        >
          {FINAL.share}
        </a>

        <p className="copyright">{FINAL.copyright}</p>
      </div>
    </footer>
  );
}

export default FinalPage;