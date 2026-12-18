import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogoJefferson from "./CatalogoJefferson";

/**
 * Demo de catálogo mayorista con pedido por WhatsApp.
 *
 * Es una ruta estática dentro de `[lang]`, así que le gana al catch-all
 * `[[...slug]]`. Solo existe en español; `ClientLayout` la trata como
 * standalone (sin header, footer ni botón de WhatsApp de Grolow).
 */
export const metadata: Metadata = {
  title: "Catálogo mayorista Jefferson — Demo",
  description:
    "Snacks, refrescos, galletas, dulces y desechables al por mayor. Arma tu pedido y envíalo por WhatsApp.",
  // Es una demo: no compite en buscadores con las páginas de Grolow.
  robots: { index: false, follow: false },
};

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "es") notFound();
  return <CatalogoJefferson />;
}
