import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import blueCloth from "../assets/img/blauer-stoff-maschine.jpg";
import pouch from "../assets/img/blaue-tasche.jpg";
import spools from "../assets/img/garnrollen.jpg";
import shirts from "../assets/img/hemden.jpg";
import measuring from "../assets/img/mass-nehmen.jpg";
import needle from "../assets/img/nadel-blauer-stoff.jpg";
import beigeCloth from "../assets/img/naehen-beiger-stoff.jpg";
import brownCloth from "../assets/img/naehen-brauner-stoff.jpg";
import darkCloth from "../assets/img/naehen-dunkler-stoff.jpg";
import pins from "../assets/img/stecknadeln.jpg";
import bolts from "../assets/img/stoffballen.jpg";
import rolls from "../assets/img/stoffrollen.jpg";
import type { Dictionary } from "../i18n/de";
import { fill, useLanguage } from "../i18n/LanguageContext";
import { pinkedDrop, pinkedRise, pinkedSwatch } from "../lib/pinking";
import { ButtonLink } from "./Button";
import { ArrowLeft, ArrowRight, Pause, Play } from "./Icons";

/** zoom crops into photos that have pixels to spare. */
type Picture = { src: string; position: string; zoom?: number };
type Slide = {
  id: keyof Dictionary["hero"]["slides"];
  /**
   * Most photos are too small to fill a desktop screen on their own, so each
   * slide is sewn together from up to three lengths: one on phones, two on
   * desktops, three on very wide screens. That keeps every photo sharp.
   */
  lengths: [Picture, Picture, Picture];
  swatch: string;
};

const slides: Slide[] = [
  {
    id: "needle",
    lengths: [
      { src: needle, position: "50% 60%" },
      { src: spools, position: "50% 50%" },
      { src: shirts, position: "60% 50%" },
    ],
    swatch: rolls,
  },
  {
    id: "shirts",
    lengths: [
      { src: shirts, position: "55% 50%" },
      { src: pins, position: "50% 45%" },
      { src: needle, position: "50% 50%" },
    ],
    swatch: bolts,
  },
  {
    id: "blue",
    lengths: [
      { src: blueCloth, position: "52% 50%" },
      { src: darkCloth, position: "62% 50%", zoom: 1.25 },
      { src: pins, position: "50% 50%" },
    ],
    swatch: pouch,
  },
  {
    id: "beige",
    lengths: [
      { src: beigeCloth, position: "62% 50%", zoom: 1.35 },
      { src: brownCloth, position: "60% 50%", zoom: 1.42 },
      { src: spools, position: "50% 50%" },
    ],
    swatch: measuring,
  },
];

const SECONDS_PER_SLIDE = 7;
const laneClass = ["", "hidden md:block", "hidden 3xl:block"] as const;

type Change = { index: number; previous: number; direction: 1 | -1; count: number };

