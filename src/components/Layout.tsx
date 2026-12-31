import { MotionConfig } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import type { Dictionary } from "../i18n/de";
import { Footer } from "./Footer";
import { Header } from "./Header";

const titleKeys: Record<string, keyof Dictionary["meta"]["titles"]> = {
  "/leistungen": "services",
  "/kontakt": "contact",
  "/impressum": "imprint",
  "/datenschutz": "privacy",
};

export function Layout() {
  const { t } = useLanguage();
  const { pathname, key, state } = useLocation();
  const navigation = useNavigationType();
  const main = useRef<HTMLElement>(null);
  const firstVisit = useRef(true);

  useEffect(() => {
    document.title = t.meta.titles[titleKeys[pathname] ?? "home"];
  }, [pathname, t]);

  useLayoutEffect(() => {
    const first = firstVisit.current;
    firstVisit.current = false;
    if ((state as { stay?: boolean } | null)?.stay) return; // switching a view inside the page
    if (pathname === "/ueber-uns") {
      document.getElementById("atelier")?.scrollIntoView();
    } else if (!first && navigation !== "POP") {
      window.scrollTo(0, 0);
    }
    if (!first) main.current?.focus({ preventScroll: true });
  }, [key, pathname, navigation, state]);

  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        onClick={() => main.current?.focus()}
        className="btn fixed top-3 left-3 z-[60] not-focus:sr-only"
      >
        {t.nav.skip}
      </button>
      <Header />
      <main ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </MotionConfig>
  );
}
