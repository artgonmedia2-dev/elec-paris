"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, ShieldCheck, Clock, FileCheck, CheckCircle2, Zap, ArrowRight } from "lucide-react";
import { businessInfo } from "@/lib/data";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-brand-darkBlue via-[#002253] to-brand-dark text-white overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background Decorative Patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00B4D8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-cyan/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 bg-brand-red/20 border border-brand-red/40 px-3.5 py-1.5 rounded-full">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-ping" />
              <span className="text-xs font-bold text-red-200 uppercase tracking-wider">
                🔴 Dépannage Urgent 24h/24 & 7j/7
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Électricien Paris <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-blue-200 to-white">
                & Hauts-de-Seine (92)
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              Dépannage urgent, recherche de pannes, installation et mise aux normes NFC 15-100.
              <strong className="text-white font-semibold"> Plus de 20 ans d'expérience</strong> au service des particuliers et professionnels.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={businessInfo.phoneLink}
                className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-gradient-to-r from-brand-red to-red-700 hover:from-red-600 hover:to-red-800 text-white font-extrabold text-lg sm:text-xl px-7 py-4 rounded-xl shadow-xl shadow-red-900/30 hover:shadow-red-700/50 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Phone className="w-6 h-6 fill-white animate-bounce" />
                <span>Appeler : {businessInfo.phone}</span>
              </a>

              <a
                href="#devis-form"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-base px-6 py-4 rounded-xl transition-colors backdrop-blur-sm"
              >
                <span>Devis gratuit en ligne</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Trust Bullet Points */}
            <div className="pt-4 border-t border-slate-700/60 grid grid-cols-3 gap-2 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                <span className="text-xs sm:text-sm text-slate-200 font-medium">Devis Gratuit</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                <span className="text-xs sm:text-sm text-slate-200 font-medium">Intervention &lt; 1h</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                <span className="text-xs sm:text-sm text-slate-200 font-medium">Garantie Décennale</span>
              </div>
            </div>
          </div>

          {/* Side Image + Emergency Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Featured Image */}
            <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden border-2 border-slate-700/80 shadow-2xl group">
              <Image
                src="/electricien-a-Paris.png"
                alt="Électricien professionnel à Paris et Hauts-de-Seine - DESA Services"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-bold text-white bg-brand-blue/80 backdrop-blur-md px-3 py-1 rounded-full border border-blue-400/40">
                  Artisan Électricien Paris & 92
                </span>
              </div>
            </div>

            {/* Emergency Card */}
            <div className="bg-slate-900/80 border border-slate-700/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-red text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-sm">
                24h/24 & 7j/7
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-brand-blue/30 border border-brand-blue/50 flex items-center justify-center text-brand-cyan">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Dépannage Électrique Express</h3>
                  <p className="text-xs text-slate-400">Paris (tous arrondissements) & 92</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 text-sm text-slate-300 border-t border-slate-800">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Arrivée rapide :</span> Moins d'une heure pour les coupures totales et dangers.
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Sécurité & Normes :</span> Diagnostic conforme NF C 15-100 immédiat.
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <FileCheck className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Prix Transparents :</span> Forfait à partir de 120€ TTC annoncé avant travaux.
                  </div>
                </div>
              </div>

              {/* Call-to-action box inside card */}
              <div className="bg-gradient-to-r from-red-950/70 to-slate-900 border border-brand-red/30 rounded-xl p-4 text-center space-y-2">
                <div className="text-xs text-red-200 uppercase font-bold tracking-wider">
                  Une urgence en ce moment ?
                </div>
                <a
                  href={businessInfo.phoneLink}
                  className="block text-2xl font-black text-white hover:text-red-300 transition-colors"
                >
                  {businessInfo.phone}
                </a>
                <p className="text-[11px] text-slate-400">Appel direct non surtaxé — Électricien d'astreinte</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
