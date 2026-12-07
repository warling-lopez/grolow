import LetterReveal from "./LetterReveal";
import MethodRail from "./MethodRail";
import type { Lang } from "@/app/lib/i18n";

/**
 * El método, en cuatro pasos numerados.
 *
 * Antes era un carrusel horizontal con `ScrollTrigger` + `pin`: la sección
 * secuestraba el scroll durante ~4.000px (500 de pausa por panel más el
 * desplazamiento entre ellos) para enseñar tres tarjetas. Costaba GSAP en el
 * bundle, no funcionaba con el teclado y obligaba a `window.innerWidth`, que
 * se recalcula en cada resize.
 *
 * Ahora es una rejilla estática. Lo único que se mueve son las letras del
 * titular y la entrada de cada tarjeta, ambas en CSS. Sin `'use client'`: el
 * único componente de cliente es `LetterReveal`, así que el resto del bloque
 * —incluido todo el texto— se renderiza en el servidor y sale en el HTML
 * inicial, que es lo que rastrea el buscador.
 *
 * El numeral fantasma va en un `aria-hidden` detrás del contenido: es
 * decoración tipográfica, y un lector de pantalla que anuncie «cero uno» antes
 * de cada título solo estorba.
 */

type Step = {
  num: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
};

const STEPS: Step[] = [
  {
    num: "01",
    title: { es: "Diagnóstico", en: "Diagnosis" },
    desc: {
      es: "Vemos dónde se te van las ventas y el tiempo, y te lo entregamos por escrito.",
      en: "We find where you're losing sales and time, and hand it to you in writing.",
    },
  },
  {
    num: "02",
    title: { es: "Alcance y precio", en: "Scope and price" },
    desc: {
      es: "Propuesta por escrito con alcance cerrado, fases, fechas y precio cerrado. Antes de escribir una línea de código, sabes qué recibes y cuánto cuesta.",
      en: "A written proposal with fixed scope, phases, dates and a fixed price. Before a single line of code, you know what you get and what it costs.",
    },
  },
  {
    num: "03",
    title: { es: "Construcción", en: "Build" },
    desc: {
      es: "Código propio y entregas por fases. Ves tu web funcionando, no un PDF de avance. Si algo no encaja con tu proceso, se corrige ahí.",
      en: "Custom code, delivered in phases. You see your website working, not a progress PDF. If something doesn't fit your process, it gets fixed then.",
    },
  },
  {
    num: "04",
    title: { es: "Puesta en marcha", en: "Go live" },
    desc: {
      // Antes decía «sin licencias mensuales», que se leía como «no hay pago
      // mensual». La mensualidad existe (US$45) y se dice claro.
      es: "Publicación, datos migrados y tu equipo formado. El código es tuyo, y por US$45 al mes tu web se mantiene rápida, segura y con respaldo.",
      en: "Launch, data migrated and your team trained. The code is yours, and for US$45 a month your site stays fast, secure and backed up.",
    },
  },
];

const COPY = {
  en: { heading: "THIS IS", headingAccent: "HOW WE WORK.", label: "Our method", prev: "Previous step", next: "Next step" },
  es: { heading: "ASÍ", headingAccent: "TRABAJAMOS.", label: "Nuestro método", prev: "Paso anterior", next: "Paso siguiente" },
} as const;

export default function ProcessSection({ lang }: { lang: Lang }) {
  const c = COPY[lang];

  return (
    <section
      id="proceso"
      className="method-section w-full bg-grolow-dark border-y border-grolow-light/10">
      <div className="max-w-6xl mx-auto w-full px-6 md:px-8 py-16 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-grolow-light/75 mb-4">
          {c.label}
        </p>

        <h2 className="font-display text-[clamp(2rem,7vw,3.5rem)] font-extrabold text-grolow-light tracking-tighter uppercase leading-[0.95] mb-10 md:mb-20">
          <LetterReveal text={c.heading} />{" "}
          <LetterReveal
            text={c.headingAccent}
            className="text-grolow-cyan italic"
            delay={180}
          />
        </h2>

        {/* Raíl del carrusel.

            Dos capas: la de abajo es un contenedor con scroll horizontal y
            `scroll-snap`, que funciona en cualquier navegador y se arrastra con
            el dedo o con el teclado. Encima, donde el navegador sabe animar
            ligado al scroll, el raíl deja de desplazarse a mano y la tira se
            mueve sola según avanza la sección por la pantalla.

            Lo que NO hace: fijar la sección ni alargar la página. El scroll
            sigue siendo del visitante; esto solo lo aprovecha. La versión
            anterior de esta sección secuestraba ~4.000px de scroll para
            enseñar tres tarjetas, y eso es justo lo que se quitó. */}
        <MethodRail label={c.label} prevLabel={c.prev} nextLabel={c.next} count={STEPS.length}>
          <ol className="method-track flex gap-4">
            {STEPS.map((step) => (
              <li
                key={step.num}
                data-step={step.num}
                className="step-card method-card relative isolate flex flex-col overflow-hidden rounded-xl border border-grolow-light/12 bg-grolow-card p-6 md:p-8">
                <span className="block text-sm font-mono font-bold text-grolow-cyan mb-4">
                  {step.num}
                </span>

                <h3
                  className="font-display text-xl md:text-2xl font-black uppercase text-grolow-light tracking-tight leading-tight"
                  lang={lang}>
                  {step.title[lang]}
                </h3>

                <p className="mt-4 text-base text-grolow-light/75 leading-relaxed">
                  {step.desc[lang]}
                </p>
              </li>
            ))}
          </ol>
        </MethodRail>

      </div>
    </section>
  );
}
