import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import WhatsAppLink from "@/app/components/WhatsAppLink";
import { pathFor, type Lang } from "@/app/lib/i18n";

/**
 * /es/catalogos-online — página para mandar a un cliente que pregunta «¿y eso
 * del catálogo qué es?». Explica el problema, qué es un catálogo online, para
 * qué sirve, qué negocios le sacan provecho y lo enseña funcionando en casos
 * reales de Grolow.
 *
 * Es explicativa, no una landing de venta: el precio vive en /precios y el
 * servicio en /tienda-online-whatsapp. Aquí se enlazan, no se repiten.
 *
 * Misma regla que `case-studies.ts`: ninguna cifra que no se haya medido en
 * ese cliente. Lo que se cuenta es verificable abriendo cada sitio.
 *
 * Solo en español: el público son clientes de República Dominicana.
 */

const WHATSAPP_MESSAGE =
  "Hola, vi la página de catálogos online de Grolow. Vendo [producto] y quiero saber si un catálogo me sirve.";

/* ------------------------------------------------------------------ */
/* Contenido                                                           */
/* ------------------------------------------------------------------ */

/** El ida y vuelta que un catálogo elimina. Se pinta como un chat. */
const CHAT: { from: "cliente" | "negocio"; text?: string; photos?: number }[] = [
  { from: "cliente", text: "Hola, ¿qué tienes disponible?" },
  { from: "negocio", photos: 4 },
  { from: "cliente", text: "¿Y el precio del segundo?" },
  { from: "negocio", text: "RD$2,500" },
  { from: "cliente", text: "¿Tienes otro parecido pero más barato?" },
  { from: "negocio", text: "Déjame buscar…", photos: 2 },
  { from: "cliente", text: "Ok, déjame pensarlo" },
];

const BEFORE_AFTER = [
  {
    before: "Mandas fotos y precios uno por uno a cada cliente que pregunta.",
    after: "Mandas un enlace y el cliente ve todo el inventario solo.",
  },
  {
    before: "El pedido se arma a lo largo de veinte mensajes y algo se escapa.",
    after: "El pedido llega a tu WhatsApp ya escrito: producto, cantidad y total.",
  },
  {
    before: "Lo que publicaste hace dos semanas ya nadie lo ve en el feed.",
    after: "Todos tus productos están siempre ahí, ordenados por categoría.",
  },
  {
    before: "Fuera de horario nadie contesta y el cliente se enfría.",
    after: "El catálogo atiende a las 11 de la noche y el pedido te espera.",
  },
  {
    before: "Una captura reenviada diez veces no se ve profesional.",
    after: "Tu marca se ve como una tienda de verdad, con tu propio dominio.",
  },
];

const USES = [
  {
    title: "Responder menos lo mismo",
    text: "La pregunta «¿qué tienes y a cuánto?» se contesta con un enlace. Tú hablas con el cliente cuando ya sabe lo que quiere.",
  },
  {
    title: "Recibir pedidos ordenados",
    text: "El cliente arma su pedido en el catálogo y lo envía por WhatsApp. Te llega en un solo mensaje, listo para confirmar.",
  },
  {
    title: "Vender a cualquier hora",
    text: "El catálogo está abierto 24/7. Quien entra de madrugada ve los productos, elige y deja el pedido hecho.",
  },
  {
    title: "Mostrar todo, no solo lo último",
    text: "Instagram entierra lo que publicaste ayer. El catálogo enseña el inventario completo, con categorías y filtros.",
  },
  {
    title: "Actualizar al momento",
    text: "Cambia un precio o marca algo como agotado y el cambio se ve enseguida, sin avisarle a nadie.",
  },
  {
    title: "Un solo enlace para todo",
    text: "El mismo enlace va en tu bio de Instagram, en tu estado de WhatsApp, en tus anuncios y en tu tarjeta.",
  },
];

