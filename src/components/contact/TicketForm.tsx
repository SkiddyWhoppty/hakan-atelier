import { motion } from "motion/react";
import type { FormEvent, ReactNode } from "react";
import logo from "../../assets/img/logo-white.png";
import { useLanguage } from "../../i18n/LanguageContext";
import { Button } from "../Button";
import { controlProps, errorId, FieldError, QuantityStepper, Result } from "./shared";
import { typedKeys, useOrderForm, type Field, type OrderForm, type Piece } from "./useOrderForm";

const fields = ["name", "email", "piece", "quantity", "material", "task", "message"] as const;

/** Design 1: the ticket that is pinned to a garment, with a sewn-in label and a stub to tear off. */
export function TicketForm() {
  const { t, language } = useLanguage();
  const form = useOrderForm();
  const { values, set } = form;
  const text = t.contact.form;
  const today = new Intl.DateTimeFormat(language === "de" ? "de-DE" : "en-GB", { dateStyle: "long" }).format(new Date());

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (form.validate(fields)) form.finish();
  };

  return (
    <form ref={form.root} noValidate onSubmit={onSubmit} className="relative pt-10 text-night [--focus:var(--color-cloth)]">
      {/* String through the eyelet */}
      <svg aria-hidden="true" viewBox="0 0 120 90" className="absolute -top-6 left-1/2 z-10 w-28 -translate-x-1/2" fill="none">
        <path d="M60 78C30 60 22 26 44 4M60 78C84 58 92 30 78 0" stroke="var(--color-sky)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      <div className="ticket-top bg-beige">
        <div aria-hidden="true" className="mx-auto h-5 w-5 rounded-full bg-night ring-[5px] ring-cloth" />
        <div className="mt-5 flex flex-wrap items-end justify-between gap-5 px-5 pb-6 sm:px-8">
          <div>
            <h2 className="text-4xl md:text-[2.75rem]">{t.contact.ticket.title}</h2>
            <p className="mt-2">
              {t.contact.ticket.date}: {today}
            </p>
          </div>
          <Label name={values.name} />
        </div>

        {form.done ? (
          <div className="relative border-t-[1.5px] border-night/30 px-5 pt-10 pb-12 sm:px-8">
            <motion.p
              className="mb-9 inline-block -rotate-3 rounded-md border-[3px] border-cloth px-4 py-2 font-display text-2xl font-semibold text-[#41639a]"
              initial={{ scale: 1.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.32, ease: [0.5, 0, 0.9, 0.6] }}
            >
              {t.contact.ticket.stamp}
            </motion.p>
            <Result>
              <Button variant="night" className="mt-8" onClick={form.restart}>
                {t.contact.success.again}
              </Button>
            </Result>
          </div>
        ) : (
          <div className="grid border-t-[1.5px] border-night/30 sm:grid-cols-2">
            <Cell form={form} field="name" label={text.name} className="sm:border-r-[1.5px]">
              <input
                id="contact-name"
                autoComplete="name"
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
                className="ticket-input"
                {...controlProps(form, "name")}
              />
            </Cell>
            <Cell form={form} field="email" label={text.email}>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                className="ticket-input"
                {...controlProps(form, "email")}
              />
            </Cell>
            <Cell form={form} field="piece" label={text.piece} className="sm:border-r-[1.5px]">
              <select
                id="contact-piece"
                value={values.piece}
                onChange={(e) => set("piece", e.target.value as Piece)}
                className="ticket-input select-arrow"
                {...controlProps(form, "piece")}
              >
                <option value="" disabled>
                  {text.choose}
                </option>
                {typedKeys(text.pieces).map((id) => (
                  <option key={id} value={id}>
                    {text.pieces[id].label}
                  </option>
                ))}
              </select>
            </Cell>
            <Cell form={form} field="quantity" label={text.quantity}>
              <QuantityStepper form={form} id="contact-quantity" className="mt-1 -ml-1" />
            </Cell>
            <Ticks form={form} field="material" label={text.material} options={text.materials} className="sm:border-r-[1.5px]" />
            <Ticks form={form} field="task" label={text.task} options={text.tasks} />
            <Cell form={form} field="message" label={text.message} className="sm:col-span-2">
              <textarea
                id="contact-message"
                rows={4}
                value={values.message}
                onChange={(e) => set("message", e.target.value)}
                className="ticket-input ticket-lines"
                {...controlProps(form, "message")}
              />
            </Cell>
          </div>
        )}
      </div>

      {/* The stub is torn off along the perforation */}
      <motion.div
        className="ticket-stub bg-beige"
        initial={false}
        animate={form.done ? { y: 150, x: 24, rotate: 9, opacity: 0, visibility: "hidden" } : { y: 0, x: 0, rotate: 0, opacity: 1, visibility: "visible" }}
        transition={form.done ? { duration: 0.75, ease: [0.5, 0, 0.8, 0.5], visibility: { delay: 0.75 } } : { duration: 0 }}
        style={{ transformOrigin: "0% 0%" }}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 px-5 py-7 sm:px-8">
          <Button type="submit" variant="night" disabled={form.done} className="px-10 text-lg">
            {text.submit}
          </Button>
          <p className="flex-1 basis-56">{t.contact.demoNote}</p>
        </div>
      </motion.div>
    </form>
  );
}

