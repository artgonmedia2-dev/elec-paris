"use client";

import Link from "next/link";
import {
  Zap,
  ShieldCheck,
  Search,
  Wrench,
  Flame,
  Cpu,
  FileCheck,
  Boxes,
  Lightbulb,
  Thermometer,
  ArrowRight,
  Phone,
} from "lucide-react";
import { services, businessInfo } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

const iconMap: Record<string, any> = {
  Zap,
  ShieldCheck,
  Search,
  Wrench,
  Flame,
  Cpu,
  FileCheck,
  Boxes,
  Lightbulb,
  Thermometer,
};

export default function ServicesGrid() {
  return (
    <section className="py-16 sm:py-24 bg-brand-light relative" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 border border-blue-200 px-3 py-1 rounded-full text-brand-blue text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 fill-brand-blue" />
            <span>Artisan Électricien Certifié</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Nos Prestations Électriques à Paris & 92
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Du dépannage express en pleine nuit à la réfection totale de votre installation électrique, Elec-Paris vous garantit une intervention aux normes NFC 15-100.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Zap;
            const isUrgent = service.urgent;

            return (
              <ScrollReveal key={service.slug} delay={index * 0.05}>
                <div
                  className={`h-full bg-white rounded-2xl p-6 sm:p-8 border transition-all duration-300 flex flex-col justify-between group hover:shadow-xl ${
                    isUrgent
                      ? "border-brand-red ring-2 ring-brand-red/20 shadow-md relative"
                      : "border-slate-200 hover:border-brand-blue"
                  }`}
                >
                  {isUrgent && (
                    <div className="absolute -top-3 right-6 bg-brand-red text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md flex items-center space-x-1">
                      <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                      <span>URGENCE 24/7</span>
                    </div>
                  )}

                  <div>
                    {/* Icon Box */}
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                        isUrgent
                          ? "bg-red-50 text-brand-red border border-red-200"
                          : "bg-blue-50 text-brand-blue border border-blue-200"
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-blue transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {service.shortDesc}
                    </p>

                    {/* Features list */}
                    <ul className="space-y-2 mb-6 border-t border-slate-100 pt-4">
                      {service.features.slice(0, 3).map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-center space-x-2 text-xs text-slate-700"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isUrgent ? "bg-brand-red" : "bg-brand-blue"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    {isUrgent ? (
                      <a
                        href={businessInfo.phoneLink}
                        className="w-full flex items-center justify-center space-x-2 bg-brand-red hover:bg-red-700 text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow-md transition-all"
                      >
                        <Phone className="w-4 h-4 fill-white" />
                        <span>Appeler : {businessInfo.phone}</span>
                      </a>
                    ) : (
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex items-center space-x-2 text-sm font-bold text-brand-blue hover:text-brand-darkBlue group-hover:translate-x-1 transition-all"
                      >
                        <span>En savoir plus</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900">
                Vous avez un projet spécifique de rénovation ou de câblage ?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600">
                Nos techniciens établissent une étude technique complète et un devis gratuit sous 24h.
              </p>
            </div>
          </div>
          <a
            href={businessInfo.phoneLink}
            className="shrink-0 bg-brand-dark hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors shadow-md flex items-center space-x-2"
          >
            <Phone className="w-4 h-4" />
            <span>Contacter un technicien</span>
          </a>
        </div>

      </div>
    </section>
  );
}
