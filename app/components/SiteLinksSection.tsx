import Link from "next/link";
import { pathFor, type Lang, type RouteId } from "@/app/lib/i18n";
import Arrow from "@/app/components/Arrow";

/**
 * Enlaces de la portada hacia las páginas de servicio y de segmento.
 *
 * El anchor text describe el destino en lugar de decir «ver más»: es lo que
 * usan los buscadores para entender de qué trata la página enlazada, y es la
 * única señal interna que tenemos para repartir autoridad desde la portada.
 */
type Entry = {
  to: RouteId;
  label: Record<Lang, string>;
  blurb: Record<Lang, string>;
  /** Descripción de la portada: habla de resultado. 65 caracteres máximo
   *  (2 líneas en la columna de 259 px, la tarjeta no cambia de altura). */
  homeBlurb?: Record<Lang, string>;
};

const SERVICES: Entry[] = [
  {
    to: "desarrolloWeb",
    label: { es: "Desarrollo web a medida", en: "Custom web development" },
    blurb: {
      es: "Sitios programados desde cero, sin plantillas ni constructores.",
      en: "Sites written from scratch, no templates and no builders.",
    },
    homeBlurb: {
      es: "Una web hecha para cómo vendes tú, no para una plantilla.",
      en: "A website built for how you sell, not for a template.",
    },
  },
  {
    to: "disenoWeb",
    label: { es: "Diseño web en Santo Domingo", en: "Web design in Santo Domingo" },
    blurb: {
      es: "Diseño y código en el mismo equipo, pensado para móvil primero.",
      en: "Design and code in the same hands, built mobile-first.",
    },
    homeBlurb: {
      es: "Diseño que lleva a tu cliente al botón de compra.",
      en: "Design that leads your customer to the buy button.",
    },
  },
  {
    to: "software",
    label: {
      es: "Desarrollo de software a medida",
      en: "Custom software development",
    },
    blurb: {
      es: "Paneles internos, reservas, inventario e integraciones.",
      en: "Internal dashboards, bookings, inventory and integrations.",
    },
    homeBlurb: {
      es: "Pedidos, citas e inventario sin hojas ni mensajes sueltos.",
      en: "Orders, bookings and stock with no spreadsheets or stray texts.",
    },
  },
  {
    to: "tiendaWhatsapp",
    label: {
      es: "Tienda en línea con pedidos por WhatsApp",
      en: "Online store with WhatsApp ordering",
    },
    blurb: {
      es: "Tu catálogo en un enlace y los pedidos armados en tu WhatsApp.",
      en: "Your catalog in one link and orders assembled on your WhatsApp.",
    },
  },
  {
    to: "apps",
    label: { es: "Aplicaciones móviles", en: "Mobile apps" },
    blurb: {
      es: "Android e iPhone desde una sola base de código.",
      en: "Android and iPhone from a single codebase.",
    },
    homeBlurb: {
      es: "Tu negocio en el teléfono de tus clientes, Android y iPhone.",
      en: "Your business on your customers' phones, Android and iPhone.",
    },
  },
];

const SEGMENTS: Entry[] = [
  {
    to: "empresas",
    label: { es: "Sitios web para empresas", en: "Websites for companies" },
    blurb: {
      es: "Para empresas con operación y equipo cuyo sitio se quedó atrás.",
      en: "For companies with a real operation whose site fell behind.",
    },
  },
  {
    to: "consultores",
    label: {
      es: "Sitios web para consultoras",
      en: "Websites for consultancies",
    },
    blurb: {
      es: "Para quien vende criterio y necesita que lo tomen en serio antes de la llamada.",
      en: "For people selling judgment who need credibility before the call.",
    },
  },
  {
    to: "creadores",
    label: { es: "Sitios web para creadores", en: "Websites for creators" },
    blurb: {
      es: "Para creadores que ya venden cursos, membresías o productos digitales.",
      en: "For creators already selling courses, memberships or digital products.",
    },
  },
];

