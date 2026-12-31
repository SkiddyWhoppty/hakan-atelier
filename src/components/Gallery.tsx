import { motion, useMotionValueEvent, useReducedMotion, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import pouch from "../assets/img/blaue-tasche.jpg";
import leather from "../assets/img/ledertasche.jpg";
import beige from "../assets/img/naehen-beiger-stoff.jpg";
import brown from "../assets/img/naehen-brauner-stoff.jpg";
import dark from "../assets/img/naehen-dunkler-stoff.jpg";
import backpack from "../assets/img/rucksack.jpg";
import duffel from "../assets/img/sporttasche.jpg";
import pins from "../assets/img/stecknadeln.jpg";
import bolts from "../assets/img/stoffballen.jpg";
import type { Dictionary } from "../i18n/de";
import { useLanguage } from "../i18n/LanguageContext";
import { useMomentum } from "../lib/useMomentum";
import { ArrowLeft, ArrowRight } from "./Icons";

type Item = { id: keyof Dictionary["gallery"]["items"]; src: string; width: number; height: number; drop: number };

/** Display sizes stay at or below the size of the files; drop is the thread length. */
const items: Item[] = [
  { id: "backpack", src: backpack, width: 340, height: 340, drop: 56 },
  { id: "bolts", src: bolts, width: 223, height: 341, drop: 34 },
  { id: "beige", src: beige, width: 540, height: 405, drop: 44 },
  { id: "pouch", src: pouch, width: 229, height: 229, drop: 92 },
  { id: "dark", src: dark, width: 540, height: 405, drop: 30 },
  { id: "leather", src: leather, width: 340, height: 340, drop: 62 },
  { id: "pins", src: pins, width: 290, height: 420, drop: 30 },
  { id: "duffel", src: duffel, width: 340, height: 340, drop: 70 },
  { id: "brown", src: brown, width: 540, height: 405, drop: 40 },
];

const THUMB = 48; // px

/** Pictures hang from a rail and swing when it moves. Rail and button share one momentum. */
export function Gallery() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const roll = useMomentum(rail);
  const { position, overshoot } = roll;
  const [percent, setPercent] = useState(0);
  const [holding, setHolding] = useState<"rail" | "button" | null>(null);
  const swing = useSpring(useTransform(useVelocity(position), [-2500, 0, 2500], [-5, 0, 5]), {
    stiffness: 90,
    damping: 7,
    mass: 0.6,
  });
  const pulled = useTransform(overshoot, (v) => -v);

  // How far the button travels on the tape, and how far it has to turn for that.
  const travel = () => (track.current?.clientWidth ?? THUMB) - THUMB;
  const buttonX = useTransform(position, (v) => {
    const max = roll.limit();
    return max > 0 ? (v / max) * travel() : 0;
  });
  const buttonTurn = useTransform(buttonX, (x) => (x / (THUMB / 2)) * (180 / Math.PI));

  useMotionValueEvent(position, "change", (v) => {
    const max = roll.limit();
    setPercent(max > 0 ? Math.round(Math.min(1, Math.max(0, v / max)) * 100) : 0);
  });
  useEffect(() => {
    const onResize = () => {
      roll.stop();
      roll.place(Math.min(roll.limit(), rail.current?.scrollLeft ?? 0));
      buttonX.set((position.get() / Math.max(1, roll.limit())) * travel());
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [buttonX, position, roll]);

  const page = (direction: 1 | -1) =>
    roll.glideTo(position.get() + direction * Math.max(280, (rail.current?.clientWidth ?? 0) * 0.6));
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    page(event.key === "ArrowRight" ? 1 : -1);
  };

  const start = useRef({ x: 0, at: 0, ratio: 1 });
  const hold = (what: "rail" | "button", event: PointerEvent<HTMLDivElement>) => {
    const at = roll.grab(); // grabbing always stops the roll
    if (event.pointerType === "mouse" && event.button !== 0) return;
    // Touch scrolls the rail natively, with the momentum of the device.
    if (what === "rail" && event.pointerType !== "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const ratio = what === "rail" ? -1 : roll.limit() / Math.max(1, travel());
    start.current = { x: event.clientX, at, ratio };
    if (what === "button") {
      const box = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - box.left - THUMB / 2;
      // Pressing next to the button brings it to the pointer first.
      if (Math.abs(x - buttonX.get()) > THUMB / 2) {
        start.current.at = Math.min(travel(), Math.max(0, x)) * ratio;
        roll.place(start.current.at);
      }
    }
    setHolding(what);
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!holding) return;
    const { x, at, ratio } = start.current;
    roll.drag(at + (event.clientX - x) * ratio, event.timeStamp);
  };
  const letGo = (event: PointerEvent<HTMLDivElement>) => {
    if (!holding) return;
    setHolding(null);
    roll.release(event.timeStamp);
  };

  return (
    <div role="region" aria-roledescription={t.gallery.roledescription} aria-label={t.gallery.region}>
      <div className="page flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[clamp(2.25rem,5vw,4.25rem)]">{t.gallery.title}</h2>
        <div className="flex gap-2.5">
          <button type="button" className="knob" onClick={() => page(-1)} disabled={percent <= 0} aria-label={t.gallery.prev}>
            <ArrowLeft />
          </button>
          <button type="button" className="knob" onClick={() => page(1)} disabled={percent >= 100} aria-label={t.gallery.next}>
            <ArrowRight />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        tabIndex={0}
        role="group"
        aria-label={t.gallery.hint}
        onScroll={roll.sync}
        onWheel={roll.stop}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => hold("rail", event)}
        onPointerMove={move}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        className={`rail relative mt-10 overflow-x-auto overflow-y-hidden select-none before:sticky before:left-0 before:block before:h-[5px] before:bg-sky focus-visible:outline-offset-[-3px] ${holding === "rail" ? "cursor-grabbing" : "cursor-grab"}`}
      >
        {/* The wrapper keeps the scroll range constant while the row is pulled past an end */}
        <div className="w-max overflow-x-clip">
          <motion.ul style={{ x: pulled }} className="flex w-max items-start gap-8 px-[clamp(1.25rem,5vw,5rem)] pb-8 md:gap-12">
            {items.map((item) => (
              <Hanger key={item.id} item={item} swing={swing} />
            ))}
          </motion.ul>
        </div>
      </div>

      <div className="page mt-6">
        <div
          ref={track}
          data-track
          onPointerDown={(event) => hold("button", event)}
          onPointerMove={move}
          onPointerUp={letGo}
          onPointerCancel={letGo}
          className={`relative flex h-12 touch-pan-y items-center select-none ${holding === "button" ? "cursor-grabbing" : "cursor-grab"}`}
        >
          <div aria-hidden="true" className="tape h-8 w-full rounded-[2px]" />
          {/* The range carries keyboard and screen reader use; the coat button is its visible handle. */}
          <input
            type="range"
            min={0}
            max={100}
            step={2}
            value={percent}
            aria-label={t.gallery.position}
            onChange={(event) => {
              roll.stop();
              roll.place((Number(event.target.value) / 100) * roll.limit());
            }}
            className="tape-range peer pointer-events-none absolute inset-0 w-full opacity-0"
          />
          <motion.div
            aria-hidden="true"
            data-button
            style={{ x: buttonX, rotate: buttonTurn, scale: holding === "button" ? 0.94 : 1, width: THUMB, height: THUMB }}
            className="pointer-events-none absolute left-0 rounded-full peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-sky"
          >
            <svg viewBox="0 0 48 48" className="h-full w-full">
              <circle cx="24" cy="24" r="22.5" fill="var(--color-sky)" stroke="var(--color-night)" strokeWidth="3" />
              <circle cx="24" cy="24" r="15.5" fill="none" stroke="var(--color-night)" strokeWidth="1.4" opacity="0.4" />
              <path d="M19 19 29 29" stroke="var(--color-cloth)" strokeWidth="3" />
              {[19, 29].flatMap((x) => [19, 29].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.7" fill="var(--color-night)" />))}
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Hanger({ item, swing }: { item: Item; swing: MotionValue<number> }) {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const text = t.gallery.items[item.id];
  return (
    <motion.li style={{ rotate: reduced ? 0 : swing, transformOrigin: "50% 0%", width: `min(${item.width}px, 78vw)` }} className="shrink-0">
      <svg aria-hidden="true" width="100%" height={item.drop} viewBox="0 0 100 100" preserveAspectRatio="none" className="block text-sky">
        <path d="M50 0 14 100M50 0 86 100" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" fill="none" />
      </svg>
      <figure>
        <img
          src={item.src}
          alt={text.alt}
          width={item.width}
          height={item.height}
          draggable={false}
          loading="lazy"
          className="h-auto w-full object-cover"
          style={{ aspectRatio: `${item.width} / ${item.height}` }}
        />
        <figcaption className="mt-3">{text.caption}</figcaption>
      </figure>
    </motion.li>
  );
}
