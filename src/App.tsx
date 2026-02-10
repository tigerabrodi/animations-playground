import { useState } from "react";
import { AnimationContainer } from "./AnimationContainer";
import { AddStars } from "./animations/AddStars";
import { BouncingBall } from "./animations/BouncingBall";
import { LikeButton } from "./animations/LikeButton";
import { PulsingRing } from "./animations/PulsingRing";
import { ShimmerButton } from "./animations/ShimmerButton";
import { SpinningSquare } from "./animations/SpinningSquare";

const tabs = [
  { label: "Shimmer Button", component: ShimmerButton },
  { label: "Add Stars", component: AddStars },
  { label: "Like Button", component: LikeButton },
  { label: "Bouncing Ball", component: BouncingBall },
  { label: "Pulsing Ring", component: PulsingRing },
  { label: "Spinning Square", component: SpinningSquare },
] as const;

function App() {
  const [activeTab, setActiveTab] = useState(0);

  const ActiveComponent = tabs[activeTab].component;

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      <nav className="flex gap-2 p-4 border-b border-zinc-800">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activeTab === i
                ? "bg-white text-black"
                : "bg-zinc-800 text-zinc-400 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <AnimationContainer>
        <ActiveComponent />
      </AnimationContainer>
    </div>
  );
}

export default App;
