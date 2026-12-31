import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { fill, useLanguage } from "../../i18n/LanguageContext";
import { Button } from "../Button";
import { controlProps, errorId, FieldError, QuantityStepper, Result } from "./shared";
import { typedKeys, useOrderForm, type Field, type Material, type OrderForm, type Piece } from "./useOrderForm";

const steps: readonly (readonly Field[])[] = [["piece"], ["material", "task"], ["quantity", "message"], ["name", "email"]];

/** Line drawings for the tiles, all on a 64 grid. */
const drawings: Record<Piece, string> = {
  jacket: "M24 10 12 16 6 46h9l3-16v24h28V30l3 16h9L52 16 40 10M24 10l8 12 8-12M32 22v32M22 40h5M37 40h5",
  trousers: "M18 8h28l4 48H37L32 24l-5 32H14ZM18 15h28M32 15v9",
  dress: "M24 8v8c0 5-4 7-2 14L12 56h40L42 30c2-7-2-9-2-14V8M24 16c5 5 11 5 16 0M22 30h20M26 38l-4 18M38 38l4 18",
  bag: "M10 26h44l-3 30H13ZM22 26v-6a10 10 0 0 1 20 0v6M10 35h44M29 32h6v7h-6Z",
  shoes: "M8 22c5 4 12 4 16 0l10 12c4 4 12 4 18 7 4 2 5 5 5 9H8ZM8 44h49M27 31l5-4M32 36l5-4",
  curtain: "M6 10h52M12 10v44c5 0 8-2 9-6 1-12-1-26-4-38M52 10v44c-5 0-8-2-9-6-1-12 1-26 4-38M25 10c0 9 1 18 2 26M39 10c0 9-1 18-2 26",
  awning: "M12 12h40l6 22H6ZM6 34c0 7 10 7 10 0 0 7 11 7 11 0 0 7 10 7 10 0 0 7 11 7 11 0 0 7 10 7 10 0M22 12l-6 22M32 12v22M42 12l6 22M10 41v15M54 41v15",
  wetsuit: "M26 6h12v6l10 5 4 21h-7l-4-13v13l3 20H34l-2-16-2 16H20l3-20V25l-4 13h-7l4-21 10-5ZM32 12v14M24 32h16",
  other: "M32 8a24 24 0 1 0 0 48 24 24 0 0 0 0-48ZM25 22a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM39 22a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM25 36a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM39 36a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
};

