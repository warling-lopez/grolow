"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Añade `.is-in` al elemento cuando entra en pantalla (una sola vez). El
 * aspecto de la entrada lo pone el CSS: `.reveal` en home-theme.css hace un
 * fundido con subida, y cada bloque puede animar sus piezas internas con
 * `.is-in` (los mini diagramas de «Cada píxel tiene una razón»).
 *
 * Con «reducir movimiento» todo se ve en su estado final sin animación.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  children,
}: {
  as?: ElementType;
  className?: string;
  /** Retraso de la entrada, ms. */
  delay?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
