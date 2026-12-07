"use client";

import { useEffect, useRef, useState } from "react";
import Arrow from "@/app/components/Arrow";

/**
 * Raíl del método con flechas para móvil.
 *
 * En móvil el raíl se desplaza a mano (scroll-snap) y el asomo de la
 * siguiente tarjeta no basta para que todo el mundo entienda que hay más.
 * Las flechas avanzan tarjeta a tarjeta y se desactivan en los extremos.
 * A partir de `lg` la tira se mueve sola con el scroll (ver globals.css) y
 * las flechas se ocultan.
 */
export default function MethodRail({
  label,
  prevLabel,
  nextLabel,
  count,
  children,
}: {
  label: string;
  prevLabel: string;
  nextLabel: string;
  /** Número de tarjetas: pinta el indicador de puntos de móvil. */
  count?: number;
  children: React.ReactNode;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      setAtStart(rail.scrollLeft <= 8);
      setAtEnd(rail.scrollLeft >= max - 8);
      // Tarjeta actual para el indicador: la que está más a la izquierda,
      // salvo al final del raíl, donde manda la última.
      const card = rail.querySelector<HTMLElement>(".method-card");
      if (card && count) {
        const gap =
          parseFloat(getComputedStyle(card.parentElement!).columnGap) || 0;
        const i =
          rail.scrollLeft >= max - 8
            ? count - 1
            : Math.round(rail.scrollLeft / (card.offsetWidth + gap));
        setCurrent(Math.min(count - 1, Math.max(0, i)));
      }
    };
    update();
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  const go = (dir: 1 | -1) => {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>(".method-card");
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(card.parentElement!).columnGap) || 0;
    const max = rail.scrollWidth - rail.clientWidth;
    const target = Math.min(
      max,
      Math.max(0, rail.scrollLeft + dir * (card.offsetWidth + gap)),
    );
    rail.scrollTo({ left: target, behavior: "smooth" });
  };

  const btn =
    "grid h-11 w-11 place-items-center rounded-full border border-grolow-light/20 text-grolow-light transition-colors hover:border-grolow-light disabled:opacity-30 disabled:hover:border-grolow-light/20";

  return (
    <>
      <div
        ref={railRef}
        className="method-rail -mx-4 px-4 scroll-px-4 md:-mx-8 md:px-8 md:scroll-px-8"
        role="group"
        aria-label={label}>
        {children}
      </div>

      {/* Indicador de 4 puntos: en móvil deja claro que hay más tarjetas a
          la derecha. Decorativo: las flechas son los controles. */}
      {count ? (
        <div className="mt-5 flex justify-center gap-2 lg:hidden" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-6 bg-grolow-cream" : "w-2 bg-grolow-light/25"
              }`}
            />
          ))}
        </div>
      ) : null}

      {/* A la izquierda: la esquina derecha la ocupan los botones flotantes. */}
      <div className="mt-4 flex gap-3 lg:hidden">
        <button
          type="button"
          className={btn}
          onClick={() => go(-1)}
          disabled={atStart}
          aria-label={prevLabel}>
          <Arrow dir="left" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => go(1)}
          disabled={atEnd}
          aria-label={nextLabel}>
          <Arrow />
        </button>
      </div>
    </>
  );
}
