"use client";

import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";

interface LoveLetterProps {
  onNext: () => void;
}

export default function LoveLetter({ onNext }: LoveLetterProps) {
  const [opacity, setOpacity] = useState(0);
  const audioElement = useRef<HTMLAudioElement>(null);
  const playMusic = () => {
    if (audioElement.current !== null && audioElement.current.paused)
      audioElement.current.play();
  };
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
              onClick={() => { setOpacity(100); playMusic(); }}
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
              className="space-y-8 leading-relaxed font-serif"
              style={{
                color: "#5a3a25",
                fontSize: "1.05rem",
              }}
            >
              <p className="italic">My Dear Pragukieeee,</p>

              <p>
                Thankyou for choosing me as your valentine my pretty lady. 
                I'm so blessed and so grateful kanchu.
                 This is our first valentine and it's so special to us. 
                 It's like we were waiting for it , forever. 
              </p>

              <p>
                The day you entered my life is like life got love filter . 
                Your smiles and giggles go completely crazy. 
                You are the garden full of tulips roses and beautiful scent and 
                I'm just a bee enjoying the presence in your world.
              </p>

              <p>
                 I'm so thankful to you, you finally said YESSSSSSSSS.
                  You're the most pretty and kind personality out there.
                  I love you soooooo sooooooo sooooooo muchhhh beautiful.
                Thankyou for giving me a new life .
              </p>

              <p>
                You just keep slaying me with your charm and aura. 
                Your godly presence and artistic breath keeps giving me goosebumps.
                 Please be happy forever baby and keep loving me like this babygirl.
              </p>

              <div
                className="pt-8 border-t-2"
                style={{ borderColor: "#d4a574" }}
              >
                <p className="italic">
                  With all my heart and eternal affection,
                  Ma timilayi maya garchuuu .
                </p>
                <p
                  className="text-xl font-serif mt-4"
                  style={{ color: "#8b4513" }}
                >
                  Your Dumbo and Forever Valentine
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
      {/* Audio player - hidden but functional */}
      <audio
        loop
        className="hidden"
        onPlay={() => console.log("[v0] Music playing")}
        ref={audioElement}
      >
        <source
          src="/song.mp3"
          type="audio/mpeg"
        />
      </audio>
    </div>
  );
}
