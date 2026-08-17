import Link from "next/link";
import { MapPin, Check, ArrowRight, Clock, Phone } from "lucide-react";
import { zones, businessInfo } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function ServiceAreaMap() {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200" id="zone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-100 border border-red-200 px-3 py-1 rounded-full text-brand-red text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Zone de Déplacement 24/7</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Intervention Rapide à Paris (75) & Hauts-de-Seine (92)
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Nos électriciens sont stratégiquement répartis dans la capitale et la petite couronne pour garantir une arrivée sur place en moins de 45 minutes en urgence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Paris 75 Column */}
          <ScrollReveal direction="left">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm shadow-md">
                      75
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">
                        Paris Intra-Muros
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">
                        Les 20 Arrondissements sans exception
                      </p>
                    </div>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Dispo Express</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {zones.paris.map((arr, idx) => (
                    <span
                      key={idx}
                      className="bg-white border border-slate-200 hover:border-brand-blue text-slate-800 hover:text-brand-blue text-xs font-semibold px-3 py-1.5 rounded-lg shadow-2xs transition-all flex items-center space-x-1"
                    >
                      <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>{arr}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-brand-blue" />
                  <span>Temps moyen d'arrivée : 30-45 min</span>
                </span>
                <Link
                  href="/zone-intervention"
                  className="font-bold text-brand-blue hover:underline flex items-center space-x-1"
                >
                  <span>Détails SEO</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Hauts-de-Seine 92 Column */}
          <ScrollReveal direction="right">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-darkBlue text-white flex items-center justify-center font-black text-sm shadow-md">
                      92
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">
                        Hauts-de-Seine (92)
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">
                        Toutes les communes de petite couronne
                      </p>
                    </div>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Dispo Express</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {zones.hautsDeSeine.map((town, idx) => (
                    <span
                      key={idx}
                      className="bg-white border border-slate-200 hover:border-brand-blue text-slate-800 hover:text-brand-blue text-xs font-semibold px-3 py-1.5 rounded-lg shadow-2xs transition-all flex items-center space-x-1"
                    >
                      <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>{town}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-brand-blue" />
                  <span>Couverture 100% Petite Courronne</span>
                </span>
                <Link
                  href="/zone-intervention"
                  className="font-bold text-brand-blue hover:underline flex items-center space-x-1"
                >
                  <span>Détails SEO</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* CTA Bar */}
        <div className="mt-12 bg-gradient-to-r from-brand-darkBlue to-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-xl font-bold">
              Vous habitez en limite de zone ou dans la grande couronne ?
            </h4>
            <p className="text-sm text-slate-300">
              Appelez-nous directement pour vérifier la disponibilité immédiate d'un électricien à votre adresse.
            </p>
          </div>
          <a
            href={businessInfo.phoneLink}
            className="bg-brand-red hover:bg-red-700 text-white font-extrabold text-base px-6 py-3.5 rounded-xl shadow-lg transition-all shrink-0 flex items-center space-x-2"
          >
            <Phone className="w-5 h-5 fill-white" />
            <span>Vérifier mon adresse : {businessInfo.phone}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