/**
 * «¿Te pasa esto?» (portada): el visitante se reconoce en el problema, y cada
 * tarjeta termina en el enlace a la solución. Sustituye a «Para quién lo
 * construimos» (empresas, consultoras y creadores), que no coincidía con el
 * cliente ideal: negocio establecido, catálogo grande, ventas por WhatsApp y
 * equipo que atiende. Las páginas de segmento siguen enlazadas desde el pie.
 */
type Problem = {
  to: RouteId;
  title: Record<Lang, string>;
  /** 80 caracteres como máximo. */
  text: Record<Lang, string>;
  link: Record<Lang, string>;
};

const PROBLEMS: Problem[] = [
  {
    to: "tiendaWhatsapp",
    title: {
      es: "Te preguntan el precio todo el día",
      en: "People ask for prices all day",
    },
    text: {
      es: "Tu equipo pasa el día copiando precios y fotos en WhatsApp.",
      en: "Your team spends the day copying prices and photos into WhatsApp.",
    },
    link: {
      es: "Tienda con pedidos por WhatsApp",
      en: "Store with WhatsApp ordering",
    },
  },
  {
    to: "desarrolloWeb",
    title: {
      es: "Tu catálogo no cabe en un PDF",
      en: "Your catalog doesn't fit in a PDF",
    },
    text: {
      es: "Cientos de productos, y el cliente se pierde antes de elegir.",
      en: "Hundreds of products, and customers get lost before choosing.",
    },
    link: { es: "Desarrollo web a medida", en: "Custom web development" },
  },
  {
    to: "empresas",
    title: { es: "Tu web se quedó atrás", en: "Your website fell behind" },
    text: {
      es: "Tu negocio creció y tu web todavía parece la de cuando empezaste.",
      en: "Your business grew and your site still looks like day one.",
    },
    link: { es: "Sitios web para empresas", en: "Websites for companies" },
  },
];

const COPY = {
  es: {
    servicesTitle: "Lo que construimos",
    homeServicesTitle: "Cómo lo logramos",
    segmentsTitle: "Para quién lo construimos",
    problemsTitle: "¿Te pasa esto?",
    prices: "Cuánto cuesta una página web en República Dominicana",
    cases: "Casos de éxito con proyectos que puedes abrir y revisar",
    blog: "Artículos sobre precios y tecnología en el mercado dominicano",
  },
  en: {
    servicesTitle: "What we build",
    homeServicesTitle: "How we make it happen",
    segmentsTitle: "Who we build it for",
    problemsTitle: "Does this sound familiar?",
    prices: "What a website costs in the Dominican Republic",
    cases: "Case studies you can open and inspect yourself",
    blog: "Articles on pricing and technology in the Dominican market",
  },
} as const;

/**
 * Tarjeta de enlace.
 *
 * El enlace envuelve la tarjeta entera, no solo el título: además de leerse
 * mejor, resuelve de paso el problema de área táctil que traía la lista
 * anterior, donde el objetivo eran 16px de alto de texto. Aquí el objetivo es
 * la tarjeta completa, muy por encima de los 44×44 recomendados.
 *
 * El `<a>` ES la tarjeta, así que `focus-visible` va sobre él y el borde
 * completo marca el foco de teclado — no hace falta `focus-within`.
 */
