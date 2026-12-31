import { ButtonLink } from "../components/Button";
import { useLanguage } from "../i18n/LanguageContext";

export function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="on-night grid min-h-[70svh] items-end">
      <div className="page pt-40 pb-24">
        <h1 className="max-w-[14ch] text-[clamp(2.6rem,6vw,5.5rem)]">{t.notFound.title}</h1>
        <p className="mt-6 text-lg">{t.notFound.text}</p>
        <ButtonLink to="/" className="mt-9">
          {t.notFound.back}
        </ButtonLink>
      </div>
    </section>
  );
}
