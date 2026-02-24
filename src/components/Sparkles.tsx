"use client";

import { useEffect, useState } from "react";

type Star = {
  id: number;
  top: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  opacity: number;
};

export default function Sparkles() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const count = 28; // больше = заметнее
    const generated: Star[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 6 + Math.random() * 10,          // 6..16px
      duration: 1.8 + Math.random() * 3.2,   // 1.8..5s
      delay: Math.random() * 6,
      driftX: (Math.random() - 0.5) * 18,    // -9..+9px
      driftY: (Math.random() - 0.5) * 18,    // -9..+9px
      opacity: 0.25 + Math.random() * 0.55,  // 0.25..0.8
    }));

    setStars(generated);
  }, []);

  return (
    <div className="sparkle-layer" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="sparkle-star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            ["--dx" as any]: `${s.driftX}px`,
            ["--dy" as any]: `${s.driftY}px`,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  );
}