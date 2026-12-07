"use client";
import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLang } from "./hooks/useLang";
import Arrow from "@/app/components/Arrow";
import { trackLeadSubmit } from "@/app/lib/analytics";
import {
  BUDGET_OPTIONS,
  HONEYPOT_FIELD,
  SERVICE_OPTIONS,
  isFakePhone,
} from "@/app/lib/contact-options";

/** Mensaje precargado del enlace de WhatsApp. */
const WHATSAPP_MESSAGE = {
  en: "Hi, I'd like a website for my business. What I need is:",
  es: "Hola, quiero un sitio web para mi negocio. Lo que necesito es:",
};

/** Mensaje del botón de la confirmación, ya enviado el formulario. */
const WHATSAPP_AFTER_SUBMIT = {
  en: "Hi, I just filled out the form at grolow.com",
  es: "Hola, acabo de llenar el formulario en grolow.com",
};

const COPY = {
  en: {
    eyebrow: "Let's talk about your project",
    titleLine1: "Tell us where",
    titleLine2: "you're losing sales.",
    intro:
      "Tell us what you sell and how orders reach you today. We'll get back to you with a proposal and a fixed price in under 24 hours.",
    directEmail: "Direct email",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Message us on WhatsApp",
    instagram: "Instagram",
    nameLabel: "Name / Business",
    namePlaceholder: "Your name or brand",
    phonePlaceholder: "+1 829 123 4567",
    emailLabel: "Email",
    emailPlaceholder: "email@company.com",
    needsLabel: "What do you need?",
    needsPlaceholder: "Select an option",
    processLabel: "What's costing you sales or time today?",
    processPlaceholder:
      "E.g.: we take orders by hand over WhatsApp and lose sales; we want a catalog with real-time inventory.",
    budgetLabel: "Budget",
    budgetPlaceholder: "Select a range",
    errorGeneric: "There was a problem sending your request. Try WhatsApp instead.",
    submitting: "Sending...",
    submit: "Request our free proposal",
    disclaimer:
      "Proposal and fixed price · Free, no commitment · Response in under 24 hours.",
    phoneInvalid: "Enter a real WhatsApp number so we can reply.",
    sentTitle: "Got it.",
    sentBody:
      "We'll reply on WhatsApp or by email with a proposal and a fixed price in under 24 hours. Check your inbox: we sent you a confirmation.",
    sentCta: "Message me on WhatsApp meanwhile",
    honeypot: "Leave this field empty",
  },
  es: {
    eyebrow: "Hablemos de tu proyecto",
    titleLine1: "Cuéntanos dónde",
    titleLine2: "se te van las ventas.",
    intro:
      "Cuéntanos qué vendes y cómo te llegan hoy los pedidos. Te respondemos con una propuesta y un precio cerrado en menos de 24 horas.",
    directEmail: "Correo directo",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Escríbenos por WhatsApp",
    instagram: "Instagram",
    nameLabel: "Nombre / Empresa",
    namePlaceholder: "Tu nombre o marca",
    phonePlaceholder: "+1 829 123 4567",
    emailLabel: "Correo Electrónico",
    emailPlaceholder: "correo@empresa.com",
    needsLabel: "¿Qué necesitas?",
    needsPlaceholder: "Selecciona una opción",
    processLabel: "¿Qué te está costando ventas o tiempo hoy?",
    processPlaceholder:
      "Ej: tomamos pedidos a mano por WhatsApp y perdemos ventas; queremos un catálogo con inventario en tiempo real.",
    budgetLabel: "Presupuesto",
    budgetPlaceholder: "Selecciona un rango",
    errorGeneric: "Hubo un problema al enviar tu solicitud. Intenta por WhatsApp.",
    submitting: "Enviando...",
    submit: "Pedir nuestra propuesta gratis",
    disclaimer:
      "Propuesta y precio cerrado · Gratis y sin compromiso · Respuesta en menos de 24 horas.",
    phoneInvalid: "Escribe un número de WhatsApp real para poder responderte.",
    sentTitle: "Recibido.",
    sentBody:
      "Te respondemos por WhatsApp o correo con una propuesta y un precio cerrado en menos de 24 horas. Revisa tu correo: te enviamos una confirmación.",
    sentCta: "Escríbeme por WhatsApp mientras tanto",
    honeypot: "Deja este campo vacío",
  },
} as const;

