import { motion, useReducedMotion } from "motion/react";
import { languages, useLanguage } from "../i18n/LanguageContext";

/** Two-way switch; the marker slides like a button through its hole. */
export function LanguageSwitch({ id }: { id: string }) {
  const { language, setLanguage, t } = useLanguage();
  const reduced = useReducedMotion();
  return (
    <div
      role="group"
      aria-label={t.language.label}
      className="relative flex rounded-full bg-beige/12 p-1 text-[0.9375rem] font-semibold text-beige ring-1 ring-beige/35"
    >
      {languages.map((code) => {
        const active = code === language;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            aria-label={t.language[code]}
            title={t.language[code]}
            onClick={() => setLanguage(code)}
            className={`relative grid h-9 w-11 place-items-center rounded-full transition-[color,scale] duration-200 active:scale-90 ${
              active ? "text-night" : "hover:bg-beige/15"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`language-${id}`}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-beige after:absolute after:inset-[3px] after:rounded-full after:border after:border-dashed after:border-night/45"
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative">{code.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
