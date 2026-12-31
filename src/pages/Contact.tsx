import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../components/Button";
import { OpeningHours } from "../components/OpeningHours";
import { useLanguage } from "../i18n/LanguageContext";

const fields = ["name", "email", "subject", "message"] as const;
type Field = (typeof fields)[number];
type Values = Record<Field, string>;
type ErrorKey = Field | "emailFormat";

const empty: Values = { name: "", email: "", subject: "", message: "" };

function check(values: Values): Partial<Record<Field, ErrorKey>> {
  const errors: Partial<Record<Field, ErrorKey>> = {};
  for (const field of fields) if (!values[field].trim()) errors[field] = field;
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "emailFormat";
  return errors;
}

export function Contact() {
  const { t } = useLanguage();
  const [done, setDone] = useState(false);
  return (
    <section className="on-night">
      <div className="page grid gap-14 pt-32 pb-20 md:pt-44 md:pb-28 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div>
          <h1 className="text-[clamp(2.6rem,5.4vw,5rem)]">{t.contact.title}</h1>
          <p className="mt-6 max-w-[42ch] text-lg">{t.contact.intro}</p>
          <div className="mt-12 grid max-w-md gap-10">
            <div>
              <h2 className="mb-3 text-2xl">{t.contact.details}</h2>
              <address className="not-italic">
                {t.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="mt-3 block">{t.address.phone}: 040 000000</span>
                <span className="block">{t.address.email}: kontakt@example.com</span>
              </address>
              <p className="mt-3 text-beige/75">
                {t.contact.placeholderNote} {t.contact.mapNote}
              </p>
            </div>
            <div>
              <h2 className="mb-3 text-2xl">{t.hours.title}</h2>
              <OpeningHours />
            </div>
          </div>
        </div>
        <div className="relative self-start bg-beige p-6 text-night [--focus:var(--color-cloth)] sm:p-10">
          <div aria-hidden="true" className="tape absolute inset-x-0 top-0 h-6" />
          <div className="pt-6">
            {done ? <Success onAgain={() => setDone(false)} /> : <ContactForm onValid={() => setDone(true)} />}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm({ onValid }: { onValid: () => void }) {
  const { t } = useLanguage();
  const [values, setValues] = useState<Values>(empty);
  const [submitted, setSubmitted] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const errors = submitted ? check(values) : {};

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    const found = check(values);
    const firstInvalid = fields.find((field) => found[field]);
    if (firstInvalid) form.current?.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
    else onValid(); // Portfolio copy: there is no request here on purpose.
  };

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className="grid gap-6">
      {fields.map((field) => {
        const id = `contact-${field}`;
        const error = errors[field];
        const shared = {
          id,
          value: values[field],
          required: true,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${id}-error` : undefined,
          onChange: (event: { target: { value: string } }) => {
            const { value } = event.target;
            setValues((current) => ({ ...current, [field]: value }));
          },
          className: "field mt-2",
        };
        return (
          <div key={field}>
            <label htmlFor={id} className="font-semibold">
              {t.contact.form[field]}
            </label>
            {field === "message" ? (
              <textarea {...shared} rows={5} />
            ) : (
              <input
                {...shared}
                type={field === "email" ? "email" : "text"}
                autoComplete={field === "subject" ? "off" : field}
              />
            )}
            <AnimatePresence initial={false}>
              {error && (
                <motion.p
                  id={`${id}-error`}
                  className="overflow-hidden font-medium text-alarm"
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="block pt-1.5">{t.contact.form.errors[error]}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button type="submit" variant="night">
          {t.contact.form.submit}
        </Button>
        <p className="max-w-[34ch] flex-1 basis-56">{t.contact.demoNote}</p>
      </div>
    </form>
  );
}

function Success({ onAgain }: { onAgain: () => void }) {
  const { t } = useLanguage();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), []);
  return (
    <div role="status" tabIndex={-1} ref={box} className="py-10 outline-none">
      {/* A button being sewn on */}
      <svg aria-hidden="true" viewBox="0 0 96 96" className="w-24" fill="none">
        <circle cx="48" cy="48" r="44" fill="var(--color-cloth)" />
        <circle cx="48" cy="48" r="33" stroke="var(--color-night)" strokeWidth="2" opacity="0.45" />
        {[36, 60].flatMap((x) => [36, 60].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="var(--color-night)" />))}
        {["M36 36 60 60", "M60 36 36 60"].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="var(--color-beige)"
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.25 + i * 0.45 }}
          />
        ))}
      </svg>
      <h2 className="mt-8 text-4xl">{t.contact.success.title}</h2>
      <p className="mt-4 max-w-[46ch] text-lg">{t.contact.success.text}</p>
      <Button variant="night" className="mt-8" onClick={onAgain}>
        {t.contact.success.again}
      </Button>
    </div>
  );
}
