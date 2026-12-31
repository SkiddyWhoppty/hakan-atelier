import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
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

/** Pictures hang from a rail and swing a little when it moves. */
export function Gallery() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [dragging, setDragging] = useState(false);
  const { scrollX } = useScroll({ container: rail });
  const velocity = useVelocity(scrollX);
  const swing = useSpring(useTransform(velocity, [-2500, 0, 2500], [-5, 0, 5]), { stiffness: 90, damping: 7, mass: 0.6 });

  const read = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPosition(max > 0 ? Math.round((el.scrollLeft / max) * 100) : 0);
  }, []);
  useEffect(() => {
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, [read]);

  const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
  const page = (direction: 1 | -1) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: direction * Math.max(280, el.clientWidth * 0.6), behavior });
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    page(event.key === "ArrowRight" ? 1 : -1);
  };

  // Touch scrolls natively; this adds dragging for the mouse.
  const drag = useRef({ x: 0, left: 0, speed: 0, time: 0 });
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, speed: 0, time: event.timeStamp };
    setDragging(true);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const el = event.currentTarget;
    const before = el.scrollLeft;
    el.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
    const elapsed = Math.max(1, event.timeStamp - drag.current.time);
    drag.current.speed = 0.6 * drag.current.speed + 0.4 * ((el.scrollLeft - before) / elapsed);
    drag.current.time = event.timeStamp;
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    event.currentTarget.scrollBy({ left: drag.current.speed * 260, behavior });
  };

  return (
    <div role="region" aria-roledescription={t.gallery.roledescription} aria-label={t.gallery.region}>
      <div className="page flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[clamp(2.25rem,5vw,4.25rem)]">{t.gallery.title}</h2>
        <div className="flex gap-2.5">
          <button type="button" className="knob" onClick={() => page(-1)} disabled={position <= 0} aria-label={t.gallery.prev}>
            <ArrowLeft />
          </button>
          <button type="button" className="knob" onClick={() => page(1)} disabled={position >= 100} aria-label={t.gallery.next}>
            <ArrowRight />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        tabIndex={0}
        role="group"
        aria-label={t.gallery.hint}
        onScroll={read}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`rail relative mt-10 overflow-x-auto overflow-y-hidden select-none focus-visible:outline-offset-[-3px] ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        <ul className="relative flex w-max items-start gap-8 px-[clamp(1.25rem,5vw,5rem)] pb-8 before:absolute before:inset-x-0 before:top-0 before:h-[5px] before:bg-sky md:gap-12">
          {items.map((item) => (
            <Hanger key={item.id} item={item} swing={swing} />
          ))}
        </ul>
      </div>

      <div className="page mt-4">
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label={t.gallery.position}
          onChange={(event) => {
            const el = rail.current;
            if (el) el.scrollLeft = (Number(event.target.value) / 100) * (el.scrollWidth - el.clientWidth);
          }}
          className="tape tape-range w-full"
        />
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
