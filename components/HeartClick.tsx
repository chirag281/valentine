import { useState } from "react";
import "./HeartClick.css";

export default function HeartClick() {
  const [hearts, setHearts] = useState([]);

  const createHeart = (e) => {
    const x = e.clientX || e.touches?.[0].clientX;
    const y = e.clientY || e.touches?.[0].clientY;

    const id = Date.now();

    setHearts((prev) => [...prev, { id, x, y }]);

    // Remove heart after animation
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 1000);
  };

  return (
    <div
      className="heart-container"
      onClick={createHeart}
      onTouchStart={createHeart}
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart"
          style={{ left: heart.x, top: heart.y }}
        >
          ❤️
        </span>
      ))}
      <p className="hint">Click or tap 💕</p>
    </div>
  );
}
