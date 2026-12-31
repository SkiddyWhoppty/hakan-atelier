import { motion, useReducedMotion } from "motion/react";
import workwear from "../assets/img/blaue-arbeitskleidung.jpg";
import shirts from "../assets/img/hemden.jpg";
import cuttingTable from "../assets/img/zuschnitt-tisch.jpg";
import { ButtonLink } from "../components/Button";
import { Gallery } from "../components/Gallery";
import { HeroSlideshow } from "../components/HeroSlideshow";
import { Photo, Rise, Seam } from "../components/Motion";
import { Statement } from "../components/Statement";
import { useLanguage } from "../i18n/LanguageContext";

export function Home() {
  return (
    <>
      <HeroSlideshow />
      <About />
      <section className="on-night overflow-x-clip py-20 md:py-28">
        <Gallery />
        <Statement />
      </section>
      <Offer />
      <Why />
      <CallToAction />
    </>
  );
}

function About() {
  const { t } = useLanguage();
  return (
    <section id="atelier" className="scroll-mt-16 overflow-hidden py-20 md:py-32">
      <div className="page grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Rise>
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)]">{t.about.title}</h2>
          <p className="mt-8 font-display text-2xl leading-snug font-semibold">{t.about.lead}</p>
          {t.about.body.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[56ch] text-lg">
              {paragraph}
            </p>
          ))}
        </Rise>
        <div className="lg:-mr-[clamp(1.25rem,5vw,5rem)]">
          <Photo src={cuttingTable} alt={t.about.imageAlt} className="aspect-[943/629]" />
        </div>
      </div>
    </section>
  );
}

function Offer() {
  const { t } = useLanguage();
  return (
    <section className="py-20 md:py-32">
      <div className="page grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)]">{t.offer.title}</h2>
          <p className="mt-6 max-w-[42ch] text-lg">{t.offer.intro}</p>
          <ButtonLink to="/leistungen" variant="night" className="mt-9">
            {t.offer.cta}
          </ButtonLink>
        </div>
        <ul>
          {t.offer.items.map((item, i) => (
            <li key={item.title}>
              {i > 0 && <Seam className="text-cloth" />}
              <div className={i === 0 ? "pb-8" : "py-8"}>
                <h3 className="text-[clamp(1.6rem,3vw,2.5rem)]">{item.title}</h3>
                <p className="mt-2 text-lg">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="page mt-16 grid md:mt-24 lg:grid-cols-12 lg:items-end">
        <Photo src={shirts} alt={t.offer.imageAlt} className="aspect-[3/2] lg:col-span-9 lg:col-start-1 lg:row-start-1" />
        <div className="relative lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:translate-y-12">
          <Rise>
            <div className="on-night p-7 md:p-12">
              <p className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug font-semibold">{t.offer.capacity}</p>
              <p className="mt-5 text-beige/90">{t.offer.capacityNote}</p>
            </div>
          </Rise>
        </div>
      </div>
    </section>
  );
}

/** Four reasons, laid out on a paper pattern. */
function Why() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const cut = {
    initial: reduced ? (false as const) : { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 2.4, ease: "easeInOut" as const },
  };
  const places = ["", "md:mt-24", "md:-mt-4", "md:mt-20"];
  return (
    <section className="pinked relative z-10 -mb-[9px] overflow-hidden bg-sky py-24 md:py-36">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 860"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-night"
        fill="none"
        stroke="currentColor"
      >
        {/* Back piece with shoulder, armhole and side seam */}
        <g opacity="0.3">
          <motion.path {...cut} strokeWidth="2" d="M70 40 L300 20 C340 74 430 74 470 20 L690 90 C640 190 650 290 720 350 L690 830 L70 830 Z" />
          <path strokeWidth="1.4" strokeDasharray="9 8" d="M90 60 L290 42 C340 96 430 96 480 42 L662 100 C616 196 626 300 698 360 L670 810 L90 810 Z" />
          <path strokeWidth="1.4" d="M130 250V640m-7-12 7 14 7-14M123 262l7-14 7 14" />
        </g>
        {/* Sleeve */}
        <g opacity="0.3">
          <motion.path {...cut} strokeWidth="2" d="M800 330 C880 300 930 90 1080 80 C1230 90 1280 300 1380 330 L1300 830 L870 830 Z" />
          <path strokeWidth="1.4" strokeDasharray="9 8" d="M826 342 C900 312 946 112 1080 102 C1214 112 1262 312 1354 342 L1282 810 L888 810 Z" />
          <path strokeWidth="1.4" d="M1080 180V700m-7-12 7 14 7-14M1073 192l7-14 7 14" />
        </g>
      </svg>
      <div className="page relative">
        <h2 className="text-[clamp(2.4rem,6vw,5.5rem)]">{t.why.title}</h2>
        <ul className="mt-14 grid gap-x-20 gap-y-12 md:mt-20 md:grid-cols-2">
          {t.why.items.map((item, i) => (
            <li key={item.title} className={places[i]}>
              <Rise delay={(i % 2) * 0.12} className="-m-3 w-fit bg-sky p-3">
                <h3 className="max-w-[16ch] text-[clamp(1.75rem,3.2vw,2.75rem)]">{item.title}</h3>
                <p className="mt-3 max-w-[34ch] text-lg">{item.text}</p>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CallToAction() {
  const { t } = useLanguage();
  return (
    <section className="on-night">
      <div className="mx-auto grid max-w-[110rem] lg:grid-cols-[1.1fr_1fr]">
        <Photo src={workwear} alt={t.cta.imageAlt} className="aspect-[3/2] lg:aspect-auto lg:min-h-[38rem]" position="60% 50%" />
        <div className="self-center px-[clamp(1.25rem,5vw,5rem)] py-16 md:py-24">
          <h2 className="text-[clamp(2.1rem,4vw,3.75rem)]">{t.cta.title}</h2>
          <p className="mt-6 max-w-[48ch] text-lg">{t.cta.text}</p>
          <ButtonLink to="/kontakt" className="mt-9">
            {t.cta.button}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
