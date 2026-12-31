import machine from "../assets/img/blauer-stoff-maschine.jpg";
import { ButtonLink } from "../components/Button";
import { Photo, Rise, Seam } from "../components/Motion";
import { useLanguage } from "../i18n/LanguageContext";

export function Services() {
  const { t } = useLanguage();
  return (
    <>
      <section className="on-night relative overflow-hidden">
        <div className="mx-auto grid max-w-[110rem] lg:min-h-[36rem] lg:grid-cols-[1fr_1.05fr]">
          <div className="self-end px-[clamp(1.25rem,5vw,5rem)] pt-32 pb-12 md:pt-40 md:pb-20">
            <h1 className="text-[clamp(2.75rem,6vw,5.75rem)]">{t.services.title}</h1>
            <p className="mt-6 max-w-[36ch] text-xl">{t.services.intro}</p>
          </div>
          <Photo src={machine} alt={t.services.imageAlt} className="aspect-[3/2] lg:mt-32 lg:aspect-auto" position="55% 50%" eager />
        </div>
      </section>

      <div className="page py-16 md:py-28">
        {t.services.groups.map((group, i) => (
          <section key={group.title} className={i > 0 ? "mt-16 md:mt-24" : ""}>
            <Seam className="text-cloth" />
            <div className="grid gap-8 pt-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
              <h2 className="text-[clamp(2rem,3.4vw,3.1rem)] lg:sticky lg:top-28 lg:self-start">{group.title}</h2>
              <dl className="grid gap-x-14 gap-y-9 sm:grid-cols-2">
                {group.items.map((item) => (
                  <div key={item.title}>
                    <dt className="text-xl font-semibold">{item.title}</dt>
                    <dd className="mt-1.5 max-w-[44ch]">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}
      </div>

      <section className="on-night py-20 md:py-28">
        <div className="page">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)]">{t.services.machinesTitle}</h2>
          <ul className="mt-12 lg:grid lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-7 lg:gap-x-20">
            {t.services.machines.map((item) => (
              <li key={item.title} className="flex gap-6 border-t border-dashed border-beige/35 py-5 md:gap-8">
                <span className="w-16 shrink-0 font-display text-5xl leading-none font-semibold text-sky lining-nums">
                  <span className="sr-only">{t.services.machinesQuantity}: </span>
                  {item.count}
                  <span aria-hidden="true" className="ml-1 text-2xl">
                    ×
                  </span>
                </span>
                <div>
                  <h3 className="font-sans text-xl tracking-normal">{item.title}</h3>
                  <p className="mt-1 text-beige/85">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <Rise className="page flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-[18ch] text-[clamp(2.1rem,4vw,3.75rem)]">{t.cta.title}</h2>
            <p className="mt-5 max-w-[60ch] text-lg">{t.cta.text}</p>
          </div>
          <ButtonLink to="/kontakt" variant="night" className="shrink-0">
            {t.cta.button}
          </ButtonLink>
        </Rise>
      </section>
    </>
  );
}
