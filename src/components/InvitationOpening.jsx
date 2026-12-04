import { useState } from "react";

function InvitationOpening({ onOpen }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);

    setTimeout(() => {
      onOpen();
    }, 1000);
  };

  return (
    <div className="invitation-screen">
      <div className="opening-content">

        <p className="small-heading">YOU ARE CORDIALLY INVITED</p>

        <h1 className="script-title">You're Invited</h1>

        <div className={`envelope ${opened ? "envelope-open" : ""}`}>
          <div className="envelope-back"></div>
          <div className="envelope-letter">
            <span>Mira</span>
            <span className="letter-heart">♥</span>
            <span>Arjun</span>
          </div>
          <div className="envelope-flap"></div>
          <div className="envelope-front"></div>
          <div className="wax-seal">♥</div>
        </div>

        <p className="opening-description">
          A beautiful journey begins with a special invitation.
        </p>

        <button onClick={handleOpen} className="gold-button">
          Open Invitation →
        </button>

      </div>
    </div>
  );
}

export default InvitationOpening;