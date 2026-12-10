import "./WeddingEvents.css";
import FloatingDecor from "./FloatingDecor";

/* ---- edit your events here ---- */
const EVENTS = [
  {
    key: "ceremony",
    title: "Wedding Ceremony",
    date: "26 May 2027",
    time: "9:30 AM",
    location: "Puthukudi Church, Nagercoil",
    start: "20270526T093000",
    end: "20270526T113000",
  },
  {
    key: "lunch",
    title: "Wedding Lunch",
    date: "26 May 2027",
    time: "12:00 PM",
    location: "Abrayan Mahal",
    start: "20270526T120000",
    end: "20270526T140000",
  },
];

/* ---- icons ---- */
const RingsIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="23" cy="40" r="15" />
    <circle cx="41" cy="40" r="15" />
    <path d="M17 18l4-6h6l4 6-7 7z" />
    <path d="M36 18l3-5h5l3 5-6 5z" />
  </svg>
);

const ClocheIcon = () => (
  <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
    <circle cx="32" cy="12" r="4" />
    <path d="M8 44c0-13 10-23 24-23s24 10 24 23H8Z" />
    <rect x="4" y="47" width="56" height="5" rx="2.5" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M12 14h2M16 14h.01M8 17h2M12 17h2" />
  </svg>
);

const ICONS = { ceremony: RingsIcon, lunch: ClocheIcon };

/* "Save the Date" -> downloads a calendar file (.ics) with both events */
function saveToCalendar() {
  const esc = (s) => s.replace(/,/g, "\\,");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const body = EVENTS.flatMap((e) => [
    "BEGIN:VEVENT",
    `UID:${e.key}-${e.start}@wedding-invitation`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${e.start}`,
    `DTEND:${e.end}`,
    `SUMMARY:${esc(e.title)}`,
    `LOCATION:${esc(e.location)}`,
    "END:VEVENT",
  ]);

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    ...body,
    "END:VCALENDAR",
  ].join("\r\n");

  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "wedding-save-the-date.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function WeddingEvents() {
  return (
    <section id="events" className="section-padding events-section">
      <FloatingDecor seed={3} />
      <h2 className="section-title">Wedding Events</h2>

      <div className="events-divider" aria-hidden="true">
        <i />
        <b>♡</b>
        <i />
      </div>

      <div className="events-grid">
        {EVENTS.map((event) => {
          const Icon = ICONS[event.key];
          return (
            <article className="event-card" key={event.key}>
              <span className="event-icon">
                <Icon />
              </span>

              <h3>{event.title}</h3>

              <p className="event-when">
                <span>{event.date}</span>
                <i aria-hidden="true">|</i>
                <span>{event.time}</span>
              </p>

              <p className="event-where">{event.location}</p>
            </article>
          );
        })}
      </div>

      <button type="button" className="events-button" onClick={saveToCalendar}>
        <span className="events-button-icon">
          <CalendarIcon />
        </span>
        Save the Date
      </button>
    </section>
  );
}

export default WeddingEvents;