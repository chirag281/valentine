"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface ValentineQuestionProps {
  onYes: () => void;
}

export default function ValentineQuestion({ onYes }: ValentineQuestionProps) {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const originalPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Store the original button position on mount
    if (noButtonRef.current) {
      const rect = noButtonRef.current.getBoundingClientRect();
      originalPosRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const buttonCenterX = originalPosRef.current.x;
      const buttonCenterY = originalPosRef.current.y;

      // Vector from button center to cursor
      const dx = e.clientX - buttonCenterX;
      const dy = e.clientY - buttonCenterY;
      const distToMouse = Math.sqrt(dx * dx + dy * dy);

      // If cursor is within 120px, move the button away
      if (distToMouse < 120 && distToMouse > 0) {
        // Normalize the vector (direction from button to cursor)
        const dirX = dx / distToMouse;
        const dirY = dy / distToMouse;

        // Move in opposite direction, further as cursor gets closer
        const moveDistance = Math.max(140 - distToMouse, 80);
        const newX = -dirX * moveDistance;
        const newY = -dirY * moveDistance;

        setNoPosition({ x: newX, y: newY });
      } else if (distToMouse >= 120) {
        // Reset when cursor is far enough
        setNoPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-8 text-center max-w-md font-serif">
      {/* Heart decorations */}
      <div className="text-5xl animate-bounce" style={{ animationDelay: "0s" }}>
        💗
      </div>
      <img
        src="/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
        alt="Romantic flowers in candlelight"
        className="w-full h-64 md:h-80 object-cover"
      />

      {/* Main question */}
      <h1 className="text-5xl md:text-6xl font-bold text-primary">
        Will you be my Valentine?
      </h1>

      {/* Buttons */}
      <div
        ref={containerRef}
        className="flex gap-6 flex-wrap justify-center mt-8 relative h-24 w-full"
      >
        <Button
          onClick={onYes}
          className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg h-auto rounded-full"
        >
          Yes 💕
        </Button>

        <button
          ref={noButtonRef}
          onClick={() => {}}
          className="px-8 py-6 text-lg font-semibold bg-foreground/10 hover:bg-foreground/20 text-foreground rounded-full transition-colors duration-200"
          style={{
            transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          No 😢
        </button>
      </div>

      {/* Bottom hearts */}
      <div className="flex gap-4 text-3xl mt-12">
        <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>
          💗
        </span>
        <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
          💗
        </span>
        <span className="animate-bounce" style={{ animationDelay: "0.3s" }}>
          💗
        </span>
      </div>
    </div>
  );
}