/** Qué es y qué no es: lo que el cliente suele confundir. */
const NOT_THIS = [
  {
    title: "No es un PDF",
    text: "Un PDF se queda viejo el día que cambias un precio y hay que volver a mandarlo. El catálogo online se actualiza en un solo lugar.",
  },
  {
    title: "No es tu feed de Instagram",
    text: "El feed sirve para que te descubran. El catálogo sirve para que el que ya te descubrió encuentre y pida rápido.",
  },
  {
    title: "No es el catálogo de WhatsApp Business",
    text: "Ese catálogo vive dentro de la app y tiene límites de diseño y orden. Un catálogo online es tu propia página, con tu marca y tu dominio.",
  },
  {
    title: "No necesita pago con tarjeta",
    text: "El cierre sigue siendo por WhatsApp: coordinas entrega y cobras por transferencia o efectivo, como ya lo haces.",
  },
];

/** Negocios donde un catálogo rinde de verdad, con el porqué. */
const BUSINESSES = [
  {
    emoji: "🧴",
    name: "Perfumerías",
    why: "Cientos de fragancias que el cliente quiere comparar por marca, familia o precio. Es el caso de La Perfum RD.",
  },
  {
    emoji: "👗",
    name: "Boutiques y ropa",
    why: "Mucha variedad que rota rápido. Tallas, colores y lo nuevo de la semana en un mismo enlace.",
  },
  {
    emoji: "💄",
    name: "Cosméticos y skincare",
    why: "El cliente vuelve a pedir lo mismo. Con el catálogo lo encuentra solo y repite sin preguntar.",
  },
  {
    emoji: "🎂",
    name: "Repostería y comida por encargo",
    why: "Menú, sabores, tamaños y precios claros. El pedido llega con todo lo que necesitas para prepararlo.",
  },
  {
    emoji: "🔧",
    name: "Repuestos, ferreterías y piezas",
    why: "Inventarios grandes donde el cliente busca algo concreto. Con categorías y buscador lo encuentra sin llamarte.",
  },
  {
    emoji: "📦",
    name: "Distribuidores y mayoristas",
    why: "Tu lista de precios siempre al día para revendedores, en vez de una hoja que se reenvía desactualizada.",
  },
  {
    emoji: "💍",
    name: "Joyería y accesorios",
    why: "Productos que se venden por cómo se ven. Una buena vitrina justifica el precio mejor que una foto suelta.",
  },
  {
    emoji: "🎁",
    name: "Regalos y detalles",
    why: "El cliente llega sin saber qué quiere. Recorrer el catálogo por ocasión o precio le ayuda a decidir.",
  },
];

const SIGNALS = [
  "Te preguntan «¿qué tienes?» o «¿a cuánto?» varias veces al día.",
  "Tienes más de 15 o 20 productos y sigues mandando fotos sueltas.",
  "Vendes por Instagram o WhatsApp y los pedidos se te enredan en el chat.",
  "Tus clientes repiten compra y cada vez te preguntan lo mismo.",
  "Haces anuncios y no tienes a dónde mandar a la gente.",
];

const NOT_FOR = [
  {
    title: "Vendes muy pocos productos",
    text: "Con tres o cuatro productos, una buena publicación fijada o una página sencilla puede ser suficiente.",
  },
  {
    title: "Vendes servicios con cita",
    text: "Una clínica o un salón no necesita catálogo, necesita agenda. Es otra herramienta.",
  },
  {
    title: "Nadie te pregunta todavía",
    text: "El catálogo ordena la demanda que ya tienes. Si aún no hay clientes preguntando, primero hay que conseguir esa demanda.",
  },
];

/** Cómo lo vive el cliente final, en tres pasos. */
const FLOW = [
  {
    num: "01",
    title: "Entra al enlace",
    text: "Desde tu bio, tu estado o un anuncio. Ve todos tus productos con foto, precio y categoría.",
  },
  {
    num: "02",
    title: "Elige lo que quiere",
    text: "Filtra, compara y añade lo que le gusta, con la cantidad. Sin registrarse ni crear cuenta.",
  },
  {
    num: "03",
    title: "Te escribe con el pedido armado",
    text: "Toca «Pedir por WhatsApp» y te llega un mensaje con cada producto, la cantidad y el total. Tú solo confirmas.",
  },
];

