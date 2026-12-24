import type { ReactNode } from "react";

type Accent = "amber" | "teal" | "plum" | "sky" | "red";
type Decoration = "underline" | "circle" | "marker" | "dot" | "color";

export type Highlight = { word: string; style: Decoration; accent?: Accent };

const accents: Record<Accent, string> = {
  amber: "#fbb034",
  teal: "#00c9a7",
  plum: "var(--brand)",
  sky: "#60a5fa",
  red: "#ef4444",
};

const sizes = {
  sm: "text-[1.75rem] sm:text-4xl",
  md: "text-4xl sm:text-5xl",
  lg: "text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4rem]",
} as const;

const stroke = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" } as const;

function Decorated({ h, children }: { h: Highlight; children: string }) {
  const c = accents[h.accent ?? "amber"];
  if (h.style === "color") return <span style={{ color: c }}>{children}</span>;
  return (
    
    <span className="relative isolate inline-block whitespace-nowrap">
      {children}
      {h.style === "underline" && (
        <svg aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-2 h-3 w-full overflow-visible" viewBox="0 0 100 12" preserveAspectRatio="none">
          <path d="M1 8 C18 3 36 10 55 5 S86 4 99 7" stroke={c} strokeWidth={5} {...stroke} />
        </svg>
      )}
      {h.style === "dot" && (
        <>
          <svg aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-2 h-3 w-full overflow-visible" viewBox="0 0 100 12" preserveAspectRatio="none">
            <path d="M1 7 C25 9 50 5 99 6" stroke={c} strokeWidth={5} {...stroke} />
          </svg>
          <svg aria-hidden className="pointer-events-none absolute -bottom-1.5 -right-3 size-2.5 overflow-visible" viewBox="0 0 10 10">
            <circle cx="5" cy="5" r="4" fill={c} />
          </svg>
        </>
      )}
      {h.style === "circle" && (
        <svg aria-hidden className="pointer-events-none absolute -left-3 -top-2 -z-10 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
          <path d="M55 3 C24 0 3 9 5 21 C7 34 40 39 68 36 C94 33 99 18 88 10 C79 4 58 2 38 5" stroke={c} strokeWidth={4} {...stroke} />
        </svg>
      )}
      {h.style === "marker" && (
        <svg aria-hidden className="pointer-events-none absolute -inset-x-1.5 bottom-0 -z-10 h-[55%] w-[calc(100%+0.75rem)]" viewBox="0 0 100 20" preserveAspectRatio="none">
          <path d="M2 4 C25 1 60 3 98 2 L97 17 C70 19 30 16 3 18 Z" fill={c} opacity={0.55} />
        </svg>
      )}
    </span>
  );
}

/** Little hand-drawn burst of strokes, drawn above the heading. */
function Sparks({ accent, center }: { accent: Accent; center: boolean }) {
  const c = accents[accent];
  return (
    <svg
      aria-hidden
      viewBox="0 0 180 70"
      className={`pointer-events-none absolute -top-9 h-14 w-36 overflow-visible sm:-top-12 sm:h-[4.5rem] sm:w-44 ${center ? "left-1/2 -translate-x-[78%]" : "left-4"}`}
    >
      <g stroke={c} strokeWidth={4} {...stroke}>
        <path d="M30 40 C42 44 56 50 70 56" />
        <path d="M88 14 C94 26 100 40 104 52" />
        <path d="M144 10 C140 24 136 36 128 50" />
        <path d="M168 42 C160 48 150 52 140 60" />
        <path d="M10 66 C14 64 18 62 22 60" />
      </g>
      <circle cx="176" cy="28" r="3" fill={c} />
    </svg>
  );
}

/**
 * Handwritten section heading. `highlights` name words that appear in `text`; the heading text
 * itself is never altered. Semantic level is chosen with `as`.
 */
export default function SectionHeading({
  as: Tag = "h2",
  text,
  highlights = [],
  size = "md",
  align = "left",
  sparks,
  id,
  className = "",
}: {
  as?: "h1" | "h2" | "h3";
  text: string;
  highlights?: Highlight[];
  size?: keyof typeof sizes;
  align?: "left" | "center";
  sparks?: Accent;
  id?: string;
  className?: string;
}) {
  const parts: ReactNode[] = [];
  let rest = text;
  let key = 0;
  // Highlights are applied in the order they appear in the text.
  const ordered = highlights
    .map((h) => ({ h, at: text.indexOf(h.word) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at);
  let consumed = 0;
  for (const { h, at } of ordered) {
    const local = at - consumed;
    if (local < 0) continue;
    if (local > 0) parts.push(rest.slice(0, local));
    parts.push(<Decorated key={key++} h={h}>{h.word}</Decorated>);
    rest = rest.slice(local + h.word.length);
    consumed = at + h.word.length;
  }
  if (rest) parts.push(rest);

  return (
    <Tag
      id={id}
      className={`hand relative font-bold leading-[1.15] text-ink ${sizes[size]} ${align === "center" ? "text-center" : ""} ${sparks ? "pt-4" : ""} ${className}`}
    >
      {sparks && <Sparks accent={sparks} center={align === "center"} />}
      {parts}
    </Tag>
  );
}
