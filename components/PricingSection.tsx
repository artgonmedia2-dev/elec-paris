import { Check, Phone, ArrowRight, ShieldCheck, Tag } from "lucide-react";
import { pricing, businessInfo } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function PricingSection() {
  return (
    <section className="py-16 sm:py-24 bg-brand-darkBlue text-white relative overflow-hidden" id="tarifs">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Tag className="w-3.5 h-3.5" />
            <span>Transparence Tarifaire Totale</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Tarifs Réalistes & Sans Surprise
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Chez Elec-Paris (DESA Services), chaque tarif est expliqué en amont. Aucun travail n'est commencé sans votre validation préalable du devis gratuit.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {pricing.map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div
                className={`h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  item.highlighted
                    ? "bg-gradient-to-b from-slate-900 via-brand-dark to-slate-900 border-2 border-brand-cyan shadow-2xl scale-105 z-20"
                    : "bg-slate-900/80 border border-slate-800 hover:border-slate-700"
                }`}
              >
                {item.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-cyan text-brand-dark font-black text-[11px] uppercase tracking-widest px-4 py-1 rounded-full shadow-md">
                    Recommandé
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  
                  <div className="my-4 flex items-baseline space-x-1">
                    <span className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-200">
                      {item.price}
                    </span>
                    {item.unit && (
                      <span className="text-sm font-semibold text-slate-400">
                        {item.unit}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="bg-slate-800/80 rounded-xl p-3.5 text-xs text-slate-300 border border-slate-700/60 mb-6 flex items-start space-x-2">
                    <ShieldCheck className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                    <span>{item.note}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  {item.highlighted ? (
                    <a
                      href="#devis-form"
                      className="w-full flex items-center justify-center space-x-2 bg-brand-cyan hover:bg-cyan-400 text-brand-dark font-black py-3 px-4 rounded-xl text-sm transition-all shadow-md"
                    >
                      <span>Obtenir mon devis gratuit</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <a
                      href={businessInfo.phoneLink}
                      className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl text-sm border border-slate-700 transition-all"
                    >
                      <Phone className="w-4 h-4 text-brand-red" />
                      <span>{businessInfo.phone}</span>
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mandatory Legal Disclaimer */}
        <div className="mt-12 text-center text-xs text-slate-400 max-w-2xl mx-auto space-y-1">
          <p>
            * <strong className="text-slate-200">Mention obligatoire :</strong> Pièces détachées et matériel d'installation non inclus dans les tarifs horaires de base. Devis détaillé remis gratuitement avant tous travaux.
          </p>
          <p>
            Majoration éventuelle pour les interventions de nuit (22h-06h) et jours fériés annoncée dès la prise d'appel.
          </p>
        </div>

      </div>
    </section>
  );
}
