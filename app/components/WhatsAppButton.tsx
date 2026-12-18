'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLang } from './hooks/useLang';
import { trackWhatsAppClick } from '@/app/lib/analytics';
import { useFloatBlocked } from './hooks/useFloatClear';
import { langFromPathname, resolveRoute, whatsappHref, type Lang, type RouteId } from '@/app/lib/i18n';

/**
 * El mensaje precargado cambia según la página: en la de software no puede
 * llegar un "quiero mi catálogo". Los corchetes son intencionales — el cliente
 * sustituye [producto] y arranca escribiendo en vez de quedarse pensando.
 *
 * Antes este mapa estaba indexado por dos rutas que nunca existieron
 * (`/catalogos-whatsapp` y `/webs-para-clinicas`, las mismas URLs a las que
 * apuntaban los canonical rotos), así que el mensaje contextual no se activaba
 * nunca y todas las páginas mandaban el genérico de catálogo. Ahora se resuelve
 * contra el registro de rutas, que es lo único que no puede desincronizarse.
 */
const MESSAGES: Partial<Record<RouteId, { en: string; es: string }>> = {
  tiendaWhatsapp: {
    en: "Hi, I sell [product] and I'd like my catalog with WhatsApp orders",
    es: 'Hola, vendo [producto] y quiero mi catálogo con pedidos por WhatsApp',
  },
  catalogosOnline: {
    en: "Hi, I saw your page about online catalogs. I sell [product] and I'd like to know if a catalog fits me",
    es: 'Hola, vi la página de catálogos online. Vendo [producto] y quiero saber si un catálogo me sirve',
  },
  clinicas: {
    en: "Hi, I have a clinic and I'd like my patients to book online",
    es: 'Hola, tengo una clínica y quiero que mis pacientes agenden en línea',
  },
  desarrolloWeb: {
    en: "Hi, I'm looking for a custom website for my business. What I need is:",
    es: 'Hola, quiero un sitio web a medida para mi negocio. Lo que necesito es:',
  },
  disenoWeb: {
    en: 'Hi, I want to redesign my business website. Here is the context:',
    es: 'Hola, quiero rediseñar el sitio de mi negocio. Les cuento:',
  },
  software: {
    en: 'Hi, I need a custom system for my business. The process is:',
    es: 'Hola, necesito un sistema a medida para mi negocio. El proceso es:',
  },
  apps: {
    en: "Hi, I'm considering a mobile app for my business. It would be used for:",
    es: 'Hola, estoy evaluando una aplicación móvil para mi negocio. Sería para:',
  },
  empresas: {
    en: 'Hi, I represent a company and we want to rebuild our website.',
    es: 'Hola, represento a una empresa y queremos renovar nuestro sitio.',
  },
  consultores: {
    en: 'Hi, I am a consultant and I want a site that brings me clients.',
    es: 'Hola, soy consultor(a) y quiero un sitio que me traiga clientes.',
  },
  creadores: {
    en: 'Hi, I am a creator and I sell [product]. I want my own site.',
    es: 'Hola, soy creador(a) de contenido y vendo [producto]. Quiero un sitio propio.',
  },
  precios: {
    en: 'Hi, I would like a proposal for my project. What I need is:',
    es: 'Hola, quiero una propuesta para mi proyecto. Lo que necesito es:',
  },
};

/**
 * Genérico deliberadamente neutral: el botón flota en todas las páginas, así
 * que no puede dar por sentado que el visitante viene por un catálogo.
 */
const DEFAULT_MESSAGE = {
  en: "Hi, I'd like a website for my business. What I need is:",
  es: 'Hola, quiero un sitio web para mi negocio. Lo que necesito es:',
};

const COPY = {
  en: { label: 'Message us on WhatsApp' },
  es: { label: 'Escríbenos por WhatsApp' },
} as const;

export default function WhatsAppButton() {
  const pathname = usePathname() ?? '';
  const lang = useLang();

  const routeLang: Lang = langFromPathname(pathname);
  const segments = pathname.split('/').filter(Boolean).slice(1);
  const routeId = resolveRoute(routeLang, segments);

  const message = ((routeId && MESSAGES[routeId]) ?? DEFAULT_MESSAGE)[lang];
  const label = COPY[lang].label;

  // En la portada el botón flotante tapaba en parte el botón principal del
  // hero en móvil. Ahí aparece solo después del hero; en el resto de páginas,
  // siempre.
  const home = segments.length === 0;
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    if (!home) return;
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [home]);
  const blocked = useFloatBlocked();
  const shown = (!home || pastHero) && !blocked;

  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={() => trackWhatsAppClick(pathname, 'floating')}
      aria-hidden={shown ? undefined : true}
      tabIndex={shown ? undefined : -1}
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 group transition-all duration-300 ${
        shown
          ? 'opacity-100 translate-y-0'
          : 'pointer-events-none opacity-0 translate-y-4'
      }`}>
      {/* Tooltip */}
      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#111] text-white text-xs font-medium px-3 py-2 rounded-lg whitespace-nowrap border border-white/10 pointer-events-none">
        {label}
      </span>

      {/* Botón circular */}
      <div className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 transition-transform duration-200">
        <svg
          viewBox="0 0 24 24"
          fill="white"
          className="w-7 h-7"
          xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </div>
    </a>
  );
}