export function HeroSlideshow() {
  const { t } = useLanguage();
  const reduced = useReducedMotion() ?? false;
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.25 });
  const [change, setChange] = useState<Change>({ index: 0, previous: 0, direction: 1, count: 0 });
  const [wantsPlay, setWantsPlay] = useState(!reduced);
  const [tabVisible, setTabVisible] = useState(true);
  const progress = useMotionValue(0);
  const playing = wantsPlay && inView && tabVisible;
  const { index } = change;

  const goTo = useCallback((next: number, direction?: 1 | -1) => {
    setChange((current) => {
      const target = (next + slides.length) % slides.length;
      if (target === current.index) return current;
      return {
        index: target,
        previous: current.index,
        direction: direction ?? (target > current.index ? 1 : -1),
        count: current.count + 1,
      };
    });
  }, []);
  const step = useCallback((direction: 1 | -1) => goTo(index + direction, direction), [goTo, index]);

  useEffect(() => {
    const update = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  // The tape marker is the timer: when it reaches the next mark, the slide changes.
  useLayoutEffect(() => progress.set(0), [change.count, progress]);
  useEffect(() => {
    if (!playing) return;
    const timer = animate(progress, 1, {
      duration: SECONDS_PER_SLIDE * (1 - progress.get()),
      ease: "linear",
      onComplete: () => step(1),
    });
    return () => timer.stop();
  }, [playing, change.count, progress, step]);

  // Fetch the next slide early so the cloth never unrolls empty.
  useEffect(() => {
    for (const picture of slides[(index + 1) % slides.length]!.lengths) new Image().src = picture.src;
  }, [index]);

  // Arrow keys work while the hero is on screen and nothing else wants them.
  useEffect(() => {
    if (!inView) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const focused = document.activeElement;
      const free = !focused || focused === document.body || focused.tagName === "MAIN" || section.current?.contains(focused);
      if (!free) return;
      if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, step]);

  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (event: PointerEvent) => {
    const onControl = (event.target as Element).closest("a, button");
    swipeStart.current = onControl ? null : { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: PointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(event.clientY - start.y)) step(dx < 0 ? 1 : -1);
  };

  const slide = slides[index]!;
  const text = t.hero.slides[slide.id];

  return (
    <section
      ref={section}
      aria-roledescription={t.hero.roledescription}
      aria-label={t.hero.region}
      className="on-night relative flex h-svh max-h-[70rem] min-h-[40rem] touch-pan-y flex-col overflow-hidden select-none"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (swipeStart.current = null)}
    >
      <div className="absolute inset-0 grid md:grid-cols-[46fr_54fr] 3xl:grid-cols-[32fr_36fr_32fr]">
        {laneClass.map((className, lane) => (
          <Length key={lane} lane={lane} change={change} alt={lane === 0 ? text.alt : ""} className={className} />
        ))}
      </div>

      <div className="page relative mt-auto flex items-end justify-between gap-12 pb-8 md:pb-12">
        <div>
          <h1 className="text-[clamp(2.9rem,14.5vw,5.5rem)] leading-[1] md:text-[clamp(4rem,7.6vw,7.25rem)] md:whitespace-nowrap">
            {t.hero.titleLines.map((line, i) => (
              <span key={i} className="-mb-[0.06em] block overflow-hidden pb-[0.14em]">
                <motion.span
                  className="block"
                  initial={reduced ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.2, 0.75, 0.2, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[36ch] text-lg md:text-xl">{t.hero.intro}</p>
          <div className="mt-7 flex flex-wrap gap-4">
            <ButtonLink to="/kontakt">{t.hero.ctaContact}</ButtonLink>
            <ButtonLink to="/leistungen" variant="outline">
              {t.hero.ctaServices}
            </ButtonLink>
          </div>
        </div>
        <Swatch src={slide.swatch} alt={text.swatch} id={slide.id} />
      </div>

      <div className="relative">
        <div className="page flex items-center justify-between gap-4 pb-4">
          <p className="font-display text-xl leading-tight lg:sr-only" aria-live={wantsPlay ? "off" : "polite"}>
            {text.name}
          </p>
          <div className="ml-auto flex shrink-0 gap-2.5">
            <button type="button" className="knob" onClick={() => step(-1)} aria-label={t.hero.prev}>
              <ArrowLeft />
            </button>
            <button
              type="button"
              className="knob"
              onClick={() => setWantsPlay((value) => !value)}
              aria-label={wantsPlay ? t.hero.pause : t.hero.play}
            >
              {wantsPlay ? <Pause /> : <Play />}
            </button>
            <button type="button" className="knob" onClick={() => step(1)} aria-label={t.hero.next}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <Tape index={index} progress={progress} onSelect={goTo} />
      </div>
    </section>
  );
}

/** A navy glaze ties the photos together and carries the text. It sits below the cut edge, which stays bright. */
const Glaze = () => (
  <div
    aria-hidden="true"
    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(31_41_55/0.96)_6%,rgb(31_41_55/0.76)_40%,rgb(31_41_55/0.52)_62%,rgb(31_41_55/0.22)_78%,rgb(31_41_55/0.74)_94%)]"
  />
);

/** One length of cloth. The next photo unrolls over the last one along a pinked edge. */
function Length({ lane, change, alt, className }: { lane: number; change: Change; alt: string; className: string }) {
  const reduced = useReducedMotion();
  const unrolled = useMotionValue(1);
  const shape = change.direction === 1 ? pinkedDrop : pinkedRise;
  const clipPath = useTransform(unrolled, (v) => (v >= 1 ? "none" : shape(v, 26)));
  // The selvedge runs a little ahead of the photo and shows as a beige strip.
  const selvedge = useTransform(unrolled, (v) => (v <= 0 || v >= 1 ? "inset(100%)" : shape(Math.min(1, v + 0.016), 26)));

  useLayoutEffect(() => {
    if (change.count === 0 || reduced) {
      unrolled.set(1);
      return;
    }
    unrolled.set(0);
    const order = change.direction === 1 ? lane : 2 - lane;
    const run = animate(unrolled, 1, { duration: 1.25, delay: order * 0.16, ease: [0.72, 0, 0.18, 1] });
    return () => run.stop();
  }, [change, lane, reduced, unrolled]);

  const next = slides[change.index]!.lengths[lane]!;
  const last = slides[change.previous]!.lengths[lane]!;
  const zoom = next.zoom ?? 1;
  const scale = useTransform(unrolled, (v) => zoom * (1.1 - 0.1 * v));

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img src={last.src} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: last.position, scale: last.zoom ?? 1, transformOrigin: "50% 100%" }} />
      <Glaze />
      <motion.div aria-hidden="true" className="absolute inset-0 bg-beige" style={{ clipPath: selvedge }} />
      <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
        <motion.img
          src={next.src}
          alt={alt}
          draggable={false}
          className="h-full w-full object-cover"
          style={{ objectPosition: next.position, scale, transformOrigin: "50% 100%" }}
        />
        <Glaze />
      </motion.div>
      {lane > 0 && (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[5px] w-[1.5px] bg-[repeating-linear-gradient(180deg,var(--color-beige)_0_11px,transparent_11px_18px)] opacity-80"
        />
      )}
    </div>
  );
}

