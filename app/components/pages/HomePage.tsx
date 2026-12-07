import Link from "next/link";
import Hero4 from "@/app/components/Hero4";
import Arrow from "@/app/components/Arrow";
import ProcessSection from "@/app/components/ProcessSection";
import PixelReasonSection from "@/app/components/PixelReasonSection";
import FaqSection from "@/app/components/FaqSection";
import ContactSection from "@/app/components/ContactSection";
import ProjectsSection from "@/app/components/ProjectsSection";
import FounderSection from "@/app/components/FounderSection";
import SiteLinksSection from "@/app/components/SiteLinksSection";
import { pathFor, type Lang } from "@/app/lib/i18n";
import "./home-theme.css";

/**
 * Portada.
 *
 * Vende el resultado (más pedidos, menos mensajes repetidos, un negocio
 * ordenado), no la herramienta. Cada sección responde una pregunta del
 * cliente, en este orden: ¿qué gano?, ¿cómo sé que funciona?, ¿cómo
 * trabajan?, ¿cuánto cuesta?, ¿con quién hablo?
 *
 *   1. Hero + «Lo que va a cambiar» (oscuro)        ¿qué gano?
 *   2. Casos + fundador (oscuro)                    ¿cómo sé que funciona?
 *   3. Así trabajamos + Cada píxel tiene una razón (crema)   ¿cómo trabajan?
 *   4. Cómo lo logramos + ¿Te pasa esto? + preguntas + contacto (oscuro)
 *
 * Ya no hay intro de pantalla negra ni transición WebGL entre secciones: el
 * efecto creativo está en el titular, y nada pesado carga en el primer
 * pantallazo. «Sistema de trabajo» (EngineeringSection) salió de la portada;
 * el componente sigue existiendo.
 *
 * No es `'use client'`: el idioma llega por props desde la ruta, así que el
 * árbol se renderiza en el servidor y solo bajan al bundle las secciones que
 * de verdad tienen estado.
 */

const COPY = {
  en: {
    allServices: "See all services",
    casesEyebrow: "Real cases",
    casesHeading: (
      <>
        Before and after
        <br />
        <span className="text-grolow-light/55">working with Grolow.</span>
      </>
    ),
  },
  es: {
    allServices: "Ver todos los servicios",
    casesEyebrow: "Casos reales",
    casesHeading: (
      <>
        Antes y después
        <br />
        <span className="text-grolow-light/55">de trabajar con Grolow.</span>
      </>
    ),
  },
} as const;

export default function Home({ lang }: { lang: Lang }) {
  const c = COPY[lang];

  return (
    <main className="w-full">
      <Hero4 />

      {/* Prueba antes que método: los casos demuestran lo que promete el
          titular, y el fundador responde la duda que dejan («¿quién lo hizo
          y con quién voy a hablar?»). Siguen en oscuro tras el hero.
          data-header-trigger: el header pasa a texto blanco encima. */}
      <div className="home-dark" data-header-trigger="true">
        <ProjectsSection
          only={["laperfum", "hellenscute"]}
          story
          eyebrow={c.casesEyebrow}
          heading={c.casesHeading}
        />
        <FounderSection lang={lang} />
      </div>

      {/* Bloque crema: cómo trabajamos y por qué cada decisión vende. */}
      <ProcessSection lang={lang} />
      <PixelReasonSection lang={lang} />

      <div id="zona-oscura" className="home-dark" data-header-trigger="true">
        {/* Servicios («Cómo lo logramos») y «¿Te pasa esto?», con los
            enlaces a las páginas de servicio que reparten autoridad. */}
        <SiteLinksSection lang={lang} home />

        <div className="max-w-5xl mx-auto w-full px-6 md:px-8 -mt-10 md:-mt-14 mb-4 flex justify-center">
          <Link
            href={pathFor("servicios", lang)!}
            className="inline-flex min-h-11 items-center text-xs font-extrabold uppercase tracking-widest text-grolow-light/70 hover:text-grolow-cream transition-colors">
            {c.allServices}
            <Arrow className="ml-1.5" />
          </Link>
        </div>

        <FaqSection />
        <ContactSection />
      </div>
    </main>
  );
}
