import { TicketForm } from "../components/contact/TicketForm";
import { OpeningHours } from "../components/OpeningHours";
import { useLanguage } from "../i18n/LanguageContext";

export function Contact() {
  const { t } = useLanguage();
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
          <TicketForm />
        </div>
      </div>
    </section>
  );
}
