'use client';
import { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLang } from './hooks/useLang';
import { HOME_FAQ_EN, HOME_FAQ_ES, type Faq } from '@/app/lib/content/home-faq';

gsap.registerPlugin(ScrollTrigger);



export type { Faq };

/** En móvil se ven estas primeras y el resto tras «Ver más preguntas». */
const MOBILE_VISIBLE = 5;

const COPY = {
  es: { title: "Preguntas frecuentes", more: "Ver más preguntas" },
  en: { title: "Frequently asked questions", more: "See more questions" },
} as const;

/**
 * Sin props usa el FAQ general de la home (bilingüe); las landings de nicho
 * pasan su propio `items` en español fijo, sin reaccionar al toggle.
 */
export default function FaqSection({ items }: { items?: Faq[] } = {}) {
  const lang = useLang();
  const faqList = items ?? (lang === "en" ? HOME_FAQ_EN : HOME_FAQ_ES);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const c = COPY[lang];
  const hasMore = faqList.length > MOBILE_VISIBLE;
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".faq-item", {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      }
    });
  }, { scope: sectionRef });

  return (
    <section id="faq" ref={sectionRef} className="w-full py-16 md:py-32 px-6 bg-grolow-dark border-t border-grolow-light/10">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display text-[clamp(2rem,5vw,3rem)] font-extrabold text-grolow-light tracking-tighter leading-[1.05] mb-10 md:mb-16 uppercase text-center">
          {c.title}
        </h2>

        <div className="flex flex-col gap-4">
          {faqList.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                // En móvil las preguntas de la 6 en adelante se ocultan hasta
                // pulsar «Ver más». Siguen en el DOM: el JSON-LD de FAQPage
                // describe las 11 y el texto marcado tiene que existir.
                className={`faq-item border border-grolow-light/10 bg-white/60 overflow-hidden ${
                  !showAll && index >= MOBILE_VISIBLE ? "max-md:hidden" : ""
                }`}
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full p-5 md:p-8 flex justify-between items-center gap-4 text-left hover:bg-grolow-light/4 transition-colors"
                >
                  <span className="font-display text-lg md:text-xl font-bold text-grolow-light uppercase tracking-tight">
                    {faq.q}
                  </span>
                  {/* El + gira 45° y queda como ×. */}
                  <span aria-hidden="true" className={`shrink-0 text-grolow-cyan text-2xl font-light transform transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                
                <div 
                  className={`grid transition-all duration-500 ease-in-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="p-5 md:p-8 pt-0 md:pt-0 text-grolow-light/80 text-base leading-relaxed border-t border-grolow-light/10 mt-4">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {hasMore && !showAll && (
          <div className="mt-8 flex justify-center md:hidden">
            <button
              type="button"
              data-float-avoid
              onClick={() => setShowAll(true)}
              className="inline-flex min-h-12 items-center gap-3 border border-grolow-light/25 px-6 text-sm font-bold uppercase tracking-widest text-grolow-light transition-colors hover:border-grolow-cyan hover:text-grolow-cyan">
              {c.more}
              <span aria-hidden="true">+</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}