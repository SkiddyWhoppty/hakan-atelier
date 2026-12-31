import { Link, useLocation } from "react-router-dom";
import logo from "../assets/img/logo-white.png";
import { useLanguage } from "../i18n/LanguageContext";
import { OpeningHours } from "./OpeningHours";

export function Footer() {
  const { t } = useLanguage();
  const showHours = useLocation().pathname !== "/kontakt"; // already listed there
  return (
    <footer className="on-night !bg-night-deep">
      <div className="page grid gap-12 py-16 md:grid-cols-[1.1fr_1fr_1.2fr] md:gap-16 md:py-20">
        <div>
          <Link to="/" viewTransition aria-label={t.nav.logoAlt} className="inline-block">
            <img src={logo} alt="" width={720} height={295} className="h-20 w-auto" />
          </Link>
          <p className="mt-6 max-w-[30ch] text-beige/80">{t.footer.note}</p>
        </div>
        <div>
          <address className="not-italic">
            {t.address.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="mt-4 block">040 000000</span>
            <span className="block">kontakt@example.com</span>
          </address>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/impressum" viewTransition className="stitch-link">
                {t.nav.imprint}
              </Link>
            </li>
            <li>
              <Link to="/datenschutz" viewTransition className="stitch-link">
                {t.nav.privacy}
              </Link>
            </li>
          </ul>
        </div>
        {showHours && (
          <div>
            <h2 className="mb-3 text-2xl">{t.hours.title}</h2>
            <OpeningHours />
          </div>
        )}
      </div>
    </footer>
  );
}
