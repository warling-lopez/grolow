import Image from "next/image";
import { whatsappHref, type Lang } from "@/app/lib/i18n";
import Arrow from "@/app/components/Arrow";

/**
 * Fundador. En la portada va justo después de los casos: responde la duda
 * que dejan («¿quién lo hizo y con quién voy a hablar?»).
 *
 * Foto real, grande, en blanco y negro con borde turquesa: a la izquierda en
 * escritorio y arriba a ancho completo en móvil. Debajo del texto, un botón
 * directo a WhatsApp con el estilo del botón principal del hero.
 *
 * Foto en /public/founder.webp (1000×1000). El blanco y negro se hace con CSS
 * (`grayscale`), así el original a color sigue sirviendo en otros sitios.
 */
const PHOTO_SRC = "/founder.webp";

const COPY = {
  en: {
    label: "FOUNDER",
    name: "Warling López",
    role: "Founder of Grolow",
    alt: "Warling López, founder of Grolow",
    bio: "You talk directly to the person who designs and codes your website. No middlemen, no tickets: if something breaks, I fix it the same day. 5 years helping businesses sell and get organized through their website.",
    cta: "Message me on WhatsApp",
    message: "Hi Warling, I saw your website and I'd like to talk about my business.",
  },
  es: {
    label: "FOUNDER",
    name: "Warling López",
    role: "Fundador de Grolow",
    alt: "Warling López, fundador de Grolow",
    bio: "Hablas directo con quien diseña y programa tu web. Sin intermediarios ni tickets: si algo falla, lo arreglo el mismo día. 5 años ayudando a negocios a vender y ordenarse desde su web.",
    cta: "Escríbeme por WhatsApp",
    message: "Hola Warling, vi tu web y quiero hablar de mi negocio.",
  },
} as const;

export default function FounderSection({ lang }: { lang: Lang }) {
  const c = COPY[lang];

  return (
    <section
      id="founder"
      className="w-full bg-grolow-card border-t border-grolow-light/10">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:px-8 md:py-24">
        {/* Foto: cuadrada, en blanco y negro y con borde turquesa. */}
        <div className="relative aspect-square w-full overflow-hidden border-2 border-grolow-brand-bright bg-grolow-dark">
          <Image
            src={PHOTO_SRC}
            alt={c.alt}
            fill
            sizes="(min-width: 1152px) 420px, (min-width: 768px) 40vw, 100vw"
            className="object-cover grayscale"
          />
        </div>

        {/* Texto */}
        <div className="flex flex-col">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-grolow-cream">
            [ {c.label} ]
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-grolow-light">
            {c.name}
          </h2>
          <p className="mt-2 text-lg text-grolow-light/70">{c.role}</p>
          <p className="mt-6 text-lg leading-relaxed text-grolow-light/85 md:mt-8 md:text-xl">
            {c.bio}
          </p>
          <a
            href={whatsappHref(c.message)}
            data-float-avoid
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-4 bg-grolow-brand-bright px-5 py-4 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-white sm:w-auto sm:self-start sm:px-7 sm:tracking-[0.18em]">
            {c.cta}
            <span className="transition-transform group-hover:translate-x-1">
              <Arrow />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
