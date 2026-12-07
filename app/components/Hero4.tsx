"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLang } from "./hooks/useLang";
import { pathFor, type RouteId } from "@/app/lib/i18n";
import { onIntroDone } from "@/app/lib/transitions/intro-events";
import Arrow from "@/app/components/Arrow";

/**
 * Hero de portada (/es y /en) + sección «lo que hacemos bien».
 *
 * Hero: dos columnas sobre negro —rótulo gigante y condensado que llena toda
 * la mitad izquierda; logo, texto y CTAs a la derecha— con una rejilla de
 * hexágonos con las letras de la marca en la esquina inferior derecha.
 *
 * El logo 3D no vive dentro de ninguna de las dos secciones: va en una capa
 * `sticky` que las cubre a ambas. Al hacer scroll baja desde su hueco en el
 * hero hasta el centro del dial de la sección siguiente, y gira según lo que
 * se haya desplazado. Mientras el dial está fijado, su anillo rota como un
 * reloj y se ilumina el servicio al que apunta.
 *
 * El modelo (`/3d/logo_3d.glb`) se pinta con <model-viewer>. Su librería
 * arrastra three.js, así que se importa en un efecto: no entra en el bundle
 * inicial ni bloquea el primer pintado, y el texto —que es el LCP— sale solo.
 */

/* ------------------------------------------------------------------ */
/* Tipos / API del componente                                          */
/* ------------------------------------------------------------------ */

export type HeroCTA = {
  label: string;
  href: string;
  variant?: "solid" | "outline";
};

export type Hero4Props = {
  /** Cada línea en su propio bloque queda como en el diseño; un nodo en línea
   *  también funciona, se reparte con `text-balance`. */
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  ctas?: HeroCTA[];
  /** Ruta del GLB. */
  model?: string;
};

/* ------------------------------------------------------------------ */
/* Copy por defecto                                                    */
/* ------------------------------------------------------------------ */

/** Los CTA por defecto ya no van a anclas: casos y contacto son páginas. */
const CTA_ROUTES: Record<string, RouteId> = {
  "#casos": "casos",
  "#contacto": "contacto",
};

const Accent = ({ children }: { children: React.ReactNode }) => (
  <span className="text-grolow-brand-bright">{children}</span>
);

/**
 * Copy del hero y del dial.
 *
 * El titular vende el resultado (pedidos sin contestar), no la herramienta.
 * Cuatro líneas de 10, 6, 9 y 10 caracteres: Bebas Neue admite ~11 por línea
 * al tamaño del hero, así que el bloque conserva la altura que tenía con
 * «CONSTRUIMOS / SISTEMAS DE / OPERACIÓN / A MEDIDA.». El turquesa marca lo
 * que gana el cliente (líneas 2 y 3).
 *
 * Como el titular ya no lleva palabras de búsqueda, la etiqueta de encima
 * («Estudio de diseño y desarrollo web · Santo Domingo») es la que las carga.
 */
const COPY = {
  en: {
    eyebrow: "Web design & development studio · Santo Domingo",
    lines: ["Your shop", "sells,", "even when", "you're off."],
    subtitle:
      "We design the website that answers prices, takes orders and runs your operation, so you and your team stop doing it by hand.",
    ctas: [
      {
        label: "See what I can improve",
        href: "#contacto",
        variant: "solid" as const,
      },
      {
        label: "See real cases",
        href: "#casos",
        variant: "outline" as const,
      },
    ],
    dialTitleA: "What's going to",
    dialTitleB: "change",
    // Orden de las agujas del reloj empezando arriba: N, E, S, O.
    services: [
      {
        label: "Orders",
        line: "They reach your WhatsApp ready, not in 15 messages.",
      },
      { label: "Inventory", line: "It updates while you sell." },
      { label: "Bookings", line: "They schedule themselves, no calls." },
      { label: "Prices", line: "Your customers see them without asking." },
    ],
  },
  es: {
    eyebrow: "Estudio de diseño y desarrollo web · Santo Domingo",
    lines: ["Tu negocio", "vende,", "aunque no", "contestes."],
    subtitle:
      "Diseñamos la web que responde precios, toma pedidos y ordena tu operación, para que tú y tu equipo dejen de hacerlo a mano.",
    ctas: [
      {
        label: "Ver qué puedo mejorar",
        href: "#contacto",
        variant: "solid" as const,
      },
      {
        label: "Ver casos reales",
        href: "#casos",
        variant: "outline" as const,
      },
    ],
    dialTitleA: "Lo que va a",
    dialTitleB: "cambiar",
    services: [
      {
        label: "Pedidos",
        line: "Te llegan armados al WhatsApp, no en 15 mensajes.",
      },
      { label: "Inventario", line: "Se actualiza mientras vendes." },
      { label: "Citas", line: "Se agendan solas, sin llamadas." },
      { label: "Precios", line: "Tu cliente los ve sin tener que preguntar." },
    ],
  },
} as const;

