import { motion, useAnimationFrame, useMotionValue, useMotionValueEvent, transform, useReducedMotion, useScroll } from "motion/react";
import { useRef, type RefObject } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const WIDE = {
  box: "0 0 1360 380",
  thread:
    "M-300 300C-220 310-130 257-60 210C120 90 270 300 470 290C660 280 800 210 800 115C800 45 745 20 690 20C635 20 580 50 580 120C580 230 730 300 890 285C1030 270 1110 200 1215 175",
};
const NARROW = {
  box: "0 0 350 300",
  thread:
    "M-60 135C-50 125-40 118-30 110C30 50 70 200 140 215C215 230 265 170 265 105C265 55 235 25 195 25C155 25 125 55 125 100C125 180 190 262 285 250",
};

/** Where the loop begins and ends on the thread. */
const LOOP = [0.42, 0.8] as const;
/** Share of the thread that may be pulled per second, so a fast wheel cannot skip it. The loop takes its time. */
const TOP_SPEED = 1.2;
const LOOP_SPEED = 0.7;
/** Scroll position to pulled thread: the needle always answers the wheel, and the thread is finished shortly before the section leaves. */
const pullAt = transform([0, 0.3, 0.74, 0.9], [0.03, LOOP[0], LOOP[1], 1]);

/** The promise of the studio. The section stays pinned while a thread is pulled through a loop. */
export function Statement() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const track = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 0.6", "end end"] });
  const pulled = useMotionValue(reduced ? 1 : 0.03);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const dt = Math.min(delta, 50) / 1000;
    const now = pulled.get();
    const gap = pullAt(scrollYProgress.get()) - now;
    if (Math.abs(gap) < 0.0004) return;
    const move = gap * Math.min(1, dt * 9);
    const limit = now > LOOP[0] && now < LOOP[1] ? LOOP_SPEED : TOP_SPEED;
    pulled.set(now + Math.sign(move) * Math.min(Math.abs(move), limit * dt));
  });

  return (
    <section ref={track} data-statement className={`on-night ${reduced ? "" : "h-[210svh]"}`}>
      <div className={`flex flex-col justify-center overflow-hidden py-24 ${reduced ? "" : "sticky top-0 h-svh"}`}>
        <div className="page">
          <p className="max-w-[17ch] font-display text-[clamp(2.4rem,min(6.6vw,11svh),6.25rem)] leading-[1.04] font-semibold text-balance">
            {t.statement}
          </p>
          <Thread {...WIDE} pulled={pulled} scale={1} className="mt-4 hidden max-h-[46svh] md:block" />
          <Thread {...NARROW} pulled={pulled} scale={0.5} className="mt-8 md:hidden" />
        </div>
      </div>
    </section>
  );
}

function Thread({
  box,
  thread,
  pulled,
  scale,
  className,
}: {
  box: string;
  thread: string;
  pulled: ReturnType<typeof useMotionValue<number>>;
  scale: number;
  className: string;
}) {
  const path = useRef<SVGPathElement>(null);
  const needle = useRef<SVGGElement>(null);
  const place = (value: number) => {
    const line = path.current;
    if (!line || !needle.current) return;
    const at = Math.min(1, Math.max(0.002, value)) * line.getTotalLength();
    const a = line.getPointAtLength(at - 1);
    const b = line.getPointAtLength(at);
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    needle.current.setAttribute("transform", `translate(${b.x} ${b.y}) rotate(${angle}) scale(${scale})`);
  };
  useMotionValueEvent(pulled, "change", place);
  const attach = (node: SVGGElement | null) => {
    (needle as RefObject<SVGGElement | null>).current = node;
    if (node) place(pulled.get());
  };
  return (
    <svg aria-hidden="true" viewBox={box} className={`w-full overflow-visible ${className}`} fill="none">
      <motion.path
        ref={path}
        d={thread}
        stroke="var(--color-cloth)"
        strokeWidth={scale === 1 ? 5 : 3}
        strokeLinecap="round"
        style={{ pathLength: pulled }}
      />
      <g ref={attach} data-needle>
        <path d="M-3 0C5-7 18-7 28-4.6L132 0 28 4.6C18 7 5 7-3 0Z" fill="var(--color-beige)" />
        <path d="M6 0H23" stroke="var(--color-night)" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
