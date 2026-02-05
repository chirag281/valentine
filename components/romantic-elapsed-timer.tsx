import React, { useEffect, useState } from "react";

const START_DATE = new Date("2025-04-13T21:00:00");

type ElapsedTime = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const RomanticElapsedTimer: React.FC = () => {
  const calculateElapsedTime = (): ElapsedTime => {
    const now = new Date();
    const difference = now.getTime() - START_DATE.getTime();

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return { days, hours, minutes, seconds };
  };

  const [elapsed, setElapsed] = useState<ElapsedTime>(calculateElapsedTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(calculateElapsedTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Since That Night 💖</h1>

      <div style={styles.timer}>
        {Object.entries(elapsed).map(([label, value]) => (
          <div key={label} style={styles.unit}>
            <span style={styles.number}>{value}</span>
            <span style={styles.label}>{label}</span>
          </div>
        ))}
      </div>

      <p style={styles.message}>Loving you more and more every second 🫸🩷</p>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
    color: "#7a1f3d",
    textAlign: "center",
    padding: "2rem",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "1.5rem",
  },
  timer: {
    display: "flex",
    gap: "1rem",
    marginBottom: "1.5rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  unit: {
    background: "rgba(255,255,255,0.6)",
    borderRadius: "16px",
    padding: "1rem",
    minWidth: "80px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },
  number: {
    fontSize: "2rem",
    fontWeight: 600,
    display: "block",
  },
  label: {
    fontSize: "0.8rem",
    textTransform: "capitalize",
    opacity: 0.8,
  },
  message: {
    fontSize: "1.1rem",
    marginTop: "1rem",
    maxWidth: "420px",
  },
};

export default RomanticElapsedTimer;
