import LetterReveal from "./LetterReveal";
import Reveal from "./effects/Reveal";
import type { Lang } from "@/app/lib/i18n";

/**
 * «Cada píxel tiene una razón».
 *
 * Sustituye en la portada a «Sistema de trabajo» (cinco tarjetas de agencia
 * grande: 1,600 px en escritorio y 2,440 px en móvil). Aquí son tres
 * principios, cada uno con la razón comercial de una decisión de diseño y un
 * ejemplo real. Fondo crema, para alternar con los casos en oscuro.
 *
 * Cada principio lleva un mini diagrama que se anima al entrar en pantalla
 * (`.is-in`, ver Reveal). Solo transform y opacity; con «reducir movimiento»
 * se ven en su estado final.
 *
 * Velocidad: no se afirma ninguna cifra de carga hasta tenerla medida en
 * PageSpeed (móvil). Cuando exista, va en `example` del tercer principio.
 */

type Principle = {
  id: "attention" | "trust" | "speed";
  title: Record<Lang, string>;
  /** 120 caracteres como máximo. */
  text: Record<Lang, string>;
  /** Ejemplo real. `null` mientras no haya un dato que lo respalde. */
  example: Record<Lang, string> | null;
};

const PRINCIPLES: Principle[] = [
  {
    id: "attention",
    title: { es: "Atención guiada", en: "Guided attention" },
    text: {
      es: "Ordenamos la página para que el ojo llegue al botón de compra en segundos, no a la decoración.",
      en: "We lay out the page so the eye reaches the buy button in seconds, not the decoration.",
    },
    example: {
      es: "Tres niveles y filtros del catálogo de LaPerfum.",
      en: "LaPerfum's three-tier catalog and filters.",
    },
  },
  {
    id: "trust",
    title: {
      es: "Confianza que justifica tu precio",
      en: "Trust that justifies your price",
    },
    text: {
      es: "Si tu web se ve barata, tu cliente pide descuento. Diseñamos para que se vea del tamaño que ya eres.",
      en: "If your site looks cheap, customers ask for a discount. We design it to look as big as you already are.",
    },
    example: {
      es: "Marco dorado en los exclusivos de LaPerfum.",
      en: "The gold frame on LaPerfum's exclusives.",
    },
  },
  {
    id: "speed",
    title: { es: "Velocidad", en: "Speed" },
    text: {
      es: "Una web bonita que tarda en cargar pierde ventas. Las nuestras cargan rápido incluso con datos móviles.",
      en: "A beautiful site that loads slowly loses sales. Ours load fast, even on mobile data.",
    },
    // PENDIENTE: medición real de carga (PageSpeed móvil) antes de citarla.
    example: null,
  },
];

