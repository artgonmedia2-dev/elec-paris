import type { Metadata } from "next";
import { Phone, CheckCircle2, Zap, ArrowRight, ShieldCheck } from "lucide-react";
import { services, businessInfo } from "@/lib/data";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Nos Services Électriques Paris & Hauts-de-Seine (92) | Elec-Paris",
  description:
    "Découvrez l'ensemble de nos prestations électriques à Paris 75 et dans le 92 : dépannage urgent 24h/24, mise aux normes NFC 15-100, tableau électrique, rénovation. Tél : 01 45 25 07 33",
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-brand-darkBlue via-[#002253] to-brand-dark text-white py-16 lg:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-cyan/20 border border-brand-cyan/40 px-3 py-1 rounded-full text-brand-cyan text-xs font-bold uppercase tracking-wider">
            <span>Catalogue de Prestations</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Services Électriques Professionnels à Paris & 92
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            De la petite réparation domestique à la rénovation complète de locaux professionnels, découvrez nos interventions garanties et conformes à la norme NFC 15-100.
          </p>
        </div>
      </section>

      {/* Detailed Services Listing */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((service, index) => (
            <div
              key={service.slug}
              id={service.slug}
              className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm grid lg:grid-cols-12 gap-8 items-center scroll-mt-28"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue font-bold flex items-center justify-center text-sm">
                    0{index + 1}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {service.title}
                  </h2>
                  {service.urgent && (
                    <span className="bg-brand-red text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      Urgence 24/7
                    </span>
                  )}
                </div>

                <p className="text-slate-600 text-base leading-relaxed">
                  {service.fullDesc}
                </p>

                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                    Inclus dans cette prestation :
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 text-center">
                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                  Besoin d'un tarif ou d'une intervention ?
                </div>

                {service.urgent ? (
                  <a
                    href={businessInfo.phoneLink}
                    className="w-full flex items-center justify-center space-x-2 bg-brand-red hover:bg-red-700 text-white font-black py-3.5 px-4 rounded-xl text-sm shadow-md transition-all"
                  >
                    <Phone className="w-4 h-4 fill-white" />
                    <span>Dépannage : {businessInfo.phone}</span>
                  </a>
                ) : (
                  <a
                    href="/#devis-form"
                    className="w-full flex items-center justify-center space-x-2 bg-brand-blue hover:bg-brand-darkBlue text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-md transition-all"
                  >
                    <span>Demander un devis gratuit</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}

                <div className="text-[11px] text-slate-500 flex items-center justify-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Devis préalable gratuit sans engagement</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
