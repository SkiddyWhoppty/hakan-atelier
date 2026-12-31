import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.2, 0.75, 0.2, 1] as const;

/** Small upward settle. Never hides content, so nothing depends on the scroll trigger. */
export function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { y: 36 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Dashed line that is sewn from left to right when it enters the screen. */
export function Seam({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`seam ${className}`}
      initial={reduced ? false : { clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true }}
      transition={{ duration: 1.3, ease }}
    />
  );
}

/** Photo that settles from a slight zoom inside its frame. */
export function Photo({
  src,
  alt,
  className = "",
  position = "50% 50%",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
  eager?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className="h-full w-full object-cover"
        style={{ objectPosition: position }}
        initial={reduced ? false : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.6, ease }}
      />
    </div>
  );
}
