import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { ErrorKey, Field, OrderForm } from "./useOrderForm";

export const errorId = (field: Field) => `contact-${field}-error`;

/** Attributes every control needs, whatever it looks like. */
export function controlProps(form: OrderForm, field: Field) {
  const invalid = Boolean(form.errors[field]);
  return {
    "data-field": field,
    "aria-invalid": invalid,
    "aria-describedby": invalid ? errorId(field) : undefined,
  };
}

export function FieldError({ field, error, className = "" }: { field: Field; error?: ErrorKey; className?: string }) {
  const { t } = useLanguage();
  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.p
          key={field}
          id={errorId(field)}
          className={`overflow-hidden font-sans text-base leading-snug font-semibold text-alarm ${className}`}
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          transition={{ duration: 0.2 }}
        >
          <span className="block pt-1.5">{t.contact.form.errors[error]}</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function QuantityStepper({ form, id, className = "" }: { form: OrderForm; id: string; className?: string }) {
  const { t } = useLanguage();
  const amount = Number.parseInt(form.values.quantity, 10) || 0;
  const change = (by: number) => form.set("quantity", String(Math.max(1, amount + by)));
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button type="button" className="step-button" aria-label={t.contact.form.less} disabled={amount <= 1} onClick={() => change(-1)}>
        <svg viewBox="0 0 16 16" width="16" aria-hidden="true">
          <path d="M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        maxLength={6}
        value={form.values.quantity}
        onChange={(event) => form.set("quantity", event.target.value.replace(/\D/g, ""))}
        className="h-11 w-[4.5rem] bg-transparent text-center text-2xl font-semibold tabular-nums outline-none"
        {...controlProps(form, "quantity")}
      />
      <button type="button" className="step-button" aria-label={t.contact.form.more} onClick={() => change(1)}>
        <svg viewBox="0 0 16 16" width="16" aria-hidden="true">
          <path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

/** Honest result text; takes focus so screen readers announce it. */
export function Result({ children, className = "" }: { children?: ReactNode; className?: string }) {
  const { t } = useLanguage();
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    const scene = box.current?.closest("[data-scene]") ?? box.current;
    scene?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  }, [reduced]);
  return (
    <div ref={box} role="status" tabIndex={-1} className={`outline-none ${className}`}>
      <h2 className="text-3xl md:text-4xl">{t.contact.success.title}</h2>
      <p className="mt-4 max-w-[46ch] text-lg">{t.contact.success.text}</p>
      {children}
    </div>
  );
}
