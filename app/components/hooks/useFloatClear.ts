"use client";

import { useEffect, useState } from "react";

/**
 * `true` mientras algún botón marcado con `data-float-avoid` cruza la franja
 * inferior de la pantalla (el 18% de abajo), que es donde viven los botones
 * flotantes (WhatsApp y «volver arriba»). Así ningún elemento fijo queda
 * encima de un botón: en móvil los botones principales van a ancho completo y
 * pasaban por debajo de los flotantes al hacer scroll.
 */
export function useFloatBlocked(): boolean {
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const inBand = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target);
          else inBand.delete(e.target);
        }
        setBlocked(inBand.size > 0);
      },
      { rootMargin: "-82% 0px 0px 0px" },
    );
    const observed = new Set<Element>();
    const scan = () => {
      document.querySelectorAll("[data-float-avoid]").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });
      // Botones que ya no están en el DOM (p. ej. el envío del formulario).
      observed.forEach((el) => {
        if (!el.isConnected) {
          io.unobserve(el);
          observed.delete(el);
          inBand.delete(el);
        }
      });
      setBlocked(inBand.size > 0);
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return blocked;
}
