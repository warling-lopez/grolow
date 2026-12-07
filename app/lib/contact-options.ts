/**
 * Opciones del formulario de contacto, compartidas entre el formulario
 * (`ContactSection`) y el correo de aviso (`/api/contact`).
 *
 * Antes cada lado tenía su propia lista y se desincronizaban: la opción que el
 * formulario mostraba como «Nosotros nos encargamos de los cambios» llegaba al
 * correo como «Yo me encargo de los cambios». Ahora el correo usa la misma
 * etiqueta en español que ve quien llena el formulario.
 */

export type ServiceOption = {
  value: string;
  label: { en: string; es: string };
};

/** Mismo orden que la portada: la tienda WhatsApp primero. */
export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    value: "tienda-whatsapp",
    label: { en: "Online Store + WhatsApp", es: "Tienda Online + WhatsApp" },
  },
  {
    value: "landing",
    label: { en: "Conversion Landing Page", es: "Landing Page de Conversión" },
  },
  {
    value: "servicios-citas",
    label: { en: "Services & Booking Website", es: "Web de Servicios y Citas" },
  },
  {
    value: "ecommerce",
    label: { en: "Full E-commerce", es: "E-commerce Completo" },
  },
  {
    value: "rediseno",
    label: { en: "Redesign of Existing Site", es: "Rediseño de Sitio Existente" },
  },
  {
    value: "mantenimiento",
    label: {
      en: "Maintenance of my current site",
      es: "Mantenimiento de mi web actual",
    },
  },
  { value: "app-movil", label: { en: "Mobile App", es: "App Móvil" } },
  {
    value: "sistema-medida",
    label: { en: "Custom System", es: "Sistema a Medida" },
  },
  {
    // Saca de la lista de leads los mensajes de alianzas y propuestas
    // comerciales: el correo de aviso les pone otro asunto (ver ALLIANCE).
    value: "alianza",
    label: {
      en: "Partnership or business proposal",
      es: "Alianza o propuesta comercial",
    },
  },
  {
    value: "other",
    label: { en: "Consulting / Other", es: "Asesoría / Otro" },
  },
];

/** Valor de la opción de alianzas: sus avisos llevan el prefijo «[Alianza]». */
export const ALLIANCE = "alianza";

/**
 * Rangos de presupuesto. Empiezan en US$250, el piso de precios: quien quiere
 * una landing de US$250 antes no tenía rango y elegía «Otro».
 */
export const BUDGET_OPTIONS = [
  { en: "US$250 – US$450", es: "US$250 – US$450" },
  { en: "US$450 – US$800", es: "US$450 – US$800" },
  { en: "US$800 – US$1,500", es: "US$800 – US$1,500" },
  { en: "US$1,500 – US$5,000", es: "US$1,500 – US$5,000" },
  { en: "US$5,000 – US$20,000", es: "US$5,000 – US$20,000" },
  { en: "Other", es: "Otro" },
] as const;

/** Etiqueta en español de un valor de servicio, para el correo de aviso. */
export function serviceLabelEs(value: string): string {
  // Valores antiguos que aún pueden llegar desde enlaces guardados.
  const legacy: Record<string, string> = {
    store: "Tienda Online + WhatsApp",
    service: "Web de Servicios y Citas",
  };
  return (
    SERVICE_OPTIONS.find((o) => o.value === value)?.label.es ??
    legacy[value] ??
    value
  );
}

/**
 * Nombre del campo trampa (honeypot). Va oculto para las personas; los bots
 * que rellenan todo lo llenan. Si llega con algo, el mensaje se descarta.
 */
export const HONEYPOT_FIELD = "website";

/**
 * Números de WhatsApp de prueba o basura: secuencias conocidas
 * (9876543210, 1234567890…), todos los dígitos iguales o menos de 7 dígitos.
 * Devuelve `true` si el número NO es aceptable.
 */
export function isFakePhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return true;
  const KNOWN = ["9876543210", "1234567890", "0123456789", "0987654321"];
  if (KNOWN.some((k) => digits.includes(k))) return true;
  if (/^(\d)\1+$/.test(digits)) return true;
  return false;
}
