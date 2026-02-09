export function AnimationContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      {children}
    </div>
  );
}
