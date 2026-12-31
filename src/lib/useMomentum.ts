import { animate, useMotionValue, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, type RefObject } from "react";

const GLIDE = 0.6; // seconds until the speed has dropped to about a third
const TOP_SPEED = 5200; // px/s
const SPRING = 130; // pull back at the ends
const DAMPING = 17;
const RUBBER = 0.3; // how far the content follows when pulled past an end

/**
 * Drives a scroll container like something with weight: it keeps rolling after
 * release, slows down and bounces softly at both ends.
 * `position` is the virtual offset and may briefly leave the scroll range;
 * `overshoot` is the part the browser cannot scroll.
 */
export function useMomentum(scroller: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();
  const position = useMotionValue(0);
  const overshoot = useMotionValue(0);
  const stopRunning = useRef<(() => void) | null>(null);
  const samples = useRef<{ time: number; at: number }[]>([]);

  const limit = useCallback(() => {
    const el = scroller.current;
    return el ? Math.max(0, el.scrollWidth - el.clientWidth) : 0;
  }, [scroller]);

  const place = useCallback(
    (next: number) => {
      const el = scroller.current;
      if (!el) return;
      const inside = Math.min(limit(), Math.max(0, next));
      el.scrollLeft = inside;
      overshoot.set(next - inside);
      position.set(next);
    },
    [limit, overshoot, position, scroller],
  );

  const stop = useCallback(() => {
    stopRunning.current?.();
    stopRunning.current = null;
  }, []);

  const roll = useCallback(
    (startSpeed: number) => {
      stop();
      let speed = reduced ? 0 : Math.max(-TOP_SPEED, Math.min(TOP_SPEED, startSpeed));
      let at = position.get();
      let last = performance.now();
      let frame = 0;
      let end: number | null = null; // the end that has caught the row, once it was reached
      const tick = (now: number) => {
        // Small fixed steps keep the spring stable when frames are dropped.
        let left = Math.min(0.064, Math.max(0, (now - last) / 1000));
        last = now;
        const max = limit();
        while (left > 0) {
          const dt = Math.min(0.004, left);
          left -= dt;
          if (at < 0) end = 0;
          else if (at > max) end = max;
          if (end !== null) speed += (-SPRING * (at - end) - DAMPING * speed) * dt;
          else speed *= Math.exp(-dt / GLIDE);
          at += speed * dt;
        }
        if (Math.abs(speed) < 6 && (end === null || Math.abs(at - end) < 0.5)) {
          place(end ?? at);
          stopRunning.current = null;
          return;
        }
        place(at);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      stopRunning.current = () => cancelAnimationFrame(frame);
    },
    [limit, place, position, reduced, stop],
  );

  const grab = useCallback(() => {
    stop();
    samples.current = [];
    return position.get();
  }, [position, stop]);

  const drag = useCallback(
    (next: number, time: number) => {
      const max = limit();
      place(next < 0 ? next * RUBBER : next > max ? max + (next - max) * RUBBER : next);
      samples.current = [...samples.current.filter((s) => time - s.time < 90), { time, at: position.get() }];
    },
    [limit, place, position],
  );

  const release = useCallback(
    (time: number) => {
      const recent = samples.current.filter((s) => time - s.time < 90);
      const first = recent[0];
      const last = recent.at(-1);
      const elapsed = first && last ? (last.time - first.time) / 1000 : 0;
      roll(first && last && elapsed > 0.004 ? (last.at - first.at) / elapsed : 0);
    },
    [roll],
  );

  const glideTo = useCallback(
    (target: number) => {
      stop();
      const end = Math.min(limit(), Math.max(0, target));
      if (reduced) return place(end);
      const run = animate(position.get(), end, { duration: 0.8, ease: [0.3, 0, 0.15, 1], onUpdate: place });
      stopRunning.current = () => run.stop();
    },
    [limit, place, position, reduced, stop],
  );

  /** Call on native scroll events (touch, trackpad) to stay in step. */
  const sync = useCallback(() => {
    const el = scroller.current;
    if (el && Math.abs(el.scrollLeft + overshoot.get() - position.get()) > 1) {
      overshoot.set(0);
      position.set(el.scrollLeft);
    }
  }, [overshoot, position, scroller]);

  useEffect(() => stop, [stop]);

  return useMemo(
    () => ({ position, overshoot, limit, place, stop, grab, drag, release, glideTo, sync }),
    [position, overshoot, limit, place, stop, grab, drag, release, glideTo, sync],
  );
}
