import { useEffect, useState } from "react";

function Countdown() {
  const weddingDate = new Date("2027-05-26T09:30:00");

  const calculateTime = () => {
    const difference = weddingDate.getTime() - Date.now();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="section-padding countdown-section">

      <p className="small-heading">COUNTING EVERY MOMENT</p>

      <h2 className="section-title">
        The Big Day Is Coming!
      </h2>

      <p className="section-description">
        Our forever journey begins in...
      </p>

      <div className="countdown-grid">
        {items.map((item) => (
          <div className="countdown-box" key={item.label}>
            <h3>{String(item.value).padStart(2, "0")}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      <p className="countdown-message">
        We can't wait to celebrate with you! ♡
      </p>

    </section>
  );
}

export default Countdown;