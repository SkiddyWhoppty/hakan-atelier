import { useLanguage } from "../i18n/LanguageContext";

const todayInHamburg = () =>
  new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Berlin" })).getDay();

export function OpeningHours() {
  const { t } = useLanguage();
  const today = todayInHamburg();
  return (
    <dl>
      {t.hours.rows.map((row) => {
        const current = row.days.includes(today);
        return (
          <div key={row.label} className="flex flex-wrap justify-between gap-x-6 border-b border-dashed border-current/30 py-2">
            <dt>
              {row.label}
              {current && (
                <span className="ml-2 inline-block rounded-full bg-sky px-2 text-sm font-semibold text-night">{t.hours.today}</span>
              )}
            </dt>
            <dd className={`tabular-nums ${current ? "font-semibold" : ""}`}>{row.time}</dd>
          </div>
        );
      })}
    </dl>
  );
}
