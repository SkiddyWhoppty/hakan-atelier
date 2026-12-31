import { Link, useSearchParams } from "react-router-dom";
import { LetterForm } from "../components/contact/LetterForm";
import { StepForm } from "../components/contact/StepForm";
import { TicketForm } from "../components/contact/TicketForm";
import { OpeningHours } from "../components/OpeningHours";
import { useLanguage } from "../i18n/LanguageContext";

const designs = [TicketForm, StepForm, LetterForm];

export function Contact() {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  const chosen = Math.max(0, ["1", "2", "3"].indexOf(params.get("form") ?? "1"));
  const Form = designs[chosen]!;
  return (
    <section className="on-night">
      <div className="page grid gap-14 pt-32 pb-20 md:pt-44 md:pb-28 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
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
        <div className="min-w-0">
          <PreviewSwitch chosen={chosen} />
          <Form key={chosen} />
        </div>
      </div>
    </section>
  );
}

/** Only for choosing between the drafts; goes away once one is picked. */
function PreviewSwitch({ chosen }: { chosen: number }) {
  const { t } = useLanguage();
  return (
    <nav aria-label={t.contact.preview.label} className="mb-10 rounded-[4px] border-[1.5px] border-dashed border-sky/60 p-3">
      <p className="px-1 text-base text-sky">{t.contact.preview.label}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {t.contact.preview.options.map((name, i) => (
          <li key={name}>
            <Link
              to={`/kontakt?form=${i + 1}`}
              replace
              state={{ stay: true }}
              aria-current={i === chosen ? "true" : undefined}
              className={`block rounded-full px-4 py-2 leading-tight font-semibold transition-colors ${
                i === chosen ? "bg-sky text-night" : "bg-beige/10 hover:bg-beige/20"
              }`}
            >
              {i + 1}. {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
