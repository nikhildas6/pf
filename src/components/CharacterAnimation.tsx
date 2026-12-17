"use client";

import React from "react";
import RiggedCharacter from "./RiggedCharacter";
import confetti from "canvas-confetti";
import { soundManager } from "./SoundEffects";

export default function CharacterAnimation() {
  // Click companion for happy chime & pastel confetti
  const handleCompanionClick = () => {
    soundManager.playChime("sparkle");
    try {
      confetti({
        particleCount: 35,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#A8D8F0", "#326789", "#D9EEFF", "#EAE4FF", "#FFB7B2"],
      });
    } catch {
      // Confetti fallback
    }
  };

  return (
    <div
      onClick={handleCompanionClick}
      className="fixed top-[35vh] left-[65vw] lg:top-[42vh] lg:left-[72vw] -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto cursor-pointer select-none w-36 sm:w-44 md:w-52 h-60 sm:h-72"
      title="Click Sneha to say hi!"
    >
      <RiggedCharacter
        walkCycle={0}
        isWalking={false}
        pose="wave"
        direction={-1}
        speechText="Hi! Welcome to my world! ✨"
      />
    </div>
  );
}

