import type { Metadata } from "next";
import { Award, ShieldCheck, Clock, CheckCircle2, Phone, Building2 } from "lucide-react";
import { businessInfo } from "@/lib/data";
import StatsCounter from "@/components/StatsCounter";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "À Propos d'Elec-Paris | 20+ Ans d'Expérience DESA Services",
  description:
    "Découvrez Elec-Paris (DESA Services), votre entreprise d'électricité générale à Paris et Hauts-de-Seine depuis plus de 20 ans. Artisans certifiés, normes NFC 15-100 et garantie décennale. Tél : 01 45 25 07 33",
};

export default function AProposPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-brand-darkBlue via-[#002253] to-brand-dark text-white py-16 lg:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-400/20 text-blue-300 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>DESA Services — Artisan Électricien</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Plus de 20 Ans d'Excellence Électrique à Paris & 92
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Une entreprise familiale à taille humaine, dédiée à la sécurité électrique des foyers et des entreprises d'Île-de-France.
          </p>
        </div>
      </section>

      <StatsCounter />

      {/* Main Story & Values */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-brand-blue px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <span>Notre Histoire</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                Une Expertise Bâtie sur la Confiance & le Respect des Normes
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                Fondée sous l'entité <strong className="text-slate-900">DESA Services</strong>, Elec-Paris s'est développée au cœur de la région parisienne avec une ambition simple : apporter un service de dépannage réactif, honnête et d'une rigueur technique irréprochable.
              </p>

              <p className="text-slate-600 text-base leading-relaxed">
                À Paris intra-muros et dans le département des Hauts-de-Seine (92), les installations électriques anciennes des immeubles haussmanniens et copropriétés requièrent une parfaite maîtrise des risques (surchauffes, liaisons équipotentielles, défauts de terre).
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Artisans qualifiés diplômés</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Garantie Décennale AXA / SMA</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Conformité Consuel & NFC 15-100</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Astreinte d'urgence 24h/24</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
              <h3 className="text-2xl font-black text-slate-900 border-b border-slate-200 pb-4">
                Nos 4 Engagements Inviolables
              </h3>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-brand-blue flex items-center justify-center font-bold shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Intervention Rapide sans fausse promesse</h4>
                    <p className="text-xs text-slate-600 mt-1">Nous vous indiquons l'heure exacte d'arrivée de notre technicien d'astreinte selon l'état du trafic.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-brand-blue flex items-center justify-center font-bold shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Devis systématique avant travaux</h4>
                    <p className="text-xs text-slate-600 mt-1">Aucune mauvaise surprise au moment de régler : chaque centime est justifié et accepté au préalable.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-brand-blue flex items-center justify-center font-bold shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Matériel professionnel certifié</h4>
                    <p className="text-xs text-slate-600 mt-1">Nous travaillons exclusivement avec des grandes marques reconnues : Legrand, Schneider Electric, Hager.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-brand-blue flex items-center justify-center font-bold shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Suivi & Service Après-Vente</h4>
                    <p className="text-xs text-slate-600 mt-1">Un doute après une intervention ? Notre service client reste joignable au 01 45 25 07 33 pour toute question.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <CTABanner />
    </div>
  );
}
