import { useCallback, useState } from "react";
import "./ShimmerButton.css";

const SHIMMER_DURATION = 1000;

let nextShimmerId = 0;

interface Shimmer {
  id: number;
}

export function ShimmerButton() {
  const [shimmers, setShimmers] = useState<Shimmer[]>([]);

  const generateShimmer = useCallback(() => {
    const id = nextShimmerId++;
    setShimmers((prev) => [...prev, { id }]);

    setTimeout(() => {
      setShimmers((prev) => prev.filter((s) => s.id !== id));
    }, SHIMMER_DURATION + 200);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-zinc-400 text-sm">Shimmer Button</p>

      <button
        className="shimmer-button"
        onMouseEnter={generateShimmer}
        onFocus={generateShimmer}
      >
        <span className="relative z-10">Buy Now</span>

        {shimmers.map((shimmer) => (
          <span
            key={shimmer.id}
            className="shimmer"
            style={{ animationDuration: `${SHIMMER_DURATION}ms` }}
          />
        ))}
      </button>
    </div>
  );
}
