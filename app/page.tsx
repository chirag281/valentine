"use client";

import { useState, useRef } from "react";
import ValentineQuestion from "@/components/valentine-question";
import LoveLetter from "@/components/love-letter";
import FlowersAndVideo from "@/components/flowers-and-video";
import "@/components/HeartClick.css";

export default function Home() {
  const [page, setPage] = useState<"question" | "letter" | "flowers">(
    "question",
  );
  const [hearts, setHearts] = useState([]);
  const containerRef = useRef(null);

  const createHeart = (e) => {
    const rect = containerRef.current.getBoundingClientRect();

    const point = e.touches ? e.touches[0] : e;

    const x = point.pageX - rect.left - window.scrollX;
    const y = point.pageY - rect.top - window.scrollY;

    const id = Date.now();

    setHearts((prev) => [...prev, { id, x, y }]);

    // Remove heart after animation
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 1000);
  };

  return (
    <main
      className="min-h-screen bg-gradient-to-br from-background via-background to-accent/20 flex items-center justify-center p-4"
      onClick={createHeart}
      onTouchStart={createHeart}
      ref={containerRef}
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
      {page === "question" && (
        <ValentineQuestion
          onYes={() => {
            setPage("letter");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}
      {page === "letter" && (
        <LoveLetter
          onNext={() => {
            setPage("flowers");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}
      {page === "flowers" && <FlowersAndVideo />}
    </main>
  );
}
