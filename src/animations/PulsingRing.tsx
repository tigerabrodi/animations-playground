export function PulsingRing() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-zinc-400 text-sm">Pulsing Ring</p>
      <div className="w-20 h-20 rounded-full border-4 border-purple-500 animate-ping" />
    </div>
  );
}
