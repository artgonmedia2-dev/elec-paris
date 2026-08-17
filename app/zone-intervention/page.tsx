import type { Metadata } from "next";
import { MapPin, Phone, CheckCircle2, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { zones, businessInfo } from "@/lib/data";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Zone d'intervention Électricien Paris (75) & Hauts-de-Seine (92)",
  description:
    "Électricien d'urgence disponible dans les 20 arrondissements de Paris et toutes les villes du 92 (Boulogne, Levallois, Neuilly, Nanterre, Courbevoie, Issy). Intervention en moins de 45 minutes. Appel : 01 45 25 07 33",
};

export default function ZoneInterventionPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-brand-darkBlue via-[#002253] to-brand-dark text-white py-16 lg:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-brand-red px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            <span>SEO Local & Réactivité</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Zone d'Intervention Électricien Paris (75) & Hauts-de-Seine (92)
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Découvrez le détail des 20 arrondissements parisiens et des 23 communes des Hauts-de-Seine couvertes 24h/24 et 7j/7 par nos électriciens qualifiés.
          </p>
        </div>
      </section>

      {/* Paris Section */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-6 gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-blue text-white font-black text-xl flex items-center justify-center shadow-md">
                  75
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    Paris Intra-Muros (Tous Arrondissements)
                  </h2>
                  <p className="text-sm text-slate-500">
                    Intervention garantie en 30 à 45 minutes jour et nuit.
                  </p>
                </div>
              </div>

              <a
                href={businessInfo.phoneLink}
                className="inline-flex items-center space-x-2 bg-brand-red text-white font-bold px-5 py-3 rounded-xl text-sm shadow-md shrink-0"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Appeler Paris : {businessInfo.phone}</span>
              </a>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {zones.paris.map((arr, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between hover:border-brand-blue hover:bg-white transition-all shadow-2xs"
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-sm font-bold text-slate-900">Électricien {arr}</span>
                  </div>
                  <span className="text-[10px] text-brand-blue font-extrabold uppercase">24h/7j</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hauts de seine section */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-6 gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-darkBlue text-white font-black text-xl flex items-center justify-center shadow-md">
                  92
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    Hauts-de-Seine (Petite Couronne 92)
                  </h2>
                  <p className="text-sm text-slate-500">
                    Couverture intégrale des 23 communes majeures.
                  </p>
                </div>
              </div>

              <a
                href={businessInfo.phoneLink}
                className="inline-flex items-center space-x-2 bg-brand-red text-white font-bold px-5 py-3 rounded-xl text-sm shadow-md shrink-0"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Appeler le 92 : {businessInfo.phone}</span>
              </a>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {zones.hautsDeSeine.map((town, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between hover:border-brand-blue hover:bg-white transition-all shadow-2xs"
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-sm font-bold text-slate-900">Électricien {town}</span>
                  </div>
                  <span className="text-[10px] text-brand-blue font-extrabold uppercase">24h/7j</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <CTABanner />
    </div>
  );
}
