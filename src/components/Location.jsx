function Location() {
  const locations = [
    {
      title: "Wedding Ceremony",
      name: "Puthukudi Church, Nagercoil",
      query: "Puthukudi Church Nagercoil",
    },
    {
      title: "Wedding Lunch",
      name: "Abrayan Mahal",
      query: "Abrayan Mahal Nagercoil",
    },
  ];

  return (
    <section id="location" className="section-padding location-section">

      <p className="small-heading">WE WOULD LOVE TO SEE YOU</p>

      <h2 className="section-title">
        Find Our Locations
      </h2>

      <p className="section-description">
        Join us and celebrate these beautiful moments.
      </p>

      <div className="location-grid">

        {locations.map((place) => {
          const mapQuery = encodeURIComponent(place.query);

          return (
            <div className="location-card" key={place.title}>

              <h3>{place.title}</h3>

              <p>📍 {place.name}</p>

              <iframe
                title={place.title}
                src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
                className="gold-button"
              >
                Get Directions ↗
              </a>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Location;