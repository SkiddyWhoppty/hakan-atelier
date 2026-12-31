import type { ReactNode } from "react";
import type { LegalSection } from "../i18n/legal.de";
import { useLanguage } from "../i18n/LanguageContext";

export function Imprint() {
  const { t } = useLanguage();
  return (
    <LegalPage title={t.legal.imprintTitle} note={t.legal.imprintNote} sections={t.legal.imprint}>
      <address className="mb-14 text-lg not-italic">
        <strong className="block font-semibold">HAKAN Atelier</strong>
        <span className="block">{t.legal.owner}</span>
        {t.address.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <span className="mt-3 block">{t.address.phone}: 040 000000</span>
        <span className="block">{t.address.email}: kontakt@example.com</span>
      </address>
    </LegalPage>
  );
}

export function Privacy() {
  const { t } = useLanguage();
  return <LegalPage title={t.legal.privacyTitle} note={t.legal.privacyNote} sections={t.legal.privacy} />;
}

function LegalPage({
  title,
  note,
  sections,
  children,
}: {
  title: string;
  note: string;
  sections: LegalSection[];
  children?: ReactNode;
}) {
  return (
    <>
      <div className="on-night">
        <div className="page pt-32 pb-12 md:pt-44 md:pb-16">
          <h1 className="text-[clamp(2.4rem,6vw,5rem)]">{title}</h1>
          <p className="mt-6 max-w-[62ch] text-lg">{note}</p>
        </div>
      </div>
      <div className="page py-16 md:py-24">
        <div className="max-w-[70ch]">
          {children}
          {sections.map((section, i) => {
            const Heading = section.level === 2 ? "h2" : "h3";
            return (
              <section key={i} className={section.level === 2 ? "mt-14 first:mt-0" : "mt-8"}>
                <Heading className={section.level === 2 ? "text-3xl md:text-4xl" : "font-sans text-xl tracking-normal"}>
                  {section.title}
                </Heading>
                {section.text.map((paragraph) => (
                  <p key={paragraph} className="mt-3">
                    <Linked text={paragraph} />
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-cloth">
                    {section.list.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                )}
                {section.after && <p className="mt-3">{section.after}</p>}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}

/** Turns plain web addresses inside the legal text into links. */
function Linked({ text }: { text: string }) {
  return text.split(/(https:\/\/[\w./-]*\w)/).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} rel="noreferrer" className="stitch-link">
        {part}
      </a>
    ) : (
      part
    ),
  );
}
