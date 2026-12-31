import { animate, AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState, type PointerEvent } from "react";
import blueCloth from "../assets/img/blauer-stoff-maschine.jpg";
import pouch from "../assets/img/blaue-tasche.jpg";
import spools from "../assets/img/garnrollen.jpg";
import shirts from "../assets/img/hemden.jpg";
import needle from "../assets/img/nadel-blauer-stoff.jpg";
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
];

const DWELL = 7000; // ms a slide rests once it has unrolled
const UNROLL = 2.4; // seconds
const TOOTH_WIDTH = 30; // px
const laneClass = ["", "hidden md:block", "hidden 3xl:block"] as const;

type State = { from: number; to: number; target: number; direction: 1 | -1; running: boolean };
type Action = { type: "step"; direction: 1 | -1 } | { type: "goTo"; index: number } | { type: "finished" };

/**
 * One transition runs at a time. Requests made meanwhile only move the target,
 * so quick clicks never cut a half-unrolled slide short.
 */
function reduce(state: State, action: Action): State {
  if (action.type === "finished") {
    if (state.target === state.to) return { ...state, from: state.to, running: false };
    return { ...state, from: state.to, to: state.target, running: true };
  }
  const target =
    action.type === "goTo" ? action.index : (state.target + action.direction + slides.length) % slides.length;
  const direction = action.type === "goTo" ? (target > state.target ? 1 : -1) : action.direction;
  if (state.running) return { ...state, target, direction: target === state.to ? state.direction : direction };
  if (target === state.to) return state;
  return { from: state.to, to: target, target, direction, running: true };
}

export function HeroSlideshow() {
  const { t } = useLanguage();
  const reduced = useReducedMotion() ?? false;
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.25 });
  const [state, dispatch] = useReducer(reduce, { from: 0, to: 0, target: 0, direction: 1, running: false });
  const [wantsPlay, setWantsPlay] = useState(!reduced);
  const [tabVisible, setTabVisible] = useState(true);
  const playing = wantsPlay && inView && tabVisible;
  const step = useCallback((direction: 1 | -1) => dispatch({ type: "step", direction }), []);
  const finished = useCallback(() => dispatch({ type: "finished" }), []);

  useEffect(() => {
    const update = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (!playing || state.running) return;
    const timer = setTimeout(() => step(1), DWELL);
    return () => clearTimeout(timer);
  }, [playing, state.running, state.to, step]);

  // Fetch the other slides early so the cloth never unrolls empty.
  useEffect(() => {
    for (const slide of slides) for (const picture of slide.lengths) new Image().src = picture.src;
  }, []);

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

  const slide = slides[state.to]!;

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
      <Cloth state={state} alt={t.hero.slides[slide.id].alt} onFinished={finished} />

      <div className="page relative mt-auto flex flex-col gap-8 pb-8 md:pb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="min-w-0">
          <h1 className="text-[clamp(2.9rem,14.5vw,5.5rem)] leading-[1] md:w-max md:text-[clamp(4rem,7.6vw,7.25rem)] md:whitespace-nowrap">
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

        <div className="flex shrink-0 flex-col items-end gap-9">
          <Swatch src={slide.swatch} alt={t.hero.slides[slide.id].swatch} id={slide.id} />
          <div className="flex w-full items-center justify-between gap-5 lg:w-auto">
            <ol className="-ml-1.5 flex">
              {slides.map(({ id }, i) => (
                <li key={id}>
                  <button
                    type="button"
                    aria-label={fill(t.hero.goTo, { n: i + 1, total: slides.length })}
                    aria-current={i === state.target ? "true" : undefined}
                    onClick={() => dispatch({ type: "goTo", index: i })}
                    className="group grid h-9 place-items-center px-1.5"
                  >
                    <span
                      className={`block h-1 rounded-full bg-beige transition-[width,opacity] duration-500 ${
                        i === state.target ? "w-9" : "w-5 opacity-45 group-hover:opacity-90"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ol>
            <div className="flex shrink-0 gap-2.5">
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
            <p className="sr-only" aria-live={wantsPlay ? "off" : "polite"}>
              {fill(t.hero.goTo, { n: state.target + 1, total: slides.length })}
            </p>
          </div>
        </div>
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

/** All lengths of a slide share one sheet and one cutting edge, so they always move together. */
function Cloth({ state, alt, onFinished }: { state: State; alt: string; onFinished: () => void }) {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const teeth = useRef(48);
  const unrolled = useMotionValue(1);
  const shape = state.direction === 1 ? pinkedDrop : pinkedRise;
  const clipPath = useTransform(unrolled, (v) => (v >= 1 ? "none" : shape(v, teeth.current)));
  // The selvedge runs a little ahead of the photos and shows as a blue strip,
  // so the beige headline stays readable while the edge passes behind it.
  const selvedge = useTransform(unrolled, (v) =>
    v <= 0 || v >= 1 ? "inset(100%)" : shape(Math.min(1, v + 0.014), teeth.current),
  );

  useLayoutEffect(() => {
    if (!state.running) {
      unrolled.set(1);
      return;
    }
    if (reduced) {
      unrolled.set(1);
      onFinished();
      return;
    }
    // An even number of teeth puts a notch exactly on the centre seam.
    teeth.current = Math.max(6, Math.round((box.current?.offsetWidth ?? 1440) / TOOTH_WIDTH / 6) * 6);
    unrolled.set(0);
    const run = animate(unrolled, 1, { duration: UNROLL, ease: [0.45, 0, 0.35, 1], onComplete: onFinished });
    return () => run.stop();
  }, [state.running, state.from, state.to, reduced, unrolled, onFinished]);

  return (
    <div ref={box} data-cloth className="absolute inset-0">
      <Sheet slide={slides[state.from]!} alt="" />
      <motion.div aria-hidden="true" className="absolute inset-0 bg-cloth" style={{ clipPath: selvedge }} />
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <Sheet slide={slides[state.to]!} alt={alt} />
      </motion.div>
      {/* Seams sit centred on the edges between the lengths: 1/2, or 1/3 and 2/3 */}
      <div aria-hidden="true" data-seam className="hero-seam left-1/2 hidden md:block 3xl:left-1/3" />
      <div aria-hidden="true" data-seam className="hero-seam left-2/3 hidden 3xl:block" />
    </div>
  );
}

function Sheet({ slide, alt }: { slide: Slide; alt: string }) {
  return (
    <div className="absolute inset-0 grid md:grid-cols-2 3xl:grid-cols-3">
      {slide.lengths.map((picture, lane) => (
        <div key={lane} data-lane className={`relative overflow-hidden ${laneClass[lane]}`}>
          <img
            src={picture.src}
            alt={lane === 0 ? alt : ""}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: picture.position, scale: picture.zoom ?? 1, transformOrigin: "50% 100%" }}
          />
          <Glaze />
        </div>
      ))}
    </div>
  );
}

const swatchShape = pinkedSwatch(17, 20);

/** Stays pinned; only its cloth changes, at the moment the cutting edge passes behind it. */
function Swatch({ src, alt, id }: { src: string; alt: string; id: string }) {
  return (
    <div className="relative hidden h-[11rem] w-[9.25rem] shrink-0 lg:block xl:h-[15.5rem] xl:w-[13rem]">
      <AnimatePresence initial={false}>
        <motion.div
          key={id}
          className="absolute inset-0 drop-shadow-[0_14px_18px_rgb(15_22_32/0.45)]"
          style={{ rotate: 3 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.5, delay: UNROLL * 0.48 } }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: UNROLL * 0.48 + 0.4 } }}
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
