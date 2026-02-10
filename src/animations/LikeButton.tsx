import { useCallback, useState } from "react";
import { random } from "../utils/random";
import { range } from "../utils/range";
import "./LikeButton.css";

const FADE_DURATION = 1000;

interface Particle {
  id: number;
  top: string;
  left: string;
}

let nextParticleId = 0;

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  const handleClick = useCallback(() => {
    const willBeLiked = !liked;
    setLiked(willBeLiked);

    if (!willBeLiked) return;

    const newParticles = range({ count: 5 }).map(() => ({
      id: nextParticleId++,
      top: random({ min: 0, max: 100 }) + "%",
      left: random({ min: 0, max: 100 }) + "%",
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !newParticles.some((np) => np.id === p.id)),
      );
    }, FADE_DURATION + 200);
  }, [liked]);

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-zinc-400 text-sm">Like Button with Particles</p>

      <button
        onClick={handleClick}
        className={`relative p-4 bg-transparent border-none rounded-full cursor-pointer transition-colors hover:bg-white/10 group`}
      >
        <svg
          className="relative block w-12 h-12"
          viewBox="0 0 24 24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
            className={`transition-all ${
              liked
                ? "fill-[oklch(0.65_0.3_19.41)] stroke-[oklch(0.65_0.3_19.41)]"
                : "fill-none stroke-zinc-400 group-hover:stroke-[oklch(0.65_0.3_19.41)]"
            }`}
          />
        </svg>

        {particles.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              top: particle.top,
              left: particle.left,
              animationDuration: `${FADE_DURATION}ms`,
            }}
          />
        ))}

        <span className="sr-only">{liked ? "Unlike" : "Like"}</span>
      </button>
    </div>
  );
}
