"use client";

import { useState } from "react";
import { Phone, Send, CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";
import { businessInfo } from "@/lib/data";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    requestType: "Devis Gratuit",
    isUrgent: false,
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200" id="devis-form">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Phone Click-to-call & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-red-100 text-brand-red px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <span>Contact Direct & Devis</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Demandez Votre Devis Gratuit ou une Intervention
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              Complétez ce formulaire pour obtenir une estimation sans engagement ou convenir d'un rendez-vous sur Paris (75) ou Hauts-de-Seine (92).
            </p>

            {/* Emergency Phone Highlight */}
            <div className="bg-gradient-to-br from-brand-red to-red-700 text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-4">
              <div className="flex items-center space-x-2 text-red-200 text-xs font-extrabold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 animate-bounce" />
                <span>Urgence Électrique Immédiate ?</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black">
                Ne perdez pas de temps par formulaire !
              </h3>

              <p className="text-xs sm:text-sm text-red-100 leading-relaxed">
                Pour toute coupure de courant générale, odeur de câble brûlé ou court-circuit grave, contactez directement l'électricien d'astreinte :
              </p>

              <a
                href={businessInfo.phoneLink}
                className="w-full flex items-center justify-center space-x-3 bg-white text-brand-red hover:bg-red-50 font-black text-xl py-3.5 px-4 rounded-xl shadow-md transition-all transform hover:scale-[1.02]"
              >
                <Phone className="w-6 h-6 fill-brand-red animate-pulse" />
                <span>{businessInfo.phone}</span>
              </a>

              <div className="text-center text-[11px] text-red-200 font-medium">
                Disponible 24h/24 & 7j/7 — Ligne directe non surtaxée
              </div>
            </div>

            {/* Guarantees */}
            <div className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-brand-blue" />
                <span>Réponse sous 24h ouvrées pour les devis classiques</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-brand-blue" />
                <span>Vos données personnelles restent strictement confidentielles</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Demande transmise avec succès !
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Merci {formData.name}. Un technicien Elec-Paris étudie votre demande et vous rappelle dans les plus brefs délais au <strong className="text-slate-900">{formData.phone}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        phone: "",
                        address: "",
                        requestType: "Devis Gratuit",
                        isUrgent: false,
                        message: "",
                      });
                    }}
                    className="inline-block text-xs font-bold text-brand-blue hover:underline pt-4"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Nom */}
                    <div>
                      <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        Nom & Prénom *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="ex. Jean Dupont"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                      />
                    </div>

                    {/* Téléphone */}
                    <div>
                      <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        Téléphone portable *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="ex. 06 12 34 56 78"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Adresse / Ville */}
                    <div>
                      <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        Adresse / Code Postal (75 ou 92) *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="ex. Paris 15e ou Boulogne 92100"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                      />
                    </div>

                    {/* Type de demande */}
                    <div>
                      <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        Type d'intervention
                      </label>
                      <select
                        value={formData.requestType}
                        onChange={(e) =>
                          setFormData({ ...formData, requestType: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                      >
                        <option value="Devis Gratuit">Devis Gratuit Rénovation</option>
                        <option value="Dépannage Urgent">Dépannage Urgent 24h</option>
                        <option value="Mise aux normes">Mise aux normes NFC 15-100</option>
                        <option value="Recherche de panne">Recherche de Panne</option>
                        <option value="Diagnostic Achat">Diagnostic Sécurité Achat</option>
                        <option value="Autre">Autre demande</option>
                      </select>
                    </div>
                  </div>

                  {/* Urgence Checkbox */}
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="isUrgent"
                      checked={formData.isUrgent}
                      onChange={(e) =>
                        setFormData({ ...formData, isUrgent: e.target.checked })
                      }
                      className="w-4 h-4 text-brand-red border-red-300 rounded focus:ring-brand-red"
                    />
                    <label htmlFor="isUrgent" className="text-xs font-bold text-red-900 cursor-pointer">
                      ⚡ Cochez si votre problème nécessite une intervention sous 2h (24h/24)
                    </label>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                      Description de votre problème ou projet
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Précisez les symptômes (ex: disjoncteur différentiel qui saute au branchement du four, tableau ancien à changer...)"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-blue hover:bg-brand-darkBlue text-white font-black text-base py-4 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2"
                  >
                    {loading ? (
                      <span>Transmission en cours...</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Envoyer ma demande de devis gratuit</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
