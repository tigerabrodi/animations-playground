export function range({ count }: { count: number }) {
  return Array.from({ length: count }, (_, i) => i);
}