/** Design 2: a guided fitting in four short steps, with large things to tap. */
export function StepForm() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const form = useOrderForm();
  const { values, set } = form;
  const text = t.contact.form;
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const direction = useRef(1);
  const moved = useRef(false);
  const movedAt = useRef(0);

  const go = (next: number) => {
    moved.current = true;
    movedAt.current = Date.now();
    direction.current = next > step ? 1 : -1;
    setStep(next);
    setReached((r) => Math.max(r, next));
  };
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (Date.now() - movedAt.current < 400) return; // second half of a double click
    if (!form.validate(steps[step]!)) return;
    if (step < steps.length - 1) go(step + 1);
    else form.finish();
  };
  const restart = () => {
    moved.current = false;
    form.restart();
    setStep(0);
    setReached(0);
  };

  const summary = [
    values.piece && `${values.quantity || "1"} × ${text.pieces[values.piece].label}`,
    values.material && text.materials[values.material].label,
    values.task && text.tasks[values.task].label,
  ].filter(Boolean);

  return (
    <form ref={form.root} noValidate onSubmit={onSubmit} className="text-beige [--focus:var(--color-sky)]">
      <Progress step={form.done ? steps.length : step} reached={form.done ? -1 : reached} onSelect={go} />

      <div className="mt-8 overflow-hidden rounded-[4px] bg-sky text-night [--focus:var(--color-night)]">
        {form.done ? (
          <Result className="p-6 py-12 sm:p-10 sm:py-14">
            <p className="mt-6 border-y-2 border-dashed border-night/40 py-3 text-lg font-semibold">{summary.join(", ")}</p>
            <Button variant="night" className="mt-8" onClick={restart}>
              {t.contact.success.again}
            </Button>
          </Result>
        ) : (
          <>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                className="px-5 pt-8 sm:px-10 sm:pt-10"
                initial={reduced ? false : { x: direction.current * 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={reduced ? undefined : { x: direction.current * -60, opacity: 0 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              >
                <p>{fill(t.contact.steps.progress, { n: step + 1, total: steps.length })}</p>
                <StepHeading takeFocus={moved.current}>{t.contact.steps.titles[step]}</StepHeading>
                <div className="mt-7 min-h-[22rem]">
                  {step === 0 && (
                    <Choice form={form} field="piece" label={text.piece} hideLabel className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {typedKeys(text.pieces).map((id, i) => (
                        <Tile key={id} form={form} field="piece" id={id} first={i === 0} label={text.pieces[id].label}>
                          <svg aria-hidden="true" viewBox="0 0 64 64" className="tile-drawing h-16 w-16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path pathLength="1" d={drawings[id]} />
                          </svg>
                        </Tile>
                      ))}
                    </Choice>
                  )}
                  {step === 1 && (
                    <div className="grid gap-8">
                      <Choice form={form} field="material" label={text.material} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {typedKeys(text.materials).map((id, i) => (
                          <Tile key={id} form={form} field="material" id={id} first={i === 0} label={text.materials[id].label}>
                            <Swatch material={id} />
                          </Tile>
                        ))}
                      </Choice>
                      <Choice form={form} field="task" label={text.task} className="grid gap-3 sm:grid-cols-2">
                        {typedKeys(text.tasks).map((id, i) => (
                          <Tile key={id} form={form} field="task" id={id} first={i === 0} label={text.tasks[id].label} />
                        ))}
                      </Choice>
                    </div>
                  )}
                  {step === 2 && (
                    <div className="grid gap-7">
                      <div>
                        <label htmlFor="contact-quantity" className="text-lg font-semibold">
                          {text.quantity}
                        </label>
                        <QuantityStepper form={form} id="contact-quantity" className="mt-2" />
                        <FieldError field="quantity" error={form.errors.quantity} />
                      </div>
                      <div>
                        <label htmlFor="contact-message" className="text-lg font-semibold">
                          {text.message}
                        </label>
                        <textarea
                          id="contact-message"
                          rows={6}
                          value={values.message}
                          onChange={(e) => set("message", e.target.value)}
                          className="field mt-2 text-lg"
                          {...controlProps(form, "message")}
                        />
                        <FieldError field="message" error={form.errors.message} />
                      </div>
                    </div>
                  )}
                  {step === 3 && (
                    <div className="grid gap-6">
                      <p className="border-y-2 border-dashed border-night/40 py-3 text-lg">
                        <span className="font-semibold">{t.contact.steps.summary}:</span> {summary.join(", ")}
                      </p>
                      {(["name", "email"] as const).map((field) => (
                        <div key={field}>
                          <label htmlFor={`contact-${field}`} className="text-lg font-semibold">
                            {text[field]}
                          </label>
                          <input
                            id={`contact-${field}`}
                            type={field === "email" ? "email" : "text"}
                            autoComplete={field}
                            value={values[field]}
                            onChange={(e) => set(field, e.target.value)}
                            className="field mt-2 h-14 text-lg"
                            {...controlProps(form, field)}
                          />
                          <FieldError field={field} error={form.errors[field]} />
                        </div>
                      ))}
                      <p>{t.contact.demoNote}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center justify-between gap-4 px-5 pt-7 pb-8 sm:px-10 sm:pb-10">
              {step > 0 ? (
                <button type="button" onClick={() => go(step - 1)} className="stitch-link min-h-11 text-lg font-semibold">
                  {t.contact.steps.back}
                </button>
              ) : (
                <span />
              )}
              <Button type="submit" variant="night" className="px-10 text-lg">
                {step < steps.length - 1 ? t.contact.steps.next : text.submit}
              </Button>
            </div>
          </>
        )}
      </div>
    </form>
  );
}

/** Announces a new step by taking focus once it is mounted, and brings it into view on phones. */
function StepHeading({ takeFocus, children }: { takeFocus: boolean; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const active = useRef(takeFocus);
  useEffect(() => {
    if (!active.current || !heading.current) return;
    heading.current.focus({ preventScroll: true });
    const { top } = heading.current.getBoundingClientRect();
    if (top < 130) window.scrollBy({ top: top - 170, behavior: reduced ? "auto" : "smooth" });
  }, [reduced]);
  return (
    <h2 ref={heading} tabIndex={-1} className="mt-1 text-3xl outline-none md:text-[2.5rem]">
      {children}
    </h2>
  );
}

/** Four buttons on a thread. Finished steps are sewn on and can be opened again. */
function Progress({ step, reached, onSelect }: { step: number; reached: number; onSelect: (step: number) => void }) {
  const { t } = useLanguage();
  const names = t.contact.steps.names;
  const part = Math.min(1, step / (names.length - 1));
  return (
    <ol className="relative grid grid-cols-4">
      <li aria-hidden="true" className="absolute top-6 right-[12.5%] left-[12.5%] h-[3px] -translate-y-1/2 rounded-full bg-beige/25">
        <motion.span
          className="block h-full origin-left rounded-full bg-cloth"
          initial={false}
          animate={{ scaleX: part }}
          transition={{ duration: 0.7, ease: [0.3, 0, 0.2, 1] }}
        />
      </li>
      {names.map((name, i) => {
        const sewn = i < step;
        return (
          <li key={name} className="relative">
            <button
              type="button"
              disabled={i > reached || i === step}
              aria-current={i === step ? "step" : undefined}
              onClick={() => onSelect(i)}
              className="group flex w-full flex-col items-center gap-2 rounded-md"
            >
              <svg aria-hidden="true" viewBox="0 0 48 48" className="h-12 w-12 transition-transform duration-300 group-enabled:group-hover:rotate-45" strokeLinecap="round">
                <circle
                  cx="24"
                  cy="24"
                  r="21"
                  fill={sewn ? "var(--color-cloth)" : i === step ? "var(--color-beige)" : "var(--color-night)"}
                  stroke={sewn || i === step ? "var(--color-night)" : "var(--color-beige)"}
                  strokeOpacity={sewn || i === step ? 1 : 0.5}
                  strokeWidth="2"
                />
                {[18, 30].flatMap((x) =>
                  [18, 30].map((y) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill={sewn || i === step ? "var(--color-night)" : "var(--color-beige)"} fillOpacity={sewn || i === step ? 1 : 0.5} />
                  )),
                )}
                {["M18 18 30 30", "M30 18 18 30"].map((d, k) => (
                  <motion.path
                    key={d}
                    d={d}
                    stroke="var(--color-beige)"
                    strokeWidth="3.2"
                    fill="none"
                    initial={false}
                    animate={{ pathLength: sewn ? 1 : 0, opacity: sewn ? 1 : 0 }}
                    transition={{ duration: 0.3, delay: sewn ? 0.15 + k * 0.25 : 0 }}
                  />
                ))}
              </svg>
              <span className={i === step ? "font-semibold" : "text-beige/80"}>{name}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

type ChoiceField = "piece" | "material" | "task";

function Choice({
  form,
  field,
  label,
  hideLabel = false,
  className,
  children,
}: {
  form: OrderForm;
  field: ChoiceField;
  label: string;
  hideLabel?: boolean;
  className: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="min-w-0" aria-describedby={form.errors[field] ? errorId(field) : undefined}>
      <legend className={hideLabel ? "sr-only" : "mb-2.5 text-lg font-semibold"}>{label}</legend>
      <div className={className}>{children}</div>
      <FieldError field={field} error={form.errors[field]} />
    </fieldset>
  );
}

function Tile({
  form,
  field,
  id,
  first,
  label,
  children,
}: {
  form: OrderForm;
  field: ChoiceField;
  id: string;
  first: boolean;
  label: string;
  children?: ReactNode;
}) {
  return (
    <label className="tile">
      <input
        type="radio"
        name={`contact-${field}`}
        value={id}
        checked={form.values[field] === id}
        onChange={() => form.set(field, id as never)}
        className="sr-only"
        {...(first ? controlProps(form, field) : {})}
      />
      <svg aria-hidden="true" className="cell-stitch">
        <rect width="100%" height="100%" rx="2" />
      </svg>
      {children}
      <span>{label}</span>
    </label>
  );
}

/** Drawn weaves, so no photo claims to be a material it is not. */
function Swatch({ material }: { material: Material }) {
  return <span aria-hidden="true" className={`pinked weave weave-${material}`} />;
}
