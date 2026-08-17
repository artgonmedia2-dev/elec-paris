"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Phone } from "lucide-react";
import { faq, businessInfo } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 border border-blue-200 px-3 py-1 rounded-full text-brand-blue text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Réponses Claires</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Questions Fréquentes sur Elec-Paris
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Retrouvez les réponses aux interrogations les plus fréquentes sur nos délais d'intervention, nos tarifs et nos garanties.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={idx} delay={idx * 0.05}>
                <div className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 bg-slate-50/50">
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between font-bold text-slate-900 text-base sm:text-lg hover:text-brand-blue transition-colors focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="pr-4">{item.question}</span>
                    <div
                      className={`w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-blue-50 text-brand-blue border-blue-200" : "text-slate-500"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                      {item.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* CTA below FAQ */}
        <div className="mt-12 text-center bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">
            Vous ne trouvez pas la réponse à votre question ?
          </h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Notre équipe d'astreinte répond immédiatement à vos demandes par téléphone 24h/24 et 7j/7.
          </p>
          <a
            href={businessInfo.phoneLink}
            className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-darkBlue text-white font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md"
          >
            <Phone className="w-4 h-4" />
            <span>Appeler le {businessInfo.phone}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