/** Otros catálogos hechos por Grolow. Datos de `ProjectsSection`. */
const OTHER_EXAMPLES = [
  {
    name: "Aroma Caribeño",
    kind: "Perfumes árabes y de nicho",
    text: "Catálogo con compra directa por WhatsApp e identidad visual propia, en vez de productos perdidos en el feed.",
    image: "/projects/aromacaribenio.webp",
    url: "https://aromacaribenio.vercel.app/",
  },
  {
    name: "Delicias Marijo",
    kind: "Comida y repostería",
    text: "Productos presentados con precios visibles y pedidos por un canal ordenado, en lugar de mensajes sueltos.",
    image: "/projects/deliscias-marijo.webp",
    url: "https://deliscias-marijo.vercel.app/",
  },
  {
    name: "Hellen's Cute Kids",
    kind: "Ropa infantil con red de distribuidoras",
    text: "El cliente elige su zona y el pedido va directo a la distribuidora que le corresponde, por WhatsApp.",
    image: "/projects/hellenscute.webp",
    url: "https://hellenscute.com/",
  },
];

const FAQ = [
  {
    q: "¿Mis clientes tienen que descargar algo?",
    a: "No. Es una página web normal: abren el enlace desde el teléfono y listo. Sin app, sin registro y sin contraseñas.",
  },
  {
    q: "¿Me cobran comisión por cada venta?",
    a: "No. El pedido va directo del catálogo a tu WhatsApp. No hay pasarela en medio ni nadie que se quede un porcentaje de lo que vendes.",
  },
  {
    q: "¿Puedo cambiar precios y productos después?",
    a: "Sí. Los precios, fotos y existencias cambian cuando lo necesites, y marcar algo como agotado es inmediato.",
  },
  {
    q: "¿Qué necesito para empezar?",
    a: "Tus productos con foto, nombre y precio, aunque estén desordenados en el teléfono. Si tienes logo, mejor; si no, se trabaja con lo que haya.",
  },
  {
    q: "¿Sirve si tengo pocos productos?",
    a: "Depende. Desde unos 15 o 20 productos el catálogo ya te ahorra tiempo. Con menos, a veces basta con algo más sencillo, y te lo decimos con honestidad.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Depende sobre todo del tamaño del inventario: no es lo mismo un catálogo de 30 productos que uno de 800. En la página de precios están los rangos, o escríbenos y te damos un precio cerrado.",
  },
];

/* ------------------------------------------------------------------ */
/* Piezas                                                              */
/* ------------------------------------------------------------------ */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-grolow-cream">
      {children}
    </p>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 font-serif font-black text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.1] tracking-tight text-neutral-900">
      {children}
    </h2>
  );
}

