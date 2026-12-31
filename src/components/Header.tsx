import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/img/logo-white.png";
import { useLanguage } from "../i18n/LanguageContext";
import { pinkedDrop } from "../lib/pinking";
import { LanguageSwitch } from "./LanguageSwitch";

export function Header() {
  const { t } = useLanguage();
  const { key } = useLocation();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const [solid, setSolid] = useState(false);
  const eased = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.0005 });
  const travelled = reduced ? scrollYProgress : eased;
  const needleAt = useTransform(travelled, (v) => `calc(${Math.min(1, Math.max(0, v))} * (100% - 3.25rem))`);

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));
  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 48rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const links = [
    { to: "/ueber-uns", label: t.nav.about },
    { to: "/leistungen", label: t.nav.services },
    { to: "/kontakt", label: t.nav.contact },
  ];

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-50 text-beige [--focus:var(--color-sky)]"
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className={`relative z-10 transition-colors duration-300 ${solid || open ? "bg-night" : "bg-transparent"}`}
      >
        <div
          className={`page flex items-center justify-between gap-4 transition-[padding] duration-300 ${solid ? "py-2.5" : "py-4 md:py-6"}`}
        >
          <Link to="/" viewTransition className="group block shrink-0" aria-label={t.nav.logoAlt}>
            <img
              src={logo}
              alt=""
              width={720}
              height={295}
              className={`w-auto transition-[height] duration-300 ${solid ? "h-12" : "h-14 md:h-[4.5rem]"}`}
            />
          </Link>
          <div className="flex items-center gap-3 md:gap-10">
            <nav aria-label={t.nav.label} className="hidden md:block">
              <ul className="flex gap-9 text-[1.0625rem] font-medium">
                {links.map((link) => (
                  <li key={link.to}>
                    <NavLink to={link.to} viewTransition className="stitch-link is-quiet">
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <LanguageSwitch id="header" />
            <button
              ref={toggle}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((value) => !value)}
              className="knob md:hidden"
            >
              {/* Two threads that cross */}
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <motion.path initial={false} animate={{ d: open ? "M4 4 L16 16" : "M3 7 L17 7" }} transition={{ duration: reduced ? 0 : 0.25 }} />
                <motion.path initial={false} animate={{ d: open ? "M4 16 L16 4" : "M3 13 L17 13" }} transition={{ duration: reduced ? 0 : 0.25 }} />
              </svg>
            </button>
          </div>
        </div>
        {/* Scroll progress: thick stitches with the needle at their tip, on their own navy band */}
        <div
          aria-hidden="true"
          data-progress
          className={`overflow-hidden transition-[height,opacity] duration-300 ${solid && !open ? "h-4 opacity-100" : "h-0 opacity-0"}`}
        >
          <div className="relative h-3">
            <motion.div className="progress-stitches absolute top-[3px] left-0 h-1.5" style={{ width: needleAt }} />
            <motion.svg viewBox="0 0 52 12" className="absolute top-0 h-3 w-[3.25rem]" style={{ left: needleAt }}>
              <path d="M0 6C1 2 6 1.6 12 2.4L52 6 12 9.6C6 10.4 1 10 0 6Z" fill="var(--color-sky)" />
              <path d="M4 6h7" stroke="var(--color-night)" strokeWidth="2" strokeLinecap="round" />
            </motion.svg>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.nav.label}
            className="absolute inset-x-0 top-0 h-dvh overflow-y-auto bg-night pt-32 md:hidden"
            initial={{ clipPath: pinkedDrop(reduced ? 1 : 0, 16) }}
            animate={{ clipPath: pinkedDrop(1, 16) }}
            exit={{ clipPath: pinkedDrop(0, 16) }}
            transition={{ duration: reduced ? 0 : 0.55, ease: [0.7, 0, 0.2, 1] }}
          >
            <ul className="page">
              {links.map((link) => (
                <li key={link.to} className="border-b border-dashed border-beige/35">
                  <NavLink
                    to={link.to}
                    viewTransition
                    onClick={() => setOpen(false)}
                    className="block py-5 font-display text-4xl font-semibold active:text-sky aria-[current=page]:text-sky"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
