"use client";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import BookDemoButton from "./BookDemoButton";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SectionLabel from "./SectionLabel";
import type { Testimonial } from "@/lib/testimonials";

const VISIBLE = 3;
const INTERVAL_MS = 3500;
const MOVE = "700ms cubic-bezier(0.4, 0, 0.2, 1)";

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(reducedMotionQuery);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}


export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  // Need a parking slot below and an exit slot above, so at least 5 cards in the queue.
  const animated = items.length > VISIBLE;
  let list = items;
  while (animated && list.length > 0 && list.length < VISIBLE + 2) list = [...list, ...items];
  const L = list.length;

  useEffect(() => {
    if (!animated || paused || reduced) return;
    const t = setInterval(() => setStep((s) => s + 1), INTERVAL_MS);
    return () => clearInterval(t);
  }, [animated, paused, reduced]);

  if (!items.length) return null;

  const slotOf = (i: number) => {
    if (!animated) return i;
    const r = (((i - step) % L) + L) % L;
    return r === L - 1 ? -1 : r;
  };

  return (
    <section
      id="testimonials"
      className="bg-soft py-20 lg:py-28"
      aria-labelledby="testimonials-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
        <Reveal>
          <SectionHeading id="testimonials-title" size="lg" text="What People Say About Our Products" highlights={[{ word: "People Say", style: "circle", accent: "amber" }, { word: "Products", style: "underline", accent: "teal" }]} />
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Hear from teams who use Outstrip to run their accounting, compliance and daily operations.
          </p>
          <BookDemoButton className="mt-8">Book a Demo</BookDemoButton>
        </Reveal>

        <Reveal delay={100}>
          {/* Padding gives the card shadows room inside the clipped viewport. */}
          <div className="overflow-hidden p-4">
            <div
              role="list"
              className="relative [--card-h:14.5rem] [--shift:0.75rem] sm:[--card-h:9.5rem] sm:[--shift:1.5rem] lg:[--shift:2.5rem]"
              style={{ "--slot": "calc(var(--card-h) + 1rem)", height: "calc(var(--slot) * 3 - 1rem)" } as CSSProperties}
            >
              {list.map((t, i) => {
                const p = slotOf(i);
                const shown = p >= 0 && p < VISIBLE;
                const on = p === 1;
                const x = on ? "0px" : "var(--shift)";
                return (
                  <figure
                    key={i}
                    role="listitem"
                    aria-hidden={!shown}
                    inert={!shown}
                    className="absolute left-0 top-0 overflow-hidden border border-line bg-white p-4 sm:p-5"
                    style={{
                      width: "calc(100% - var(--shift))",
                      height: "var(--card-h)",
                      transform: `translate(${x}, calc(var(--slot) * ${p}))`,
                      opacity: shown ? 1 : 0,
                      boxShadow: on ? "0 18px 36px -22px rgba(37,99,235,.35)" : "0 6px 16px -14px rgba(17,24,39,.2)",
                      transition: p <= 2 ? `transform ${MOVE}, opacity ${MOVE}, box-shadow ${MOVE}` : "none",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1 bg-brand"
                      style={{ opacity: on ? 1 : 0, transition: `opacity ${MOVE}` }}
                    />
                    <svg className="absolute right-4 top-4 h-6 w-6 text-muted/40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M9.6 5C6.5 6.3 4 9.2 4 13.2V19h6.4v-6.2H7.2c.1-2.3 1.3-3.9 3.2-4.8L9.6 5zm9.6 0c-3.1 1.3-5.6 4.2-5.6 8.2V19H20v-6.2h-3.2c.1-2.3 1.3-3.9 3.2-4.8L19.2 5z" />
                    </svg>
                    <figcaption className="flex items-center gap-3.5 pr-10">
                      {t.image ? (
                        <Image src={t.image} alt="" width={48} height={48} unoptimized className="h-12 w-12 shrink-0 rounded-full object-cover" />
                      ) : (
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-tint text-sm font-bold text-brand" aria-hidden="true">{initials(t.name)}</span>
                      )}
                      <span className="min-w-0">
                        <span className="block font-bold leading-tight sm:truncate">{t.name}</span>
                        <span className="block text-sm leading-snug text-muted sm:truncate">{t.role}, {t.company}</span>
                      </span>
                    </figcaption>
                    <blockquote className="mt-2.5 line-clamp-5 text-[15px] leading-6 text-ink/80 sm:line-clamp-2">{t.quote}</blockquote>
                  </figure>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