/** Líneas del titular en turquesa (0-based): «VENDE, / AUNQUE NO». */
const ACCENT_LINES = new Set([1, 2]);

/**
 * Ancho de la línea más larga del título en em (Bebas Neue + tracking-tight),
 * con ~3% de margen. El h1 toma `100cqi / TITLE_FIT`.
 *
 * Se conservan los valores medidos con el titular anterior («CONSTRUIMOS»
 * 3,98em · «YOUR BUSINESS» 4,34em) a propósito: el titular nuevo tiene líneas
 * más cortas y la guía pide que conserve el mismo cuerpo y la misma altura
 * (80 px en móvil, ~107 px en escritorio), no que crezca hasta llenar el ancho.
 */
const TITLE_FIT = { es: 4.1, en: 4.47 } as const;

/* ------------------------------------------------------------------ */
/* Logo 3D                                                             */
/* ------------------------------------------------------------------ */

type ModelViewerElement = HTMLElement & {
  cameraOrbit: string;
  getCameraOrbit?: () => { theta: number };
  model?: {
    materials: {
      name: string;
      setAlphaMode: (mode: "OPAQUE" | "MASK" | "BLEND") => void;
      pbrMetallicRoughness: {
        setBaseColorFactor: (rgba: [number, number, number, number]) => void;
      };
    }[];
  };
};

/**
 * El GLB salió de Blender con el cubo por defecto aún en la escena (material
 * «Material», gris). Aquí se vuelve transparente en vez de tocar el fichero,
 * así un re-export desde Blender no lo trae de vuelta sin que nadie lo vea.
 *
 * El GLB publicado ya va optimizado (sin el cubo, sin COLOR_1 y con la malla
 * cuantizada: 916 KB → 548 KB). Para regenerarlo tras un re-export:
 *   gltf-transform quantize entrada.glb public/3d/logo_3d.glb
 * y quitar antes el cubo y COLOR_1. El póster (`logo_3d-poster.webp`) hay que
 * rehacerlo también si cambia el modelo, junto con sus versiones reducidas
 * (ver `posterSrcSet`).
 */
const STRAY_MATERIAL = "Material";

/**
 * El póster se sirve en varios anchos para que cada pantalla baje solo lo que
 * pinta: en móvil el logo mide ~200 px CSS y bajar el de 640 px malgastaba
 * ~30 KB (PageSpeed: «Mejorar la entrega de imágenes»).
 * Las versiones viven junto al original: logo_3d-poster-256.webp, -384, -512.
 * Para rehacerlas tras cambiar el póster (Python + Pillow):
 *   Image.open(p).resize((w, w), Image.LANCZOS).save(out, "WEBP", quality=82, method=6)
 */
