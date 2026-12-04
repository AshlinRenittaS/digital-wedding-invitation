import { useState } from "react";

import InvitationOpening from "./components/InvitationOpening";
import Home from "./components/Home";
import ScratchDate from "./components/ScratchDate";
import Countdown from "./components/Countdown";
import WeddingEvents from "./components/WeddingEvents";
import Location from "./components/Location";
import FinalPage from "./components/FinalPage";

function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);

  return (
    <main>

      {!invitationOpened ? (
        <InvitationOpening
          onOpen={() => setInvitationOpened(true)}
        />
      ) : (
        <>
          <nav className="site-nav">
            <a href="#home" className="nav-logo">M <span>&</span> A</a>

            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#scratch-date">Our Date</a>
              <a href="#countdown">Countdown</a>
              <a href="#events">Events</a>
              <a href="#location">Location</a>
            </div>
          </nav>

          <Home />
          <ScratchDate />

          <div id="countdown">
            <Countdown />
          </div>

          <WeddingEvents />
          <Location />
          <FinalPage />
        </>
      )}

    </main>
  );
}

export default App;