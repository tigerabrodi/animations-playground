export function BouncingBall() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-zinc-400 text-sm">Bouncing Ball</p>
      <div className="w-12 h-12 bg-blue-500 rounded-full animate-bounce" />
    </div>
  );
}
