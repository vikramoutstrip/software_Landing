/** Handwritten "Coming Soon" with hand-drawn golden bursts on either side. Pure SVG + CSS. */

const rays = [165, 200, 235, 270];

function Burst({ flip = false }: { flip?: boolean }) {
  const cx = 78;
  const cy = 66;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={`burst pointer-events-none absolute top-1/2 h-16 w-16 -translate-y-1/2 overflow-visible text-gold sm:h-24 sm:w-24 lg:h-28 lg:w-28 ${
        flip ? "left-full -ml-1 -scale-x-100 sm:ml-1" : "right-full -mr-1 sm:mr-1"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {rays.map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        const r1 = 20 + (i % 2) * 4;
        const r2 = 42 + (i % 2 === 0 ? 4 : -2);
        // A slight bend makes each ray look hand-drawn.
        const mx = cx + Math.cos(a + 0.05) * ((r1 + r2) / 2);
        const my = cy + Math.sin(a + 0.05) * ((r1 + r2) / 2);
        return (
          <path
            key={deg}
            pathLength={1}
            style={{ ["--d" as string]: `${0.15 + i * 0.12}s` }}
            d={`M${(cx + Math.cos(a) * r1).toFixed(1)} ${(cy + Math.sin(a) * r1).toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(cx + Math.cos(a) * r2).toFixed(1)} ${(cy + Math.sin(a) * r2).toFixed(1)}`}
          />
        );
      })}
      {/* small confetti strokes */}
      <path pathLength={1} style={{ ["--d" as string]: "0.7s" }} d="M44 92l12-6" />
      <path pathLength={1} style={{ ["--d" as string]: "0.8s" }} d="M8 66h14" />
      {/* sparkle star */}
      <path className="pop" style={{ ["--d" as string]: "0.9s" }} fill="currentColor" stroke="none" d="M20 14c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" />
      <circle className="pop" style={{ ["--d" as string]: "1s" }} cx="62" cy="10" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ComingSoon({ className = "" }: { className?: string }) {
  return (
    <p className={`mt-8 text-center ${className}`}>
      <span className="hand relative inline-block px-1 text-5xl font-bold leading-none text-ink sm:text-6xl lg:text-7xl">
        <Burst />
        Coming Soon
        <Burst flip />
      </span>
    </p>
  );
}
