export function SpinningSquare() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-zinc-400 text-sm">Spinning Square</p>
      <div className="w-16 h-16 bg-emerald-500 rounded-md animate-spin" />
    </div>
  );
}
