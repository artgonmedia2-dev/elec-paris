import type { Metadata } from "next";
import { Phone, Tag, ShieldCheck, CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";
import { pricing, businessInfo } from "@/lib/data";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Tarifs Électricien Paris & 92 | Devis Gratuit Elec-Paris",
  description:
    "Grille tarifaire claire et transparente pour dépannage électrique et travaux à Paris 75 et Hauts-de-Seine 92. Forfait dépannage dès 120€ TTC. Devis gratuit sans engagement. Tél : 01 45 25 07 33",
};

export default function TarifsPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-brand-darkBlue via-[#002253] to-brand-dark text-white py-16 lg:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Tag className="w-4 h-4" />
            <span>Transparence & Pas de Frais Cachés</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Tarifs Électricien Paris (75) & Hauts-de-Seine (92)
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Chez Elec-Paris (DESA Services), nous garantissons une transparence tarifaire absolue : devis gratuit et prix annoncé avant le début des travaux.
          </p>
        </div>
      </section>

      {/* Embedded Pricing Cards */}
      <PricingSection />

      {/* What is Included / Excluded */}
      <section className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-black text-slate-900">
              Ce qui est inclus dans nos interventions
            </h2>
            <p className="text-sm text-slate-600">
              Chaque devis ou forfait d'intervention comprend des engagements de qualité stricts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-center space-x-2 text-emerald-700 font-extrabold text-base">
                <CheckCircle2 className="w-5 h-5" />
                <span>Ce qui est systématiquement inclus</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>Déplacement d'un électricien diplômé et expérimenté sur Paris et 92.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>Diagnostic de la panne et test d'isolement du circuit.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>Remise d'un devis gratuit et explications claires.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>Garantie de conformité NF C 15-100 et nettoyage de fin de chantier.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-center space-x-2 text-amber-700 font-extrabold text-base">
                <AlertCircle className="w-5 h-5" />
                <span>Précisions sur les fournitures & horaires</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start space-x-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span><strong>Matériel :</strong> Disjoncteurs, prises, câbles et appareillages sont chiffrés à prix d'usine sur devis séparé.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span><strong>Interventions de nuit / week-end :</strong> Une majoration d'astreinte est communiquée en toute clarté par téléphone avant l'envoi du technicien.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span><strong>Acceptation :</strong> Vous n'avez aucune obligation de signer si le devis ne vous convient pas.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      <FAQSection />
      <CTABanner />
    </div>
  );
}
