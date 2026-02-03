"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

interface LoveLetterProps {
  onNext: () => void;
}

export default function LoveLetter({ onNext }: LoveLetterProps) {
  const [opacity, setOpacity] = useState(0);
  return (
    <div className="flex flex-col items-center justify-center gap-8 max-w-2xl w-full">
      <img
        src="/giphy.gif"
        alt="Romantic flowers in candlelight"
        className="w-full h-64 md:h-80 object-contain"
      />
      {/* Letter container - Vintage style */}
      <div
        className="w-full relative"
        style={{
          background: "linear-gradient(135deg, #f5e6d3 0%, #ede0d1 100%)",
        }}
      >
        {/* Decorative top border */}
        <div
          className="absolute top-4 left-4 right-4 h-1"
          style={{ background: "#c9956f" }}
        />
        {/* Vintage paper border effect */}
        <div
          className="absolute inset-0 border-8"
          style={{
            borderColor: "#d4a574",
            boxShadow: "inset 0 0 20px rgba(0,0,0,0.1)",
          }}
        />

        {/* Decorative bottom border */}
        <div
          className="absolute bottom-4 left-4 right-4 h-1"
          style={{ background: "#c9956f" }}
        />

        <div className="relative p-12 md:p-16">
          <div
            className={`absolute top-12 md:top-16 left-0 right-0 z-10 text-center mb-12 opacity-${100 - opacity}`}
          >
            <button
              className="text-3xl font-serif bg-[#8b4513] p-2"
              style={{ color: "#f5e6d3" }}
              onClick={() => setOpacity(100)}
            >
              Bless Me
            </button>
          </div>

          <div
            className={`opacity-${opacity}`}
            style={{
              animation:
                (opacity == 100 ? "gentleBounce" : "none") + " 1s ease",
            }}
          >
            {/* Decorative header */}
            <div className="text-center mb-12">
              <div className="text-5xl mb-6">✦</div>
              <h2 className="text-3xl font-serif" style={{ color: "#8b4513" }}>
                A Letter to You
              </h2>
              <div className="text-3xl mt-4">💌</div>
            </div>

            {/* Letter content - Vintage handwriting style */}
            <div
              className="space-y-8 leading-relaxed"
              style={{
                color: "#5a3a25",
                fontFamily: "Georgia, serif",
                fontSize: "1.05rem",
              }}
            >
              <p className="italic">Dearest,</p>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>

              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p>

              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo.
              </p>

              <p>
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
                aut fugit, sed quia consequuntur magni dolores eos qui ratione
                voluptatem sequi nesciunt.
              </p>

              <div
                className="pt-8 border-t-2"
                style={{ borderColor: "#d4a574" }}
              >
                <p className="italic">
                  With all my heart and eternal affection,
                </p>
                <p
                  className="text-xl font-serif mt-4"
                  style={{ color: "#8b4513" }}
                >
                  Your Most Devoted Valentine
                </p>
                <p className="text-3xl mt-4">💕</p>
              </div>
            </div>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-2 left-2 text-2xl">🌹</div>
          <div className="absolute top-2 right-2 text-2xl">🌷</div>
          <div className="absolute bottom-2 left-2 text-2xl">🌷</div>
          <div className="absolute bottom-2 right-2 text-2xl">🌹</div>
          <style>{`
          @keyframes gentleBounce {
            0% { opacity: 0; }
            100% { opacity: 100%; }
          }
        `}</style>
        </div>
      </div>

      {/* Next button */}
      <Button
        onClick={onNext}
        className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg h-auto rounded-full"
      >
        Next 🌹
      </Button>
    </div>
  );
}
