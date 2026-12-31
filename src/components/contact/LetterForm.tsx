import { motion, useReducedMotion } from "motion/react";
import type { FormEvent, ReactNode } from "react";
import spools from "../../assets/img/garnrollen.jpg";
import { useLanguage } from "../../i18n/LanguageContext";
import { pinkedSwatch } from "../../lib/pinking";
import { Button } from "../Button";
import { controlProps, FieldError, Result } from "./shared";
import { typedKeys, useOrderForm, type Field, type OrderForm } from "./useOrderForm";

const fields = ["name", "piece", "material", "task", "quantity", "message", "email"] as const;
const stampShape = pinkedSwatch(9, 11, 4);

/** Design 3: a letter with gaps. The sentence reads naturally whatever is chosen. */
export function LetterForm() {
  const { t } = useLanguage();
  const form = useOrderForm();
  const { values, set, errors } = form;
  const text = t.contact.form;
  const letter = t.contact.letter;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (form.validate(fields)) form.finish();
  };

  if (form.done) return <Envelope onAgain={form.restart} />;

  return (
    <form ref={form.root} noValidate onSubmit={onSubmit} className="letter relative text-night [--focus:var(--color-cloth)]">
      <div className="flex items-start justify-between gap-6">
        <address className="text-lg not-italic">
          {letter.to}
          <strong className="block font-semibold">HAKAN Atelier</strong>
          {t.address.lines.slice(0, 2).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        <div className="rotate-2 drop-shadow-[0_2px_3px_rgb(31_41_55/0.35)]">
          <div className="bg-[#fffdf6] p-2" style={{ clipPath: stampShape }}>
            <img src={spools} alt={letter.stampAlt} className="h-28 w-[5.5rem] object-cover" />
          </div>
        </div>
      </div>

      <div className="mt-9 font-display text-[1.5rem] leading-[2.15] font-semibold sm:text-[1.75rem]">
        <p>{letter.greeting}</p>
        <p>
          {letter.nameBefore}{" "}
          <Gap form={form} field="name" label={text.name} shown={values.name || letter.namePlaceholder} after=".">
            <input
              autoComplete="name"
              placeholder={letter.namePlaceholder}
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
              aria-label={text.name}
              {...controlProps(form, "name")}
            />
          </Gap>{" "}
          {letter.pieceBefore} <GapSelect form={form} field="piece" label={text.piece} options={text.pieces} />{" "}
          {letter.materialBefore} <GapSelect form={form} field="material" label={text.material} options={text.materials} />{" "}
          {letter.taskBefore} <GapSelect form={form} field="task" label={text.task} options={text.tasks} after="." />{" "}
          {letter.quantityBefore}{" "}
          <Gap form={form} field="quantity" label={text.quantity} shown={values.quantity || "0"} after={letter.quantityAfter === "." ? "." : ""}>
            <input
              inputMode="numeric"
              autoComplete="off"
              maxLength={6}
              value={values.quantity}
              onChange={(e) => set("quantity", e.target.value.replace(/\D/g, ""))}
              aria-label={text.quantity}
              className="text-center"
              {...controlProps(form, "quantity")}
            />
          </Gap>{" "}
          {letter.quantityAfter !== "." && letter.quantityAfter}
        </p>
        <FieldErrors form={form} fields={["name", "piece", "material", "task", "quantity"]} />

        <label htmlFor="contact-message" className="mt-3 block">
          {letter.messageBefore}
        </label>
        <textarea
          id="contact-message"
          rows={3}
          placeholder={letter.messagePlaceholder}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          className="letter-lines"
          {...controlProps(form, "message")}
        />
        <FieldError field="message" error={errors.message} />

        <p className="mt-3">
          {letter.emailBefore}{" "}
          <Gap form={form} field="email" label={text.email} shown={values.email || letter.emailPlaceholder} after=".">
            <input
              type="email"
              autoComplete="email"
              placeholder={letter.emailPlaceholder}
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
              aria-label={text.email}
              {...controlProps(form, "email")}
            />
          </Gap>
        </p>
        <FieldError field="email" error={errors.email} />

        <p className="mt-6 leading-snug">{letter.closing}</p>
        <p aria-hidden="true" className="min-h-[1.4em] truncate leading-snug text-[#41639a]">
          {values.name}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button type="submit" variant="night" className="px-10 text-lg">
          {text.submit}
        </Button>
        <p className="flex-1 basis-56">{t.contact.demoNote}</p>
      </div>
    </form>
  );
}