/** The woven label picks up the name while it is typed. */
function Label({ name }: { name: string }) {
  const { t } = useLanguage();
  return (
    <div aria-hidden="true" className="relative w-52 rotate-1 bg-night px-5 py-3 text-beige shadow-[0_2px_5px_rgb(31_41_55/0.35)]">
      <svg className="absolute inset-0 h-full w-full overflow-visible" stroke="var(--color-cloth)" strokeWidth="2.5" strokeLinecap="round">
        <path d="M-4 4 8 14M-4 14 8 4" />
        <svg x="100%" className="overflow-visible">
          <path d="M4 4-8 14M4 14-8 4" />
        </svg>
        <svg y="100%" className="overflow-visible">
          <path d="M-4-4 8-14M-4-14 8-4" />
        </svg>
        <svg x="100%" y="100%" className="overflow-visible">
          <path d="M4-4-8-14M4-14-8-4" />
        </svg>
      </svg>
      <img src={logo} alt="" className="mx-auto h-12 w-auto" />
      <p className="mt-1.5 truncate border-t border-dashed border-beige/40 pt-1.5 text-center text-[0.9375rem]">
        {t.contact.ticket.labelFor}: {name.trim() || "…"}
      </p>
    </div>
  );
}

function RunningStitch() {
  return (
    <svg aria-hidden="true" className="cell-stitch">
      <rect width="100%" height="100%" rx="3" />
    </svg>
  );
}

const cellClass = "ticket-cell relative border-b-[1.5px] border-night/30 px-5 pt-3.5 pb-4 sm:px-8";

function Cell({
  form,
  field,
  label,
  className = "",
  children,
}: {
  form: OrderForm;
  field: Field;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${cellClass} ${className}`}>
      <RunningStitch />
      <label htmlFor={`contact-${field}`} className="relative block font-semibold">
        {label}
      </label>
      <div className="relative">{children}</div>
      <FieldError field={field} error={form.errors[field]} className="relative" />
    </div>
  );
}

/** Boxes ticked with a cross-stitch. */
function Ticks<F extends "material" | "task">({
  form,
  field,
  label,
  options,
  className = "",
}: {
  form: OrderForm;
  field: F;
  label: string;
  options: Record<string, { label: string }>;
  className?: string;
}) {
  return (
    <fieldset className={`${cellClass} min-w-0 ${className}`} aria-describedby={form.errors[field] ? errorId(field) : undefined}>
      <RunningStitch />
      <legend className="float-left mb-1.5 w-full font-semibold">{label}</legend>
      <div className="relative clear-both grid">
        {Object.entries(options).map(([id, option], i) => (
          <label key={id} className="tick flex min-h-11 cursor-pointer items-center gap-3 text-xl">
            <input
              type="radio"
              name={`contact-${field}`}
              value={id}
              checked={form.values[field] === id}
              onChange={() => form.set(field, id as OrderForm["values"][F])}
              className="peer sr-only"
              {...(i === 0 ? controlProps(form, field) : {})}
            />
            <svg aria-hidden="true" viewBox="0 0 28 28" className="tick-box w-7 shrink-0" fill="none" strokeLinecap="round">
              <rect x="1.5" y="1.5" width="25" height="25" rx="3" stroke="var(--color-night)" strokeWidth="1.75" fill="#fffdf6" />
              <path pathLength="1" d="M7 7 21 21" stroke="var(--color-cloth)" strokeWidth="4" />
              <path pathLength="1" d="M21 7 7 21" stroke="var(--color-cloth)" strokeWidth="4" />
            </svg>
            {option.label}
          </label>
        ))}
      </div>
      <FieldError field={field} error={form.errors[field]} className="relative" />
    </fieldset>
  );
}
