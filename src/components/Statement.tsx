import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const THREAD =
  "M-20 70 C 160 20 300 150 470 110 S 640 10 700 60 S 690 170 620 150 S 600 40 760 50 S 1060 170 1240 90";

/** The promise of the studio, underlined by a thread that is pulled through while scrolling. */
export function Statement() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const needle = useRef<SVGGElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.95", "end 0.6"] });
  const pulled = useSpring(useTransform(scrollYProgress, [0, 1], [0.04, 1]), { stiffness: 80, damping: 22 });

  useMotionValueEvent(pulled, "change", (value) => {
    const line = path.current;
    if (!line || !needle.current || reduced) return;
    const at = Math.min(1, Math.max(0, value)) * line.getTotalLength();
    const a = line.getPointAtLength(Math.max(0, at - 1));
    const b = line.getPointAtLength(at);
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    needle.current.setAttribute("transform", `translate(${b.x} ${b.y}) rotate(${angle})`);
  });

  return (
    <div ref={box} className="page pt-24 md:pt-36">
      <p className="max-w-[17ch] font-display text-[clamp(2.4rem,6.6vw,6.25rem)] leading-[1.04] font-semibold text-balance">
        {t.statement}
      </p>
      <svg aria-hidden="true" viewBox="0 0 1360 190" className="mt-6 w-[max(100%,42rem)] max-w-none overflow-visible" fill="none">
        <motion.path
          ref={path}
          d={THREAD}
          stroke="var(--color-cloth)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ pathLength: reduced ? 1 : pulled }}
        />
        <g ref={needle} transform="translate(1240 90) rotate(-24)">
          <path d="M-2 0 C 4 -5 14 -5 22 -3.4 L 118 0 L 22 3.4 C 14 5 4 5 -2 0Z" fill="var(--color-beige)" />
          <path d="M5 0H18" stroke="var(--color-night)" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
