import { useCallback, useState } from "react";
import { random } from "../utils/random";
import { range } from "../utils/range";
import "./AddStars.css";

interface Star {
  id: number;
  top: number;
  left: number;
  size: number;
  rotation: number;
  opacity: number;
}

let nextStarId = 0;

export function AddStars() {
  const [stars, setStars] = useState<Star[]>([]);

  const handleClick = useCallback(() => {
    const newStars = range({ count: random({ min: 3, max: 5 }) }).map(() => ({
      id: nextStarId++,
      top: random({ min: 3, max: 90 }),
      left: random({ min: 3, max: 95 }),
      size: random({ min: 16, max: 32 }),
      rotation: random({ min: -30, max: 30 }),
      opacity: random({ min: 60, max: 100 }) / 100,
    }));

    setStars((prev) => [...prev, ...newStars]);
  }, []);

  return (
    <div className="relative w-full max-w-[900px] aspect-square rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden">
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute star-pop select-none"
          style={
            {
              top: `${star.top}%`,
              left: `${star.left}%`,
              fontSize: `${star.size}px`,
              "--rotation": `${star.rotation}deg`,
              opacity: star.opacity,
            } as React.CSSProperties
          }
        >
          ⭐
        </span>
      ))}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <button
          onClick={handleClick}
          className="px-10 py-4 bg-blue-700 hover:bg-blue-600 text-white text-lg font-bold rounded-xl cursor-pointer transition-colors tracking-wide"
        >
          ADD STARS
        </button>
      </div>
    </div>
  );
}
