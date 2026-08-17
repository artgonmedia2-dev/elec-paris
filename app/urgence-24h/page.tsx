import type { Metadata } from "next";
import { Phone, Zap, Clock, ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { businessInfo } from "@/lib/data";
import CTABanner from "@/components/CTABanner";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Dépannage Électrique Urgence 24h/24 Paris & 92 | Elec-Paris",
  description:
    "Intervention électricien d'urgence 24h/24 et 7j/7 en moins de 45 minutes sur Paris (75) et Hauts-de-Seine (92). Disjoncteur qui saute, coupure générale, court-circuit. Tél : 01 45 25 07 33",
};

export default function Urgence24hPage() {
  const steps = [
    {
      num: "01",
      title: "Appel Direct D'Astreinte",
      desc: "Appelez le 01 45 25 07 33. Un électricien qualifié prend votre appel immédiatement sans intermédiaire.",
    },
    {
      num: "02",
      title: "Diagnostic Téléphonique & Tarification",
      desc: "Analyse initiale du risque (fuite de courant, court-circuit). Confirmation du tarif de déplacement et de main-d'œuvre.",
    },
    {
      num: "03",
      title: "Arrivée Express sur Place (< 45 min)",
      desc: "Un technicien équipé de pièces de rechange et d'outils de mesure intervient à votre adresse à Paris ou 92.",
    },
    {
      num: "04",
      title: "Mise en Sécurité & Réparation",
      desc: "Neutralisation du danger immédiat, remplacement des éléments défectueux et remise en service du courant.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Dedicated Urgence */}
      <section className="bg-gradient-to-b from-brand-red via-red-900 to-brand-dark text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 text-center lg:text-left">
          
          <div className="inline-flex items-center space-x-2 bg-white/20 border border-white/40 px-3.5 py-1.5 rounded-full">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
            <span className="text-xs font-black text-white uppercase tracking-wider">
              Service d'Astreinte Permanent 24h/24 — 7j/7
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Électricien Urgence 24h/24 <br />
            <span className="text-red-200">Paris (75) & Hauts-de-Seine (92)</span>
          </h1>

          <p className="text-base sm:text-xl text-red-100 max-w-2xl font-normal leading-relaxed">
            Coupure générale de courant, tableau électrique qui fume, disjoncteur principal bloqué ? Nos techniciens interviennent chez vous jour et nuit en moins de 45 minutes.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href={businessInfo.phoneLink}
              className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-white text-brand-red hover:bg-red-50 font-black text-xl px-8 py-4 rounded-xl shadow-2xl transition-all transform hover:scale-105"
            >
              <Phone className="w-6 h-6 fill-brand-red animate-pulse" />
              <span>Appeler maintenant : {businessInfo.phone}</span>
            </a>

            <div className="text-xs text-red-200 font-semibold text-center sm:text-left">
              Intervention moyenne : 30-45 minutes <br />
              Tarif fixe annoncé au téléphone
            </div>
          </div>

        </div>
      </section>

      {/* Emergency Situations Handled */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-black text-slate-900">
              Panne Électrique : Situations Traitées en Urgence
            </h2>
            <p className="text-slate-600">
              Nos électriciens sont préparés à résoudre immédiatement toutes les pannes critiques sans distinction d'heure.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-red-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-brand-red flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Disjoncteur Général Bloqué</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Le disjoncteur Enedis ou différentiel saute dès qu'il est réarmé. Nous recherchons la fuite à la terre et isolons l'équipement défaillant.
              </p>
            </div>

            <div className="bg-white border border-red-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-brand-red flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Odeur de Brûlé / Étincelles</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Un grésillement ou une odeur de plastique fendu au niveau du tableau ou d'une prise représente un risque imminent d'incendie. Coupez le courant et appelez-nous.
              </p>
            </div>

            <div className="bg-white border border-red-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-brand-red flex items-center justify-center">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Coupure de Courant Partielle</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Plus de lumière, plus de réfrigérateur ni de chauffage sur un secteur du logement. Diagnostic précis des fusibles et lignes sous saignée.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intervention Process */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-brand-blue px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <span>Transparence Totale</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Comment se déroule notre intervention d'urgence ?
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative">
                <span className="text-4xl font-black text-brand-blue/20 absolute top-4 right-4">
                  {step.num}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2 relative z-10">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center max-w-2xl mx-auto space-y-4">
            <h3 className="text-xl font-extrabold text-brand-red">
              Besoin d'un électricien en urgence tout de suite ?
            </h3>
            <a
              href={businessInfo.phoneLink}
              className="inline-flex items-center space-x-2 bg-brand-red hover:bg-red-700 text-white font-black px-6 py-3.5 rounded-xl shadow-md text-base"
            >
              <Phone className="w-5 h-5 fill-white" />
              <span>{businessInfo.phone}</span>
            </a>
          </div>
        </div>
      </section>

      <FAQSection />
      <CTABanner />
    </div>
  );
}