const POSTER_WIDTHS = [256, 384, 512] as const;
const posterSrcSet = (src: string) =>
  [
    ...POSTER_WIDTHS.map(
      (w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`,
    ),
    `${src} 640w`,
  ].join(", ");
/** Ancho que ocupa el logo en el hero: el de los huecos de móvil y desktop. */
const POSTER_SIZES = "(min-width: 1024px) min(30vh, 15vw), min(48vw, 200px)";

/**
 * Hover magnético de los botones del hero: el botón se inclina hacia el
 * cursor. Solo con ratón (`pointer: fine`) y sin «reducir movimiento»; en
 * táctil no se engancha nada. Mueve solo `transform`.
 */
function useMagnetic(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const buttons = Array.from(el.querySelectorAll<HTMLElement>(".magnetic"));
    const offs = buttons.map((b) => {
      const move = (e: PointerEvent) => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        b.style.transform = `translate3d(${dx * 0.18}px, ${dy * 0.3}px, 0)`;
      };
      const leave = () => {
        b.style.transform = "";
      };
      b.style.transition =
        "transform 250ms cubic-bezier(0.16, 1, 0.3, 1), background-color 150ms, border-color 150ms";
      b.addEventListener("pointermove", move);
      b.addEventListener("pointerleave", leave);
      return () => {
        b.removeEventListener("pointermove", move);
        b.removeEventListener("pointerleave", leave);
        b.style.transform = "";
      };
    });
    return () => offs.forEach((off) => off());
  }, [root]);
}

/** Inclinación fija de la cámara. min = max → solo se puede girar en horizontal. */
const PHI = "80deg";

/** Grados de giro del logo por cada píxel de scroll. */
const SPIN_PER_PX = 0.35;

function Logo3D({
  src,
  reduce,
  scroll,
}: {
  src: string;
  reduce: boolean;
  scroll: MotionValue<number>;
}) {
  const ref = useRef<ModelViewerElement>(null);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const lastScroll = useRef<number | null>(null);
  const lang = useLang();
  // Junto al GLB: /3d/logo_3d.glb → /3d/logo_3d-poster.webp
  const poster = src.replace(/\.glb$/, "-poster.webp");

  // Fachada: hasta que el visitante interactúa (mueve el ratón, toca,
  // hace scroll o pulsa una tecla) solo se ve el póster estático del logo.
  // model-viewer + three.js cuestan ~340 KB de JS y, en el primer fotograma,
  // compilan shaders y generan el entorno de luz en una sola tarea que
  // bloquea el hilo principal (segundos en un móvil medio). Así ese coste
  // sale de la carga inicial y lo paga solo quien ya está usando la página.
  //
  // Además se espera a que termine la intro de portada: cargarlo durante el
  // palo y la rotura los congelaba. Sin intro (ya vista, otra navegación) no
  // hay que esperar nada más que la interacción.
  useEffect(() => {
    let cancelled = false;
    let introDone = !document.getElementById("intro-loader");
    let interacted = false;
    let started = false;

    const maybeLoad = () => {
      if (started || cancelled || !introDone || !interacted) return;
      started = true;
      import("@google/model-viewer").then(() => {
        if (!cancelled) setReady(true);
      });
    };

    const EVENTS = [
      "pointerdown",
      "pointermove",
      "touchstart",
      "wheel",
      "keydown",
      "scroll",
    ] as const;
    const onInteract = () => {
      interacted = true;
      EVENTS.forEach((e) => window.removeEventListener(e, onInteract, true));
      maybeLoad();
    };
    EVENTS.forEach((e) =>
      window.addEventListener(e, onInteract, { capture: true, passive: true }),
    );

    const off = introDone
      ? () => {}
      : onIntroDone(() => {
          introDone = true;
          maybeLoad();
        });

    return () => {
      cancelled = true;
      off();
      EVENTS.forEach((e) => window.removeEventListener(e, onInteract, true));
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!ready || !el) return;
    const onLoad = () => {
      el.model?.materials
        .filter((m) => m.name === STRAY_MATERIAL)
        .forEach((m) => {
          m.setAlphaMode("BLEND");
          m.pbrMetallicRoughness.setBaseColorFactor([0, 0, 0, 0]);
        });
      setLoaded(true);
    };
    el.addEventListener("load", onLoad);
    return () => el.removeEventListener("load", onLoad);
  }, [ready]);

  // El scroll suma giro al ángulo actual en vez de fijarlo: así no se pierde
  // lo que el usuario haya girado arrastrando ni el auto-rotate.
  useMotionValueEvent(scroll, "change", (y) => {
    const el = ref.current;
    const prev = lastScroll.current;
    lastScroll.current = y;
    if (reduce || !el?.getCameraOrbit || prev === null) return;
    const theta =
      el.getCameraOrbit().theta + ((y - prev) * SPIN_PER_PX * Math.PI) / 180;
    el.cameraOrbit = `${theta}rad ${PHI} auto`;
  });

  return (
    <div className="relative h-full w-full">
      {ready && (
    <model-viewer
      ref={ref}
      src={src}
      // No va con aria-hidden: con camera-controls, model-viewer pone
      // tabindex="0" dentro de su shadow DOM (no se puede quitar) y un
      // elemento enfocable dentro de aria-hidden es un error de
      // accesibilidad. Se expone como imagen con nombre.
      alt={lang === "en" ? "Grolow 3D logo" : "Logo de Grolow en 3D"}
      camera-orbit={`-20deg ${PHI} auto`}
      min-camera-orbit={`-Infinity ${PHI} auto`}
      max-camera-orbit={`Infinity ${PHI} auto`}
      auto-rotate={reduce ? undefined : ""}
      auto-rotate-delay="0"
      rotation-per-second="12deg"
      interaction-prompt="none"
      disable-zoom=""
      disable-pan=""
      camera-controls=""
      // pan-y: el scroll vertical del móvil pasa de largo; el arrastre
      // horizontal gira el logo.
      touch-action="pan-y"
      exposure="1.1"
      shadow-intensity="0"
      environment-image="neutral"
      className={`absolute inset-0 block h-full w-full bg-transparent transition-opacity duration-700 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
      style={{ "--poster-color": "transparent" } as React.CSSProperties}
    />
      )}
      {/* Póster: el mismo logo, renderizado en el ángulo inicial de la
          cámara (-20°, 80°). Se ve desde el primer pintado y se funde cuando
          el 3D ya ha pintado su primer fotograma. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        srcSet={posterSrcSet(poster)}
        sizes={POSTER_SIZES}
        alt=""
        aria-hidden="true"
        width={640}
        height={640}
        decoding="async"
        fetchPriority="low"
        draggable={false}
        data-logo-poster=""
        className={`pointer-events-none absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-700 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
}

/**
 * Póster del logo pintado en su hueco del hero, que ya existe en el HTML del
 * servidor con su tamaño final. La capa que viaja con el scroll no tiene
 * medidas hasta que React hidrata y mide (`geo`), así que sin esto el logo no
 * aparecía hasta después del JS y pasaba a ser el LCP de la página (4,5 s en
 * móvil). En cuanto la capa móvil está colocada —encima, en el mismo sitio y
 * con la misma imagen— este se oculta.
 */
function SlotPoster({ src, hidden }: { src: string; hidden: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={posterSrcSet(src)}
      sizes={POSTER_SIZES}
      alt=""
      width={640}
      height={640}
      fetchPriority="high"
      draggable={false}
      className={`pointer-events-none absolute inset-0 h-full w-full select-none object-contain ${
        hidden ? "invisible" : ""
      }`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Rejilla de hexágonos                                                */
/* ------------------------------------------------------------------ */

const HEX_R = 30;
const HEX_COLS = 8;
const HEX_ROWS = 6;
const HEX_W = HEX_R * 1.5;
const HEX_H = Math.sqrt(3) * HEX_R;

/** Celdas encendidas → letra. [columna, fila] */
const LIT: Record<string, string> = {
  "2,0": "G",
  "0,2": "R",
  "2,2": "O",
  "3,2": "L",
  "5,2": "O",
  "5,3": "W",
};

function hexPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

function HexGrid({ reduce }: { reduce: boolean }) {
  const cells = [];
  for (let c = 0; c < HEX_COLS; c++) {
    for (let r = 0; r < HEX_ROWS; r++) {
      const cx = HEX_R + c * HEX_W;
      const cy = HEX_H / 2 + r * HEX_H + (c % 2 ? HEX_H / 2 : 0);
      const letter = LIT[`${c},${r}`];
      cells.push(
        <g key={`${c}-${r}`}>
          <polygon
            points={hexPoints(cx, cy, HEX_R - 1)}
            className={
              letter
                ? `fill-grolow-brand stroke-grolow-brand-bright/60 ${
                    reduce ? "" : "hex-glow"
                  }`
                : "fill-none stroke-white/10"
            }
            style={
              letter
                ? ({
                    filter: "drop-shadow(0 0 14px rgba(6,224,218,0.55))",
                    animationDelay: `${(c + r) * 0.35}s`,
                  } as React.CSSProperties)
                : undefined
            }
          />
          {letter && (
            <text
              x={cx}
              y={cy}
              dy="0.36em"
              textAnchor="middle"
              className={`font-display fill-black text-[22px]`}>
              {letter}
            </text>
          )}
        </g>,
      );
    }
  }

  const w = HEX_R * 2 + (HEX_COLS - 1) * HEX_W;
  const h = HEX_ROWS * HEX_H + HEX_H / 2;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-auto"
      aria-hidden="true"
      style={{
        maskImage:
          "radial-gradient(ellipse at 40% 40%, black 45%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse at 40% 40%, black 45%, transparent 80%)",
      }}>
      <style>{`
        @keyframes hex-glow { 0%,100% { opacity: 1 } 50% { opacity: .65 } }
        .hex-glow { animation: hex-glow 3.2s ease-in-out infinite; }
      `}</style>
      {cells}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Dial                                                                */
/* ------------------------------------------------------------------ */

const TICKS = 16;
const DIAL_R = 46; // % del lado del dial

/** Anillo punteado con marcas; gira con `rotate`. */
function DialRing({ rotate }: { rotate: MotionValue<number> }) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className="absolute inset-0 h-full w-full overflow-visible"
      style={{ rotate }}
      aria-hidden="true">
      <circle
        cx="50"
        cy="50"
        r={DIAL_R}
        fill="none"
        className="stroke-grolow-brand-bright/60"
        strokeWidth="0.25"
        strokeDasharray="0.6 0.9"
      />
      {Array.from({ length: TICKS }, (_, i) => (
        <line
          key={i}
          x1="50"
          x2="50"
          y1={50 - DIAL_R - 1.8}
          y2={50 - DIAL_R + 1.8}
          className="stroke-grolow-brand-bright"
          strokeWidth="0.3"
          transform={`rotate(${(360 / TICKS) * i + 11.25} 50 50)`}
        />
      ))}
      {/* Aguja: señala el servicio activo. */}
      <circle
        cx="50"
        cy={50 - DIAL_R}
        r="1.4"
        className="fill-grolow-brand-bright"
      />
    </motion.svg>
  );
}

/**
 * Posición de cada etiqueta: N, E, S, O. El dial solo se pinta en escritorio
 * (en móvil va la lista de `ChangeList`), así que las etiquetas laterales van
 * siempre fuera del anillo y ya no chocan con el logo del centro.
 */
const LABEL_POS = [
  "left-1/2 top-0 -translate-x-1/2 -translate-y-[170%]",
  "left-full top-1/2 -translate-y-1/2 translate-x-[-10px]",
  "left-1/2 top-full -translate-x-1/2 translate-y-[70%]",
  "right-full top-1/2 flex-row-reverse -translate-y-1/2 translate-x-[10px]",
];

type ChangeItem = { readonly label: string; readonly line: string };

/**
 * «Lo que va a cambiar» en móvil: lista vertical que se ilumina al hacer
 * scroll. Cada etiqueta lleva su frase debajo. Sustituye al dial fijado, que
 * en móvil costaba 260vh de scroll (2,111 px) y hacía chocar «PORTALES» e
 * «INVENTARIO» con el logo del centro.
 *
 * Se enciende el elemento que cruza la franja central de la pantalla. Solo
 * cambia el color (sin movimiento), así que no hace falta otra rama para
 * `prefers-reduced-motion`.
 */
function ChangeList({ items }: { items: readonly ChangeItem[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setLit(Number((e.target as HTMLElement).dataset.i));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    list.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <ol
      ref={listRef}
      className="relative mx-auto mt-10 max-w-sm space-y-8 border-l border-dashed border-grolow-brand-bright/40 pl-7">
      {items.map((item, i) => {
        const on = lit === i;
        return (
          <li key={item.label} data-i={i} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                on
                  ? "bg-grolow-brand-bright shadow-[0_0_14px_rgba(6,224,218,0.8)]"
                  : "bg-grolow-brand"
              }`}
            />
            <p
              className={`font-display text-2xl uppercase leading-none tracking-wide transition-colors duration-300 ${
                on ? "text-white" : "text-white/45"
              }`}>
              {item.label}
            </p>
            <p
              className={`mt-2 text-base leading-relaxed transition-colors duration-300 ${
                on ? "text-white/90" : "text-white/55"
              }`}>
              {item.line}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Hero4                                                               */
/* ------------------------------------------------------------------ */

type Geometry = {
  /** Centro y lado del logo en el hero, relativos a la parte alta del wrapper. */
  start: { x: number; y: number; size: number };
  /** Centro y lado del logo dentro del dial, relativos al viewport fijado. */
  end: { x: number; y: number; size: number };
  /** Top absoluto del wrapper, alto del hero y recorrido del dial fijado. */
  top: number;
  heroH: number;
  pinLen: number;
};

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Fracción del recorrido fijado en la que el anillo completa su vuelta. El
 * resto es una pausa quieta con el dial en su estado final (anillo a 360°,
 * aguja en el primer resultado) antes de que entren los casos.
 */
const DIAL_SPIN_END = 0.85;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** Mismo corte que `lg` de Tailwind: dial, logo viajero y 3D solo desde aquí. */
const DESKTOP_QUERY = "(min-width: 1024px)";

export default function Hero4({
  title,
  subtitle,
  ctas,
  model = "/3d/logo_3d.glb",
}: Hero4Props) {
  const reduce = useReducedMotion() ?? false;
  const lang = useLang();
  const t = COPY[lang];

  const wrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const dialSectionRef = useRef<HTMLElement>(null);
  const deskSlotRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const [measured, setGeo] = useState<Geometry | null>(null);
  const poster = model.replace(/\.glb$/, "-poster.webp");
  const [active, setActive] = useState(0);

  // En móvil no hay dial fijado ni logo que viaje: el logo es un póster
  // estático detrás del titular y el modelo 3D (three.js, ~340 KB) no se
  // descarga. Empieza en `false` para que el HTML del servidor sea el móvil.
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Medidas válidas solo en escritorio (en móvil no hay logo viajero).
  const geo = desktop ? measured : null;

  const { scrollY } = useScroll();
  useMagnetic(heroRef);

  // Medidas de layout (sin transformaciones ni scroll de por medio): se
  // recalculan al cambiar el tamaño de cualquiera de las piezas.
  useLayoutEffect(() => {
    if (!desktop) return;
    const measure = () => {
      const wrap = wrapRef.current;
      const hero = heroRef.current;
      const section = dialSectionRef.current;
      const dial = dialRef.current;
      const slot = deskSlotRef.current;
      if (!wrap || !hero || !section || !dial || !slot || !slot.offsetWidth) {
        return;
      }

      const wrapRect = wrap.getBoundingClientRect();
      const slotRect = slot.getBoundingClientRect();
      // Offsets dentro del contenedor sticky del dial (top 0 cuando está fijado).
      const sticky = dial.offsetParent as HTMLElement;
      // El dial se centra con translate(-50%, -50%), que offsetLeft/Top
      // ignoran: su offset ya ES el centro.
      const dialX = dial.offsetLeft;
      const dialY = dial.offsetTop;

      setGeo({
        start: {
          x: slotRect.left - wrapRect.left + slotRect.width / 2,
          y: slotRect.top - wrapRect.top + slotRect.height / 2,
          size: slotRect.width,
        },
        end: {
          x: dialX,
          y: dialY,
          size: dial.offsetWidth * 0.42,
        },
        top: wrapRect.top + window.scrollY,
        heroH: hero.offsetHeight,
        pinLen: Math.max(1, section.offsetHeight - sticky.offsetHeight),
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    [wrapRef, heroRef, dialSectionRef, dialRef, deskSlotRef].forEach(
      (r) => r.current && ro.observe(r.current),
    );
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [desktop]);

  /** 0 → 1 mientras el logo viaja del hero al dial. */
  const travel = useTransform(scrollY, (y) =>
    geo ? ease(clamp01((y - geo.top) / geo.heroH)) : 0,
  );
  /** 0 → 1 mientras el dial está fijado. */
  const pin = useTransform(scrollY, (y) =>
    geo ? clamp01((y - geo.top - geo.heroH) / geo.pinLen) : 0,
  );

  const size = geo?.start.size ?? 0;
  const logoX = useTransform(travel, (p) =>
    geo ? lerp(geo.start.x, geo.end.x, p) - size / 2 : 0,
  );
  const logoY = useTransform(travel, (p) =>
    geo ? lerp(geo.start.y, geo.end.y, p) - size / 2 : 0,
  );
  const logoScale = useTransform(travel, (p) =>
    geo ? lerp(1, geo.end.size / geo.start.size, p) : 1,
  );
  const spin = useTransform(pin, (p) => clamp01(p / DIAL_SPIN_END));
  const ringRotate = useTransform(spin, (p) => (reduce ? 0 : p * 360));

  // La aguja arranca arriba (N) y da una vuelta: cada cuarto enciende un
  // resultado, y con él cambia la frase de debajo.
  useMotionValueEvent(spin, "change", (p) => {
    setActive(Math.round(p * 4) % 4);
  });

  const resolvedTitle =
    title ??
    t.lines.map((line, i) => (
      // Máscara: la línea recorta a su hijo, que entra desde abajo (CSS en
      // home-theme.css, solo transform). El texto es real desde el primer
      // pintado, que es lo que mide el LCP.
      <span key={line} className="hero-line block">
        <span
          className={`hero-line__inner inline-block ${
            ACCENT_LINES.has(i) ? "text-grolow-brand-bright" : ""
          }`}
          style={{ "--line": i } as React.CSSProperties}>
          {line}
          {/* Cursor de escritura, como quien está tecleando un WhatsApp.
              Solo escritorio y solo decoración. */}
          {i === t.lines.length - 1 && (
            <span aria-hidden="true" className="hero-caret hidden lg:inline-block" />
          )}
        </span>
      </span>
    ));
  const resolvedSubtitle = subtitle ?? t.subtitle;
  const resolvedCtas =
    ctas ??
    t.ctas.map((cta) => {
      const route = CTA_ROUTES[cta.href];
      return { ...cta, href: route ? pathFor(route, lang)! : cta.href };
    });

  return (
    <div
      ref={wrapRef}
      // Superficie oscura (hero + reloj): al pasar por detrás del header,
      // este cambia a sus tonos claros (ver useHeaderTrigger).
      data-header-trigger="true"
      className="relative w-full overflow-x-clip bg-black text-white">
      {/* ---------- Línea central: cruza hero y dial ---------- */}
      <div
        id="hero-center-line"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/10"
        aria-hidden="true"
      />

      {/* ================= HERO ================= */}
      <section
        ref={heroRef}
        className="relative min-h-svh w-full overflow-hidden lg:min-h-screen">
        {/* ---------- Hexágonos (esquina inferior derecha) ---------- */}
        <div
          className="pointer-events-none absolute bottom-[4%] right-[3%] hidden w-[22vw] max-w-sm lg:block"
          aria-hidden="true">
          <HexGrid reduce={reduce} />
        </div>

        {/* En móvil todo el bloque —etiqueta, titular, subtítulo y botón
            principal— cabe en 812 px: sin hueco de 250 px para el logo. */}
        <div className="relative z-10 mx-auto grid min-h-svh w-full max-w-7xl grid-cols-1 content-center gap-6 px-6 pb-8 pt-20 lg:min-h-screen lg:max-w-none lg:grid-cols-2 lg:content-stretch lg:gap-0 lg:px-0 lg:pb-24 lg:pt-36">
          {/* ---------- Columna izquierda: rótulo ---------- */}
          {/* `@container`: el h1 mide su tamaño contra el ancho de esta
              columna (100cqi), no contra el de la pantalla. */}
          <div className="@container relative flex flex-col items-start lg:items-end lg:justify-center lg:pl-[4vw] lg:pr-[3vw]">
            {/* Logo en móvil: pequeño y detrás del titular, con baja
                opacidad. Es el mismo póster del 3D, sin three.js. */}
            <div
              className="pointer-events-none absolute -right-3 top-8 aspect-square w-[min(48vw,200px)] opacity-25 lg:hidden"
              aria-hidden="true">
              <SlotPoster src={poster} hidden={false} />
            </div>

            {/* Etiqueta SEO: carga «diseño y desarrollo web» y la ciudad, que
                el titular ya no lleva. */}
            <p className="relative mb-4 max-w-[34ch] font-mono text-xs uppercase leading-relaxed tracking-widest text-white/70 lg:mb-6 lg:text-right">
              {t.eyebrow}
            </p>

            {/* Tamaño = lo que permita el ancho (la línea más larga llena la
                columna) o el alto, lo que sea menor: en móvil el rótulo no
                pasa del 60% de la pantalla; en escritorio, de lo que queda
                bajo el header. 3.44 = 4 líneas × leading 0.86. */}
            <h1
              lang={lang}
              className={`relative font-h1 w-full whitespace-nowrap uppercase leading-[0.86] tracking-tight text-white text-left lg:text-right [--cap:calc(60svh_/_3.44)] lg:[--cap:calc((100svh_-_13rem)_/_3.44)]`}
              style={
                {
                  "--fit": TITLE_FIT[lang],
                  fontSize: "min(calc(100cqi / var(--fit)), var(--cap))",
                } as React.CSSProperties
              }>
              {resolvedTitle}
            </h1>
          </div>

          {/* ---------- Columna derecha: logo + texto + CTAs ---------- */}
          <div className="flex flex-col lg:justify-center lg:pl-[4vw] lg:pr-[5vw]">
            {/* Hueco del logo en desktop (lo ocupa la capa sticky). Vive aquí
                y no sobre la línea central para dejarle al rótulo toda la
                mitad izquierda. */}
            <div
              ref={deskSlotRef}
              className="relative mb-10 hidden aspect-square w-[min(30vh,15vw)] lg:block"
              aria-hidden="true">
              <SlotPoster src={poster} hidden={!!geo} />
            </div>

            <p className="max-w-md text-[clamp(1rem,4.2vw,1.25rem)] font-light leading-relaxed text-white/80">
              {resolvedSubtitle}
            </p>

            {/* Móvil: los dos a ancho completo, uno debajo del otro. */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start lg:mt-8">
              {resolvedCtas.map((cta) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  data-float-avoid
                  className={
                    cta.variant === "solid"
                      ? "magnetic group inline-flex min-h-12 w-full items-center justify-center gap-4 bg-grolow-brand-bright px-5 py-4 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-white sm:w-auto sm:px-7 sm:tracking-[0.18em] whitespace-nowrap"
                      : "magnetic group inline-flex min-h-12 w-full items-center justify-center gap-4 border border-white/25 px-5 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-white sm:w-auto sm:px-7 sm:tracking-[0.18em] whitespace-nowrap"
                  }>
                  {cta.label}
                  <span className="transition-transform group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= LO QUE VA A CAMBIAR · móvil ================= */}
      <section
        id="lo-que-va-a-cambiar"
        className="relative w-full px-6 py-14 lg:hidden">
        <h2 className="font-display text-center uppercase leading-[0.95] tracking-tight text-white text-[clamp(2.5rem,12vw,4rem)]">
          <span className="block">{t.dialTitleA}</span>
          <Accent>
            <span className="block">{t.dialTitleB}</span>
          </Accent>
        </h2>
        <ChangeList items={t.services} />
      </section>

      {/* ================= DIAL · escritorio ================= */}
      {/* El alto extra es el recorrido de scroll durante el que el dial se
          queda fijado y el anillo da su vuelta. */}
      <section
        ref={dialSectionRef}
        className="relative hidden h-[260vh] w-full lg:block">
        <div
          id="lo-que-hacemos-bien"
          className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Línea horizontal del punto de mira */}
          <div
            className="absolute inset-x-0 top-[50%] h-px bg-white/10"
            aria-hidden="true"
          />

          <h2
            className={`font-display absolute inset-x-0 top-[7%] text-center uppercase leading-none tracking-tight text-white text-[clamp(2.5rem,10vw,6rem)]`}>
            {t.dialTitleA} <Accent>{t.dialTitleB}</Accent>
          </h2>

          <div
            ref={dialRef}
            className="absolute left-1/2 top-[50%] aspect-square w-[min(72vw,48vh,520px)] -translate-x-1/2 -translate-y-1/2">
            <DialRing rotate={ringRotate} />

            <ul>
              {t.services.map((s, i) => (
                <li
                  key={s.label}
                  className={`font-display absolute flex items-center gap-2 whitespace-nowrap uppercase leading-none tracking-wide transition-colors duration-300 text-[clamp(0.95rem,3.8vw,1.75rem)] ${LABEL_POS[i]} ${
                    active === i ? "text-white" : "text-white/40"
                  }`}>
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 ${
                      active === i
                        ? "bg-grolow-brand-bright shadow-[0_0_14px_rgba(6,224,218,0.8)]"
                        : "bg-grolow-brand"
                    }`}
                  />
                  {s.label}
                </li>
              ))}
            </ul>
          </div>

          {/* La frase del resultado activo: cambia con un fundido cada vez
              que la aguja llega a una etiqueta. Las cuatro están en el DOM
              (apiladas en la misma celda), así que el texto es rastreable y
              el cambio es solo de opacidad. */}
          <div className="absolute inset-x-0 bottom-[6vh] grid place-items-center px-6">
            {t.services.map((s, i) => (
              <p
                key={s.label}
                aria-hidden={active !== i}
                className={`col-start-1 row-start-1 max-w-xl text-center text-lg leading-relaxed text-white/85 transition-opacity duration-500 motion-reduce:transition-none ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}>
                {s.line}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LOGO (capa sticky sobre hero + dial) ================= */}
      {/* Solo escritorio. Sin aria-hidden: dentro está el <model-viewer>, que
          es enfocable (ver Logo3D). El póster ya va oculto por su cuenta. */}
      {desktop && (
        <div className="pointer-events-none absolute inset-0 z-20">
          <div className="sticky top-0 h-screen w-full">
            <motion.div
              className="pointer-events-auto absolute left-0 top-0"
              style={{
                width: size,
                height: size,
                x: logoX,
                y: logoY,
                scale: logoScale,
                opacity: geo ? 1 : 0,
              }}>
              <Logo3D src={model} reduce={reduce} scroll={scrollY} />
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