/** Errors of the running sentence are collected below it, so the lines do not jump apart. */
function FieldErrors({ form, fields: list }: { form: OrderForm; fields: Field[] }) {
  return list.map((field) => <FieldError key={field} field={field} error={form.errors[field]} />);
}

/** A gap in the sentence that is always as wide as its content. `after` keeps the full stop on the same line. */
function Gap({
  form,
  field,
  shown,
  after = "",
  children,
}: {
  form: OrderForm;
  field: Field;
  label: string;
  shown: string;
  after?: string;
  children: ReactNode;
}) {
  return (
    <span className="inline-flex max-w-full items-baseline">
      <span className="gap" data-filled={form.values[field] ? "" : undefined} data-invalid={form.errors[field] ? "" : undefined}>
        <span aria-hidden="true" className="gap-size">
          {shown}
        </span>
        {children}
      </span>
      {after}
    </span>
  );
}

function GapSelect<F extends "piece" | "material" | "task">({
  form,
  field,
  label,
  options,
  after,
}: {
  form: OrderForm;
  field: F;
  label: string;
  options: Record<string, { phrase: string }>;
  after?: string;
}) {
  const { t } = useLanguage();
  const value = form.values[field];
  const shown = value ? options[value]!.phrase : t.contact.form.choose;
  return (
    <Gap form={form} field={field} label={label} shown={`${shown}\u2003`} after={after}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => form.set(field, e.target.value as OrderForm["values"][F])}
        className="select-arrow"
        {...controlProps(form, field)}
      >
        <option value="" disabled>
          {t.contact.form.choose}
        </option>
        {typedKeys(options).map((id) => (
          <option key={id} value={id}>
            {options[id]!.phrase}
          </option>
        ))}
      </select>
    </Gap>
  );
}

/** The letter slides into an envelope, which is then sewn shut. */
function Envelope({ onAgain }: { onAgain: () => void }) {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const at = (delay: number, duration: number) => (reduced ? { duration: 0 } : { delay, duration, ease: [0.4, 0, 0.2, 1] as const });
  return (
    <div data-scene className="text-beige">
      <svg aria-hidden="true" viewBox="0 0 600 470" className="w-full" fill="none">
        <defs>
          <clipPath id="envelope-mouth">
            <path d="M0-300H600V130L300 330 0 130Z M20 130H580V440H20Z" />
          </clipPath>
        </defs>
        <rect x="20" y="130" width="560" height="320" rx="6" fill="#4d709f" />
        <motion.path
          d="M20 134 300 -40 580 134Z"
          fill="#5a80b3"
          style={{ originY: 1 }}
          initial={reduced ? false : { scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={at(1, 0.3)}
        />
        <g clipPath="url(#envelope-mouth)">
          <motion.g initial={reduced ? false : { y: -110 }} animate={{ y: 60 }} transition={at(0.15, 0.9)}>
            <rect x="60" y="110" width="480" height="300" fill="var(--color-beige)" />
            <path d="M95 160H330M95 195H480M95 230H450M95 265H470" stroke="var(--color-night)" strokeOpacity="0.45" strokeWidth="5" strokeDasharray="12 8" />
          </motion.g>
        </g>
        <path d="M20 136 300 330 580 136V444a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6Z" fill="var(--color-cloth)" />
        <path d="M22 448 250 296M578 448 350 296" stroke="var(--color-night)" strokeOpacity="0.25" strokeWidth="2" />
        <motion.path
          d="M20 132H580L318 322Q300 334 282 322Z"
          fill="var(--color-sky)"
          style={{ originY: 0 }}
          initial={reduced ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={at(1.3, 0.4)}
        />
        <motion.g initial={reduced ? false : { clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={at(1.75, 0.9)}>
          <path d="M46 138 290 314Q300 320 310 314L554 138" stroke="var(--color-night)" strokeWidth="3.5" strokeDasharray="13 9" strokeLinecap="round" />
        </motion.g>
      </svg>
      <Result className="mt-9">
        <Button className="mt-8" onClick={onAgain}>
          {t.contact.success.again}
        </Button>
      </Result>
    </div>
  );
}