const swatchShape = pinkedSwatch(17, 20);

function Swatch({ src, alt, id }: { src: string; alt: string; id: string }) {
  return (
    <div className="relative hidden h-[15.5rem] w-[13rem] shrink-0 lg:block">
      <AnimatePresence initial={false}>
        <motion.div
          key={id}
          className="absolute inset-0 drop-shadow-[0_14px_18px_rgb(15_22_32/0.45)]"
          style={{ transformOrigin: "50% 6%" }}
          initial={{ opacity: 0, rotate: 14, y: -30 }}
          animate={{ opacity: 1, rotate: 3, y: 0, transition: { type: "spring", stiffness: 130, damping: 11, delay: 0.55 } }}
          exit={{ opacity: 0, rotate: -10, y: 60, transition: { duration: 0.4, ease: "easeIn" } }}
        >
          <img src={src} alt={alt} draggable={false} className="h-full w-full object-cover" style={{ clipPath: swatchShape }} />
          <svg aria-hidden="true" viewBox="0 0 40 40" className="absolute -top-3 left-1/2 w-10 -translate-x-1/2 overflow-visible">
            <path d="M12 34 27 9" stroke="#dfe6ee" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="28" cy="7" r="5" fill="var(--color-cloth)" />
            <circle cx="26.5" cy="5.5" r="1.5" fill="var(--color-beige)" />
          </svg>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Tape({ index, progress, onSelect }: { index: number; progress: MotionValue<number>; onSelect: (next: number) => void }) {
  const { t } = useLanguage();
  // Kept as a motion value so a slide change moves the marker without a re-render lag.
  const position = useMotionValue(index);
  const covered = useTransform([position, progress], ([at = 0, v = 0]: number[]) => `${((at + v) / slides.length) * 100}%`);
  useLayoutEffect(() => position.set(index), [index, position]);
  return (
    <div className="relative">
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-[1] bg-cloth/45 mix-blend-multiply" style={{ width: covered }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -top-2 bottom-0 z-[2] w-[3px] -translate-x-1/2 bg-cloth" style={{ left: covered }} />
      <ol className="tape grid grid-cols-4">
        {slides.map((slide, i) => (
          <li key={slide.id} className="border-l border-night first:border-l-0">
            <button
              type="button"
              aria-label={fill(t.hero.goTo, { n: i + 1, total: slides.length, name: t.hero.slides[slide.id].name })}
              aria-current={i === index ? "true" : undefined}
              onClick={() => onSelect(i)}
              className="relative z-[3] flex h-12 w-full items-end gap-3 px-3 pb-1.5 text-left leading-none transition-colors hover:bg-cloth/25 focus-visible:outline-offset-[-4px] focus-visible:outline-night active:bg-cloth/45 md:px-5"
            >
              <span className="font-display text-xl leading-none">{i + 1}</span>
              <span className={`hidden truncate pb-px text-[0.9375rem] leading-tight lg:block ${i === index ? "font-semibold" : ""}`}>
                {t.hero.slides[slide.id].name}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