function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-24 ${className}`}>
      <div className="max-w-6xl mx-auto w-full px-4 md:px-8">{children}</div>
    </section>
  );
}

const BTN_SOLID =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-grolow-cream px-6 py-3 text-sm font-bold text-white hover:bg-neutral-900 transition-colors";
const BTN_OUTLINE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-neutral-300 px-6 py-3 text-sm font-bold text-neutral-900 hover:border-neutral-900 transition-colors";

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function CatalogosOnlinePage({ lang }: { lang: Lang }) {
  const casoHref = pathFor("casoLaperfum", lang);
  const preciosHref = pathFor("precios", lang);
  const servicioHref = pathFor("tiendaWhatsapp", lang);

  return (
    <main className="w-full bg-white text-neutral-900">
      <Breadcrumbs routeId="catalogosOnline" lang={lang} />

      {/* ── Hero ── */}
      <header className="max-w-6xl mx-auto w-full px-4 md:px-8 pt-4 md:pt-8 pb-16 md:pb-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <Eyebrow>Guía rápida · Catálogos online</Eyebrow>
            <h1 className="mt-3 font-serif font-black text-[clamp(2.1rem,5vw,3.8rem)] leading-[1.05] tracking-tight text-neutral-900">
              Tu negocio entero{" "}
              <span className="text-grolow-cream">en un solo enlace.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-neutral-700 leading-relaxed max-w-xl">
              Un catálogo online es una página con todos tus productos, sus
              fotos y sus precios. Tu cliente entra, elige y te escribe por
              WhatsApp con el pedido ya armado. Aquí te explico qué problema
              resuelve, para qué sirve y si a tu negocio le conviene.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ejemplo" className={BTN_SOLID}>
                Ver un catálogo real
                <span aria-hidden="true">↓</span>
              </a>
              <a href="#que-es" className={BTN_OUTLINE}>
                ¿Qué es exactamente?
              </a>
            </div>
          </div>

          {/* El problema en una imagen: el chat que todos conocen. */}
          <figure
            aria-label="Ejemplo de conversación de venta sin catálogo"
            className="relative mx-auto w-full max-w-sm rounded-[2rem] border border-neutral-200 bg-[#ECE5DD] p-4 shadow-xl">
            <div className="flex items-center gap-3 rounded-2xl bg-[#075E54] px-4 py-3 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 text-sm font-bold">
                TN
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold">Tu negocio</p>
                <p className="text-[11px] text-white/75">escribiendo…</p>
              </div>
            </div>
            <ul className="mt-4 space-y-2">
              {CHAT.map((m, i) => (
                <li
                  key={i}
                  className={`flex ${m.from === "negocio" ? "justify-end" : "justify-start"}`}>
                  <span
                    className={`max-w-[80%] rounded-xl px-3 py-2 text-sm shadow-sm ${
                      m.from === "negocio"
                        ? "bg-[#DCF8C6] text-neutral-900"
                        : "bg-white text-neutral-900"
                    }`}>
                    {m.text}
                    {m.photos && (
                      <span
                        aria-label={`${m.photos} fotos`}
                        className={`flex gap-1 ${m.text ? "mt-1.5" : ""}`}>
                        {Array.from({ length: m.photos }, (_, j) => (
                          <span
                            key={j}
                            className="h-10 w-10 rounded-md bg-linear-to-br from-neutral-300 to-neutral-400"
                          />
                        ))}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <figcaption className="mt-4 text-center text-xs font-semibold text-neutral-600">
              Diez minutos de chat… y no hubo venta.
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── El problema ── */}
      <Section className="bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-3xl">
          <Eyebrow>El problema</Eyebrow>
          <H2>Vender por WhatsApp sin catálogo te come el día.</H2>
          <div className="mt-6 space-y-4 text-[1.0625rem] text-neutral-700 leading-relaxed">
            <p>
              La mayoría de negocios en República Dominicana venden por
              Instagram y WhatsApp. Funciona, pero tiene un costo que no
              aparece en ninguna cuenta: el tiempo. Cada cliente nuevo pregunta
              lo mismo, y cada respuesta es buscar la foto otra vez y escribir
              el precio otra vez.
            </p>
            <p>
              Y mientras tanto, el pedido se va armando a pedazos: un producto
              arriba, la cantidad más abajo, la dirección en otro mensaje. Algo
              siempre se escapa, y el cliente que tenía que esperar respuesta
              muchas veces se va con otro.
            </p>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div className="grid grid-cols-2 bg-neutral-900 text-white text-xs md:text-sm font-bold uppercase tracking-wider">
            <p className="px-4 md:px-6 py-4">Sin catálogo</p>
            <p className="px-4 md:px-6 py-4 bg-grolow-cream">Con catálogo</p>
          </div>
          <ul className="divide-y divide-neutral-200">
            {BEFORE_AFTER.map((row) => (
              <li key={row.before} className="grid grid-cols-2">
                <p className="px-4 md:px-6 py-4 text-sm md:text-base text-neutral-500 leading-relaxed">
                  <span aria-hidden="true" className="mr-2 text-red-500">✕</span>
                  {row.before}
                </p>
                <p className="px-4 md:px-6 py-4 text-sm md:text-base text-neutral-900 font-medium leading-relaxed bg-grolow-cream/5">
                  <span aria-hidden="true" className="mr-2 text-grolow-cream">✓</span>
                  {row.after}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Qué es ── */}
      <Section id="que-es">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Eyebrow>¿Qué es un catálogo online?</Eyebrow>
            <H2>Una vitrina digital que toma pedidos por ti.</H2>
            <div className="mt-6 space-y-4 text-[1.0625rem] text-neutral-700 leading-relaxed">
              <p>
                Es una página web, con tu marca y tu propio dominio, donde
                están todos tus productos ordenados por categorías: foto,
                nombre, descripción y precio.
              </p>
              <p>
                El cliente la recorre desde el teléfono, añade lo que quiere
                y toca un botón. Ese botón abre tu WhatsApp con un mensaje ya
                escrito que dice qué quiere, cuántos y cuánto suma. Tú solo
                confirmas, coordinas la entrega y cobras como siempre.
              </p>
              <p className="font-semibold text-neutral-900">
                Piensa en él como tu tienda abierta las 24 horas, con un
                vendedor que nunca se cansa de enseñar los productos.
              </p>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 content-start">
            {NOT_THIS.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <p className="font-bold text-neutral-900">{item.title}</p>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Cómo funciona para tu cliente ── */}
      <Section className="bg-neutral-900 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-grolow-brand-bright">
          Cómo lo vive tu cliente
        </p>
        <h2 className="mt-3 font-serif font-black text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.1] tracking-tight">
          Tres pasos, sin descargar nada.
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {FLOW.map((step) => (
            <li key={step.num} className="flex flex-col gap-3">
              <span className="font-mono text-5xl md:text-6xl font-bold leading-none text-white/25">
                {step.num}
              </span>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-white/75 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── Para qué sirve ── */}
      <Section>
        <div className="max-w-3xl">
          <Eyebrow>¿Para qué sirve?</Eyebrow>
          <H2>Menos tiempo contestando. Más tiempo vendiendo.</H2>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {USES.map((use, i) => (
            <li
              key={use.title}
              className="rounded-2xl border border-neutral-200 p-6 hover:border-grolow-cream transition-colors">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-grolow-cream/10 font-mono text-sm font-bold text-grolow-cream">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-neutral-900">
                {use.title}
              </h3>
              <p className="mt-2 text-neutral-600 leading-relaxed">{use.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Qué negocios ── */}
      <Section className="bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-3xl">
          <Eyebrow>¿Para qué negocios?</Eyebrow>
          <H2>Los negocios que mejor lo aprovechan.</H2>
          <p className="mt-6 text-[1.0625rem] text-neutral-700 leading-relaxed">
            Un catálogo rinde más cuando tienes muchos productos, tus clientes
            preguntan antes de comprar y la venta se cierra por WhatsApp. Estos
            son los casos donde mejor funciona:
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESSES.map((b) => (
            <li
              key={b.name}
              className="rounded-2xl border border-neutral-200 bg-white p-5">
              <span aria-hidden="true" className="text-3xl">
                {b.emoji}
              </span>
              <h3 className="mt-3 font-bold text-neutral-900">{b.name}</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                {b.why}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-grolow-cream text-white p-6 md:p-8">
            <h3 className="font-serif font-black text-2xl">
              Señales de que lo necesitas
            </h3>
            <ul className="mt-5 space-y-3">
              {SIGNALS.map((s) => (
                <li key={s} className="flex gap-3 leading-relaxed text-white/90">
                  <span aria-hidden="true" className="font-bold">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-neutral-300 bg-white p-6 md:p-8">
            <h3 className="font-serif font-black text-2xl text-neutral-900">
              Cuándo no te conviene (todavía)
            </h3>
            <ul className="mt-5 space-y-4">
              {NOT_FOR.map((n) => (
                <li key={n.title}>
                  <p className="font-bold text-neutral-900">{n.title}</p>
                  <p className="mt-1 text-sm text-neutral-600 leading-relaxed">
                    {n.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── Ejemplo real: La Perfum RD ── */}
      <Section id="ejemplo">
        <Eyebrow>Ejemplo real hecho por Grolow</Eyebrow>
        <H2>La Perfum RD: más de 790 perfumes en un solo enlace.</H2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          <a
            href="https://laperfum1.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-2xl border border-neutral-200 shadow-lg">
            <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
              <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-xs text-neutral-500">
                laperfum1.com
              </span>
            </div>
            <Image
              src="/projects/laperfum.webp"
              alt="Catálogo online de La Perfum RD con perfumes de nicho, autor y diseñador"
              width={1280}
              height={732}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </a>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Antes
              </p>
              <p className="mt-1 text-neutral-700 leading-relaxed">
                Las fotos de los perfumes vivían repartidas entre Instagram,
                estados y conversaciones. Cada pedido se armaba a lo largo de
                un chat, y un cliente no podía descubrir un perfume que no
                había visto pasar por el feed.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Qué hicimos
              </p>
              <p className="mt-1 text-neutral-700 leading-relaxed">
                Un catálogo con más de 790 fragancias ordenadas en tres
                niveles (Nicho, Autor y Diseñador) y filtros por colección.
                Los perfumes exclusivos llevan un marco dorado, porque un
                perfume de nicho se vende por percepción de exclusividad.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Resultado
              </p>
              <p className="mt-1 text-neutral-900 font-medium leading-relaxed">
                Todo el inventario en el enlace de la bio. Los pedidos llegan
                a WhatsApp ya armados, con producto y cantidad, y sin pagarle
                comisión a nadie por cada venta.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://laperfum1.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_SOLID}>
                Abrir el catálogo
                <span aria-hidden="true">↗</span>
              </a>
              {casoHref && (
                <Link href={casoHref} className={BTN_OUTLINE}>
                  Leer el caso completo
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Otros catálogos */}
        <h3 className="mt-20 text-xl md:text-2xl font-bold text-neutral-900">
          Otros catálogos que ya reciben pedidos
        </h3>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {OTHER_EXAMPLES.map((ex) => (
            <li key={ex.name}>
              <a
                href={ex.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 hover:border-grolow-cream transition-colors">
                <Image
                  src={ex.image}
                  alt={`Vista previa del sitio de ${ex.name}`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="w-full h-auto border-b border-neutral-200"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-grolow-cream">
                    {ex.kind}
                  </p>
                  <p className="mt-2 font-bold text-neutral-900">{ex.name}</p>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed flex-1">
                    {ex.text}
                  </p>
                  <span className="mt-4 text-sm font-bold text-neutral-900 group-hover:text-grolow-cream transition-colors">
                    Ver sitio ↗
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── FAQ ── */}
      <Section className="bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-3xl">
          <Eyebrow>Preguntas frecuentes</Eyebrow>
          <H2>Lo que siempre me preguntan.</H2>
          <dl className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
            {FAQ.map((item) => (
              <div key={item.q} className="py-5">
                <dt className="font-bold text-neutral-900">{item.q}</dt>
                <dd className="mt-2 text-neutral-600 leading-relaxed">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-neutral-600">
            {preciosHref && (
              <>
                <Link
                  href={preciosHref}
                  className="font-semibold text-grolow-cream underline underline-offset-4 hover:text-neutral-900">
                  Ver precios
                </Link>
                {" · "}
              </>
            )}
            {servicioHref && (
              <Link
                href={servicioHref}
                className="font-semibold text-grolow-cream underline underline-offset-4 hover:text-neutral-900">
                El servicio: tienda en línea con pedidos por WhatsApp
              </Link>
            )}
          </p>
        </div>
      </Section>

      {/* ── CTA final ── */}
      <Section>
        <div className="rounded-3xl bg-grolow-cream text-white px-6 py-10 md:px-14 md:py-14 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h2 className="font-serif font-black text-[clamp(1.6rem,3.4vw,2.4rem)] leading-tight">
              ¿Tu negocio podría tener el suyo?
            </h2>
            <p className="mt-3 max-w-2xl text-white/85 leading-relaxed">
              Cuéntame qué vendes y cuántos productos tienes. Te digo con
              honestidad si un catálogo te conviene, cómo quedaría y en cuánto
              tiempo estaría listo.
            </p>
          </div>
          <WhatsAppLink
            message={WHATSAPP_MESSAGE}
            placement="page-cta"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-neutral-900 hover:bg-neutral-100 transition-colors">
            Escribirme por WhatsApp
            <span aria-hidden="true">→</span>
          </WhatsAppLink>
        </div>
      </Section>
    </main>
  );
}
