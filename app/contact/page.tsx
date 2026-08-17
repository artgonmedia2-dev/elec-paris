import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { businessInfo } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import OpeningHours from "@/components/OpeningHours";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Contact Électricien Paris & 92 | Elec-Paris 01 45 25 07 33",
  description:
    "Contactez Elec-Paris (DESA Services) pour tout dépannage électrique d'urgence 24h/24 ou devis gratuit à Paris (75) et Hauts-de-Seine (92). Téléphone direct : 01 45 25 07 33",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-brand-darkBlue via-[#002253] to-brand-dark text-white py-16 lg:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-brand-red px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Phone className="w-4 h-4 fill-brand-red" />
            <span>Contact Direct & Urgences 24/7</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Contactez Elec-Paris — DESA Services
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Besoin d'un électricien immédiatement ou d'un devis gratuit pour vos travaux ? Appelez-nous ou remplissez le formulaire ci-dessous.
          </p>
        </div>
      </section>

      {/* Quick Direct Info */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Phone Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-brand-red flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 fill-brand-red" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Téléphone Direct 24/7
                </h3>
                <a
                  href={businessInfo.phoneLink}
                  className="block text-xl font-black text-slate-900 hover:text-brand-red transition-colors"
                >
                  {businessInfo.phone}
                </a>
                <p className="text-xs text-slate-500">
                  Ligne directe astreinte urgence
                </p>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-brand-blue flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Adresse Email
                </h3>
                <a
                  href={`mailto:${businessInfo.email}`}
                  className="block text-sm font-bold text-slate-900 hover:text-brand-blue transition-colors"
                >
                  {businessInfo.email}
                </a>
                <p className="text-xs text-slate-500">
                  Réponse devis sous 24 heures
                </p>
              </div>
            </div>

            {/* Zone Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Zone d'Intervention
                </h3>
                <p className="text-sm font-bold text-slate-900">
                  Paris (75) & Hauts-de-Seine (92)
                </p>
                <p className="text-xs text-slate-500">
                  Tous arrondissements & communes
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Embedded Contact Form */}
      <ContactForm />

      {/* Opening Hours Info Section */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4">
          <OpeningHours />
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
