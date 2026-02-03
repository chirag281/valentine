"use client";

import { useRef } from "react";
import RomanticElapsedTimer from "@/components/romantic-elapsed-timer";

function PlayMusicButton({
  audioElement,
}: {
  audioElement: React.RefObject<HTMLAudioElement | null>;
}) {
  const playMusic = () => {
    if (audioElement.current !== null && audioElement.current.paused)
      audioElement.current.play();
  };
  return (
    <button
      className="text-3xl font-serif bg-[#8b4513] p-2"
      style={{ color: "#f5e6d3" }}
      onClick={playMusic}
    >
      Play Music
    </button>
  );
}

export default function FlowersAndVideo() {
  const audioElement = useRef<HTMLAudioElement>(null);
  return (
    <div className="flex flex-col items-center justify-center gap-12 w-full min-h-screen p-4">
      {/* Floating decorative flowers */}
      <div
        className="fixed top-4 left-4 text-4xl opacity-70 animate-bounce"
        style={{ animationDelay: "0s" }}
      >
        🌹
      </div>
      <div
        className="fixed top-20 right-8 text-4xl opacity-70 animate-bounce"
        style={{ animationDelay: "0.2s" }}
      >
        🌷
      </div>
      <div
        className="fixed bottom-20 left-8 text-4xl opacity-70 animate-bounce"
        style={{ animationDelay: "0.1s" }}
      >
        💐
      </div>
      <div
        className="fixed bottom-10 right-6 text-4xl opacity-70 animate-bounce"
        style={{ animationDelay: "0.3s" }}
      >
        🌹
      </div>

      {/* Large Bouquet of flowers - fills screen */}
      {/*<div className="text-center mb-12" style={{ animation: 'gentleBounce 3s ease-in-out infinite' }}>
        <div className="text-[200px] leading-none mb-8">🌹💐🌷💕🌷💐🌹</div>
        <h2 className="text-5xl md:text-6xl font-bold text-primary mt-12 font-serif">You make my heart bloom!</h2>
        <p className="text-2xl text-foreground/70 mt-6 italic">A bouquet of forever for you...</p>
        <style>{`
          @keyframes gentleBounce {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-30px) scale(1.02); }
          }
        `}</style>
      </div>*/}
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <PlayMusicButton audioElement={audioElement} />
        <img src="/bouquet.png" className="w-full h-screen object-contain" />
        <PlayMusicButton audioElement={audioElement} />
      </div>

      <RomanticElapsedTimer />
      {/* Romantic photos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        <div className="rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <img
            src="/romantic-photo-1.jpg"
            alt="Romantic flowers in candlelight"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>
        <div className="rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <img
            src="/romantic-photo-2.jpg"
            alt="Sunset bouquet of flowers"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>
      </div>

      {/* QR Code */}
      <div className="text-center mt-12">
        <p className="text-lg text-foreground/70 mb-6 font-serif">
          Scan to share this moment
        </p>
        <div className="bg-white p-6 rounded-lg shadow-lg inline-block">
          <img
            src="/qr-code.jpg"
            alt="QR code to share"
            className="w-48 h-48 md:w-56 md:h-56"
          />
        </div>
      </div>

      {/* Closing message with more flowers */}
      <div className="text-center space-y-6 mt-12 mb-8">
        <p className="text-2xl text-foreground/80 font-serif italic">
          Thank you for saying yes! 💕
        </p>
        <p className="text-2xl font-semibold text-primary font-serif">
          Happy Valentine's Day! 💐
        </p>
        <div className="flex gap-3 text-4xl justify-center mt-8">
          <span>🌹</span>
          <span>💕</span>
          <span>🌷</span>
          <span>💕</span>
          <span>💐</span>
        </div>
      </div>

      {/* Audio player - hidden but functional */}
      <audio
        loop
        className="hidden"
        onPlay={() => console.log("[v0] Music playing")}
        ref={audioElement}
      >
        <source
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          type="audio/mpeg"
        />
      </audio>
    </div>
  );
}
