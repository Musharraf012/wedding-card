/** Fixed values (not random) so server and client render the same thing. */
const petals = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 37 + 7) % 96}%`,
  size: 8 + ((i * 5) % 8),
  duration: 11 + ((i * 3) % 9),
  delay: -((i * 2.7) % 14),
}));

export default function Petals() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-y-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 overflow-hidden">
      {petals.map((p, i) => (
        <span key={i} className="petal"
          style={{ left: p.left, width: p.size, height: p.size, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }} />
      ))}
    </div>
  );
}
