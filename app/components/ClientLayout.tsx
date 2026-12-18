'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import type LenisType from '@studio-freight/lenis';
import WhatsAppButton from '@/app/components/WhatsAppButton';
import ScrollToTopButton from '@/app/components/ScrollToTopButton';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BlogHeader from '@/app/components/blog/BlogHeader';
import '@/app/styles/corporate.css';

/**
 * Lenis y GSAP se cargan dinámicamente, no con un import de módulo.
 *
 * Estáticos, entraban en el chunk raíz que sirve TODAS las rutas: 43 KB
 * transferidos y ~253 ms de evaluación en el hilo principal antes de que el
 * navegador pudiera pintar. Ninguno de los dos hace falta para el primer
 * pintado —solo animan el scroll, que por definición ocurre después—, así que
 * se piden dentro del efecto y salen de la ruta crítica.
 *
 * Los tipos sí se importan estáticos (`import type`): desaparecen al compilar
 * y no arrastran nada al bundle.
 */

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Rutas de landings de cliente que se muestran sin el branding de Grolow
  // (canvas 3D, botón de WhatsApp de Grolow, etc.)
  const standalone =
    pathname?.startsWith('/Hermon-Dental') ||
    pathname?.toLowerCase().startsWith('/piropos') ||
    pathname?.startsWith('/para-yessica') ||
    pathname?.startsWith('/ceo-warling') ||
    // Demos de catálogo para clientes (p. ej. /es/demos/catalogoJefferson).
    /^\/(es|en)\/demos(\/|$)/.test(pathname ?? '') ||
    false;
  // El blog lleva su propio nav (ver BlogHeader).
  const blog = /^\/(es|en)\/blog(\/|$)/.test(pathname ?? '');
  // Todo lo que no es la portada lleva el nav y el tema de empresa del blog.
  const home = /^\/(es|en)?\/?$/.test(pathname ?? '/');

  useEffect(() => {
    // `cancelled` cubre el desmontaje mientras los módulos están en vuelo: sin
    // él se crearía un Lenis huérfano que nadie destruye.
    let cancelled = false;
    let teardown: (() => void) | undefined;

    (async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import('@studio-freight/lenis'),
          import('gsap'),
          import('gsap/dist/ScrollTrigger'),
        ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis: LenisType = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      });

      window.lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      // La limpieza tiene que quitar *esta misma* función: gsap compara por
      // identidad de referencia, así que la flecha nueva que se pasaba antes a
      // `remove` no quitaba nada. El callback original seguía vivo llamando a
      // `raf()` sobre un Lenis ya destruido, y se acumulaba uno por cada
      // desmontaje.
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      teardown = () => {
        // Primero se descuelga del ticker y solo después se destruye, para que
        // ningún frame pendiente encuentre la instancia a medio destruir.
        gsap.ticker.remove(raf);
        lenis.destroy();
        delete window.lenis;
      };
    })();

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);

  // Intercepta clicks en enlaces de ancla (#seccion o /#seccion) para que el
  // scroll sea suave con Lenis en vez del salto nativo del navegador.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href*="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const match = (anchor.getAttribute('href') ?? '').match(/^\/?#([\w-]+)/);
      if (!match) return;
      const el = document.getElementById(match[1]);
      if (!el) return;
      e.preventDefault();
      const lenis = window.lenis;
      if (lenis) lenis.scrollTo(el, { offset: -88, duration: 1.4 });
      else el.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      {!standalone && (home ? <Header /> : <BlogHeader section={blog ? 'blog' : 'site'} />)}
      <div
        data-site-content
        className={`relative z-10 h-auto ${!standalone && !home ? 'site-corporate' : ''}`}>
        {children}
      </div>
      {/* Footer en su sitio, sin transición animada. */}
      {!standalone && <Footer />}
      {!standalone && <WhatsAppButton />}
      {!standalone && <ScrollToTopButton />}
    </>
  );
}