function LinkCards({
  entries,
  lang,
  home = false,
}: {
  entries: Entry[];
  lang: Lang;
  home?: boolean;
}) {
  return (
    <ul
      className={
        home
          ? // Móvil: carrusel horizontal con la siguiente tarjeta asomando
            // por el borde; la sección ocupa una pantalla en vez de cinco
            // tarjetas apiladas. Desde `sm`, la rejilla de siempre.
            "-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
          : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      }>
      {entries.map((entry, i) => (
        <li
          key={entry.to}
          className={`rise-in ${home ? "w-[80%] shrink-0 snap-start sm:w-auto" : ""}`}
          style={{ animationDelay: `${i * 70}ms` }}>
          <Link
            href={pathFor(entry.to, lang)!}
            className={`group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-xl border border-grolow-light/12 bg-grolow-card p-5 transition-[border-color,box-shadow] duration-300 focus-visible:border-grolow-cream md:p-6 ${
              home
                ? "hover:border-grolow-cream hover:shadow-[0_0_24px_-6px_var(--color-grolow-cream)]"
                : "hover:border-grolow-cream/50"
            }`}>
            {/* Filo de color que solo aparece al apuntar: da la señal de
                interacción sin mover la tarjeta ni pedir una sombra. */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-grolow-cream transition-transform duration-300 group-hover:scale-x-100"
            />
            <div>
              <h3 className="font-display text-base font-black uppercase leading-tight tracking-tight text-grolow-light md:text-lg">
                {entry.label[lang]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-grolow-light/75">
                {(home && entry.homeBlurb ? entry.homeBlurb : entry.blurb)[lang]}
              </p>
            </div>
            <span
              aria-hidden="true"
              className={`text-lg font-bold text-grolow-cream transition-transform duration-300 ${
                home ? "group-hover:translate-x-2" : "group-hover:translate-x-1"
              }`}>
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Tarjetas de «¿Te pasa esto?»: problema arriba, enlace a la solución abajo. */
function ProblemCards({ lang }: { lang: Lang }) {
  return (
    <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
      {PROBLEMS.map((p) => (
        <li
          key={p.to + p.title.es}
          className="flex flex-col rounded-xl border border-grolow-light/12 bg-grolow-card p-5 md:p-6">
          <h3 className="font-display text-lg font-black uppercase leading-tight tracking-tight text-grolow-light md:text-xl">
            {p.title[lang]}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-grolow-light/80">
            {p.text[lang]}
          </p>
          <Link
            href={pathFor(p.to, lang)!}
            className="group mt-2 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-grolow-cream underline-offset-4 hover:underline">
            {p.link[lang]}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SiteLinksSection({
  lang,
  home = false,
}: {
  lang: Lang;
  /** Portada: «Cómo lo logramos» con descripciones de resultado y
   *  «¿Te pasa esto?» en lugar de los segmentos. */
  home?: boolean;
}) {
  const c = COPY[lang];

  return (
    <section className="max-w-6xl mx-auto w-full px-6 md:px-8 py-14 md:py-24">
      <h2 className="font-display text-2xl md:text-4xl font-black uppercase text-grolow-light tracking-tight mb-8">
        {home ? c.homeServicesTitle : c.servicesTitle}
      </h2>
      <LinkCards entries={SERVICES} lang={lang} home={home} />

      <h2 className="font-display text-2xl md:text-4xl font-black uppercase text-grolow-light tracking-tight mt-14 md:mt-20 mb-6 md:mb-8">
        {home ? c.problemsTitle : c.segmentsTitle}
      </h2>
      {home ? <ProblemCards lang={lang} /> : <LinkCards entries={SEGMENTS} lang={lang} />}

      <div className="mt-12 flex flex-col">
        <Link
          href={pathFor("precios", lang)!}
          className="inline-block py-2.5 text-grolow-cream font-semibold underline underline-offset-4 hover:text-grolow-accent transition-colors">
          {c.prices}
        </Link>
        <Link
          href={pathFor("casos", lang)!}
          className="inline-block py-2.5 text-grolow-cream font-semibold underline underline-offset-4 hover:text-grolow-accent transition-colors">
          {c.cases}
        </Link>
        {/* El blog existe en los dos idiomas: cada versión enlaza al suyo. */}
        <Link
          href={pathFor("blog", lang) ?? pathFor("blog", "es")!}
          className="inline-block py-2.5 text-grolow-cream font-semibold underline underline-offset-4 hover:text-grolow-accent transition-colors">
          {c.blog}
        </Link>
      </div>
    </section>
  );
}