const COPY = {
  es: {
    heading: "CADA PÍXEL",
    headingAccent: "TIENE UNA RAZÓN.",
    example: "Ejemplo real",
    cheap: "Barato",
    premium: "Premium",
    mobile: "Datos móviles",
  },
  en: {
    heading: "EVERY PIXEL",
    headingAccent: "HAS A REASON.",
    example: "Real example",
    cheap: "Cheap",
    premium: "Premium",
    mobile: "Mobile data",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Mini diagramas                                                      */
/* ------------------------------------------------------------------ */

/** Recorrido en Z por una página que termina en el botón de compra. */
function ZPathDiagram() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
      {/* Página esquemática */}
      <rect x="10" y="10" width="180" height="100" rx="6" className="fill-grolow-card stroke-grolow-light/15" />
      <rect x="22" y="22" width="40" height="8" rx="2" className="fill-grolow-light/20" />
      <rect x="138" y="22" width="40" height="8" rx="2" className="fill-grolow-light/20" />
      <rect x="22" y="52" width="70" height="26" rx="3" className="fill-grolow-light/10" />
      {/* Botón de compra: aparece al final del recorrido */}
      <g className="px-btn">
        <rect x="128" y="84" width="50" height="16" rx="3" className="fill-grolow-cream" />
        <rect x="140" y="90" width="26" height="4" rx="2" className="fill-grolow-dark" />
      </g>
      {/* Los tres trazos de la Z entran uno tras otro (solo opacidad) */}
      <path d="M30 34 H170" className="px-z px-z1 stroke-grolow-cream" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M170 34 L36 88" className="px-z px-z2 stroke-grolow-cream" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M36 92 H120" className="px-z px-z3 stroke-grolow-cream" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** El mismo producto mostrado barato y premium. */
function CheapPremiumDiagram({ cheap, premium }: { cheap: string; premium: string }) {
  return (
    <div className="grid h-full grid-cols-2 gap-3" aria-hidden="true">
      <div className="flex flex-col items-center justify-end gap-2 rounded-md border border-dashed border-grolow-light/25 bg-grolow-card/60 p-3">
        <span className="h-10 w-6 rounded-sm bg-grolow-light/20" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-grolow-light/60">
          {cheap}
        </span>
      </div>
      <div className="px-premium relative flex flex-col items-center justify-end gap-2 rounded-md bg-grolow-card p-3 shadow-[0_12px_30px_-12px_rgba(14,21,18,0.35)]">
        {/* Marco dorado */}
        <span className="px-frame absolute inset-1 rounded-[5px] border-2 border-[#C9A227]" />
        <span className="h-10 w-6 rounded-sm bg-grolow-cream" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-grolow-light">
          {premium}
        </span>
      </div>
    </div>
  );
}

/** Barra de carga que se llena rápido con datos móviles. Sin cifras. */
function LoadDiagram({ label }: { label: string }) {
  return (
    <div className="flex h-full flex-col justify-center gap-4" aria-hidden="true">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-grolow-light/70">
        <span>{label}</span>
        {/* Barras de cobertura */}
        <span className="flex items-end gap-0.5">
          {[4, 7, 10, 13].map((h) => (
            <span key={h} className="w-1 rounded-sm bg-grolow-cream" style={{ height: h }} />
          ))}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-grolow-light/10">
        <div className="px-load h-full w-full origin-left rounded-full bg-grolow-cream" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="px-tile h-8 rounded-sm bg-grolow-light/15"
            style={{ "--tile": i } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function PixelReasonSection({ lang }: { lang: Lang }) {
  const c = COPY[lang];

  return (
    <section
      id="cada-pixel"
      className="w-full bg-grolow-dark border-b border-grolow-light/10">
      <div className="mx-auto w-full max-w-6xl px-6 py-14 md:px-8 md:py-24">
        <h2 className="font-display mb-10 text-[clamp(2rem,7vw,3.5rem)] font-extrabold uppercase leading-[0.95] tracking-tighter text-grolow-light md:mb-14">
          <LetterReveal text={c.heading} />{" "}
          <LetterReveal
            text={c.headingAccent}
            className="text-grolow-cyan italic"
            delay={180}
          />
        </h2>

        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={i * 90}
              className={`px-card px-${p.id} flex flex-col rounded-xl border border-grolow-light/12 bg-grolow-card p-5 md:p-6`}>
              <div className="mb-4 h-24 rounded-lg bg-grolow-dark/70 p-3 md:mb-5 md:h-32">
                {p.id === "attention" && <ZPathDiagram />}
                {p.id === "trust" && (
                  <CheapPremiumDiagram cheap={c.cheap} premium={c.premium} />
                )}
                {p.id === "speed" && <LoadDiagram label={c.mobile} />}
              </div>
              <h3 className="font-display text-xl font-black uppercase leading-tight tracking-tight text-grolow-light">
                {p.title[lang]}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-grolow-light/80">
                {p.text[lang]}
              </p>
              {p.example && (
                <p className="mt-auto pt-3 text-sm text-grolow-light/75">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-grolow-cream">
                    {c.example} ·{" "}
                  </span>
                  {p.example[lang]}
                </p>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
