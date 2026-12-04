function WeddingEvents() {
  const events = [
    {
      icon: "💍",
      title: "Wedding Ceremony",
      date: "26 May 2027",
      time: "9:30 AM",
      location: "Puthukudi Church, Nagercoil",
    },
    {
      icon: "🍽️",
      title: "Wedding Lunch",
      date: "26 May 2027",
      time: "12:00 PM",
      location: "Abrayan Mahal",
    },
  ];

  return (
    <section id="events" className="section-padding events-section">

      <p className="small-heading">JOIN OUR CELEBRATION</p>

      <h2 className="section-title">
        Wedding Events & Schedule
      </h2>

      <p className="section-description">
        Two special moments, one beautiful celebration.
      </p>

      <div className="events-grid">

        {events.map((event, index) => (
          <div className="event-card" key={event.title}>

            <span className="event-icon">{event.icon}</span>

            <h3>{event.title}</h3>

            <div className="gold-divider">♡</div>

            <p>📅 {event.date}</p>
            <p>🕘 {event.time}</p>
            <p>📍 {event.location}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default WeddingEvents;