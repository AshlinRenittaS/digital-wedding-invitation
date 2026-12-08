import { useState } from "react";

import InvitationOpening from "./components/InvitationOpening";
import SiteNav from "./components/SiteNav";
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
        <InvitationOpening onOpen={() => setInvitationOpened(true)} />
      ) : (
        <>
          {/* the one and only navigation bar (fixed on top) */}
          <SiteNav /* musicSrc="/music/wedding.mp3" */ />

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