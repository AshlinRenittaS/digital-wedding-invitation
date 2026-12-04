function FinalPage() {
  const invitationLink = window.location.href;

  const shareMessage = encodeURIComponent(
    "You are invited to celebrate the wedding of Mira & Arjun! ❤️ " +
    invitationLink
  );

  return (
    <footer className="final-section">

      <p className="small-heading">WITH LOVE & BLESSINGS</p>

      <h2 className="script-title">
        Thank You!
      </h2>

      <div className="gold-divider">♡</div>

      <p className="final-message">
        Your presence will make our special day
        even more memorable.
      </p>

      <h2 className="final-names">
        Mira <span>&</span> Arjun
      </h2>

      <p className="home-date">26 MAY 2027</p>

      <a
        href={`https://wa.me/?text=${shareMessage}`}
        target="_blank"
        rel="noreferrer"
        className="gold-button"
      >
        Share Invitation ♡
      </a>

      <p className="copyright">
        Made with love | Mira & Arjun
      </p>

    </footer>
  );
}

export default FinalPage;