function ContactForm() {
  const searchParams = useSearchParams();
  const lang = useLang();
  const c = COPY[lang];
  const whatsappHref =
    "https://wa.me/18299946354?text=" +
    encodeURIComponent(WHATSAPP_MESSAGE[lang]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const needsRef = useRef<HTMLSelectElement>(null);
  const processRef = useRef<HTMLTextAreaElement>(null);
  const budgetRef = useRef<HTMLSelectElement>(null);

  const preselectedService = searchParams.get("servicio") ?? "";

  useEffect(() => {
    if (preselectedService && needsRef.current) {
      needsRef.current.value = preselectedService;
    }
  }, [preselectedService]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Números de prueba (9876543210, 1234567890…) no se envían.
    const phone = phoneRef.current;
    if (phone && isFakePhone(phone.value)) {
      phone.setCustomValidity(c.phoneInvalid);
      phone.reportValidity();
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const payload = {
      [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "",
      name: nameRef.current?.value ?? "",
      phone: phoneRef.current?.value ?? "",
      email: emailRef.current?.value ?? "",
      needs: needsRef.current?.value ?? "",
      process: processRef.current?.value ?? "",
      budget: budgetRef.current?.value ?? "",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Error al enviar");

      // Confirmación en la misma pantalla, con WhatsApp a mano.
      trackLeadSubmit(window.location.pathname, payload.needs);
      setSent(true);
      setIsSubmitting(false);
    } catch {
      setError(c.errorGeneric);
      setIsSubmitting(false);
    }
  };

  const label =
    "text-[11px] font-bold text-grolow-light/80 tracking-[.2em] uppercase";
  const field =
    "w-full min-h-12 bg-transparent border-b border-grolow-light/20 pb-3 text-grolow-light placeholder:text-grolow-light/60 text-base md:text-sm focus:outline-none focus:border-grolow-cyan transition-colors";

  return (
    <section
      id="contacto"
      className="w-full py-16 md:py-32 px-6 bg-grolow-dark border-t border-grolow-light/10">
      {/* Móvil: título → formulario → datos de contacto (antes había que
          pasar los datos para llegar al formulario). Escritorio: título y
          datos a la izquierda, formulario a la derecha. */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-10 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-20 md:gap-y-0">
        <div className="order-1 md:order-none md:col-start-1 md:row-start-1">
          <span className="block text-[11px] font-bold tracking-[.3em] uppercase text-grolow-cyan mb-6 md:mb-8">
            {c.eyebrow}
          </span>
          <h2
            className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl leading-tight md:leading-none tracking-tight md:tracking-tighter text-grolow-light mb-6 uppercase wrap-break-word hyphens-auto"
            lang={lang}>
            {c.titleLine1}{" "}
            {/* El resultado en turquesa (en la zona oscura de la portada;
                en la página de contacto, el verde de marca). */}
            <span className="text-grolow-cyan">{c.titleLine2}</span>
          </h2>
          <p className="text-grolow-light/80 text-lg leading-relaxed max-w-md">
            {c.intro}
          </p>
        </div>

        <div className="order-3 space-y-6 border-t border-grolow-light/20 pt-10 md:order-none md:col-start-1 md:row-start-2 md:mt-16 md:space-y-8 md:self-end">
          <div>
            <p className="text-[10px] text-grolow-light/75 uppercase tracking-widest mb-2">
              {c.directEmail}
            </p>
            <a
              href="mailto:warling@grolow.com"
              className="inline-flex min-h-11 items-center text-xl font-medium text-grolow-light hover:text-grolow-cyan transition-colors">
              warling@grolow.com
            </a>
          </div>
          <div>
            <p className="text-[10px] text-grolow-light/75 uppercase tracking-widest mb-2">
              {c.whatsappLabel}
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-xl font-medium text-grolow-light hover:text-grolow-cyan transition-colors">
              {c.whatsappCta}
            </a>
            <p className="text-sm text-grolow-light/75 mt-1">+1 829 994 6354</p>
          </div>
          <div>
            <p className="text-[10px] text-grolow-light/75 uppercase tracking-widest mb-2">
              {c.instagram}
            </p>
            <a
              href="https://instagram.com/grolow.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-xl font-medium text-grolow-light hover:text-grolow-cyan transition-colors">
              @grolow.studio
            </a>
          </div>
        </div>

        {/* Lado derecho: formulario, o su confirmación ya enviado */}
        <div className="order-2 md:order-none md:col-start-2 md:row-span-2 md:row-start-1">
          {sent ? (
            <div
              role="status"
              className="flex h-full flex-col justify-center gap-6 border border-grolow-light/10 bg-white p-6 md:p-14">
              <p className="font-display text-3xl font-extrabold uppercase tracking-tight text-grolow-light md:text-4xl">
                {c.sentTitle}
              </p>
              <p className="text-lg leading-relaxed text-grolow-light/80">
                {c.sentBody}
              </p>
              <a
                href={
                  "https://wa.me/18299946354?text=" +
                  encodeURIComponent(WHATSAPP_AFTER_SUBMIT[lang])
                }
                target="_blank"
                rel="noopener noreferrer"
                data-float-avoid
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#25D366] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-black transition-opacity hover:opacity-90">
                {c.sentCta}
                <Arrow />
              </a>
            </div>
          ) : (
        <form
          onSubmit={handleSubmit}
          className="relative bg-white border border-grolow-light/10 p-6 md:p-14 flex flex-col gap-7 md:gap-10">
          {/* Campo trampa: invisible para las personas (fuera de pantalla,
              fuera del orden de tabulación y oculto al lector de pantalla).
              Los bots que rellenan todos los campos lo llenan y el servidor
              descarta el mensaje. */}
          <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
            <label htmlFor={HONEYPOT_FIELD}>{c.honeypot}</label>
            <input
              ref={honeypotRef}
              id={HONEYPOT_FIELD}
              name={HONEYPOT_FIELD}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-10">
            {[
              {
                ref: nameRef,
                id: "name",
                label: c.nameLabel,
                type: "text",
                placeholder: c.namePlaceholder,
              },
              {
                ref: phoneRef,
                id: "phone",
                label: c.whatsappLabel,
                type: "tel",
                placeholder: c.phonePlaceholder,
              },
            ].map((f) => (
              <div key={f.id} className="flex flex-col gap-3">
                <label htmlFor={f.id} className={label}>
                  {f.label}
                </label>
                <input
                  ref={f.ref as React.RefObject<HTMLInputElement>}
                  id={f.id}
                  type={f.type}
                  required
                  autoComplete={f.id === "phone" ? "tel" : "name"}
                  placeholder={f.placeholder}
                  // Limpia el aviso de número inválido en cuanto se corrige.
                  onInput={(e) => e.currentTarget.setCustomValidity("")}
                  className={field}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <label htmlFor="email" className={label}>
              {c.emailLabel}
            </label>
            <input
              ref={emailRef}
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder={c.emailPlaceholder}
              className={field}
            />
          </div>

          <div className="flex flex-col gap-3">
            <label htmlFor="needs" className={label}>
              {c.needsLabel}
            </label>
            <select
              ref={needsRef}
              id="needs"
              required
              defaultValue={preselectedService}
              className={`${field} appearance-none cursor-pointer`}>
              <option value="" className="bg-white">
                {c.needsPlaceholder}
              </option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-white">
                  {opt.label[lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-3">
            <label htmlFor="process" className={label}>
              {c.processLabel}
            </label>
            <textarea
              ref={processRef}
              id="process"
              required
              rows={3}
              placeholder={c.processPlaceholder}
              className={`${field} resize-none`}
            />
          </div>

          <div className="flex flex-col gap-3">
            <label htmlFor="budget" className={label}>
              {c.budgetLabel}
            </label>
            <select
              ref={budgetRef}
              id="budget"
              required
              defaultValue=""
              className={`${field} appearance-none cursor-pointer`}>
              <option value="" className="bg-white">
                {c.budgetPlaceholder}
              </option>
              {BUDGET_OPTIONS.map((opt, i) => (
                <option key={i} value={opt[lang]} className="bg-white">
                  {opt[lang]}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="text-red-400 text-xs text-center">{error}</p>
          )}

          <button
            type="submit"
            data-float-avoid
            disabled={isSubmitting}
            className="w-full min-h-14 py-5 mt-2 bg-grolow-cream text-grolow-dark font-extrabold uppercase tracking-widest text-xs hover:bg-grolow-accent transition-colors disabled:opacity-50 flex justify-center items-center gap-3">
            {isSubmitting ? c.submitting : c.submit}
            {!isSubmitting && <Arrow />}
          </button>
          <p className="text-center text-[10px] text-grolow-light/80 uppercase tracking-widest -mt-2.5">
            {c.disclaimer}
          </p>
        </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ContactSection() {
  return (
    <Suspense fallback={null}>
      <ContactForm />
    </Suspense>
  );
}
