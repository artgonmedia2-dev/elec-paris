import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ShieldCheck, Zap } from "lucide-react";
import { businessInfo, services } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-slate-400 border-t border-slate-800 pt-16 pb-24 lg:pb-12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="relative w-48 h-12 bg-white/10 p-2 rounded-xl border border-slate-700">
              <Image
                src="/logo-elec-01.png"
                alt="Elec-Paris DESA Services"
                fill
                className="object-contain object-left p-1"
              />
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-200">Elec-Paris — DESA Services</strong> est votre artisan électricien de confiance sur Paris (75) et les Hauts-de-Seine (92) depuis plus de 20 ans.
            </p>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-white font-bold">
                <ShieldCheck className="w-4 h-4 text-brand-cyan shrink-0" />
                <span>Norme NF C 15-100 & Décennale</span>
              </div>
              <div className="flex items-center space-x-2 text-white font-bold">
                <Zap className="w-4 h-4 text-brand-red shrink-0" />
                <span>Astreinte Urgence 24h/24 & 7j/7</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-base font-bold text-white uppercase tracking-wider text-xs border-b border-slate-800 pb-2">
              Navigation Rapide
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/urgence-24h" className="text-brand-red font-bold hover:underline">
                  ⚡ Urgence Électrique 24h/24
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Nos 10 Prestations Électriques
                </Link>
              </li>
              <li>
                <Link href="/zone-intervention" className="hover:text-white transition-colors">
                  Zone Paris (75) & Hauts-de-Seine (92)
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="hover:text-white transition-colors">
                  Tarifs & Devis Gratuit
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-white transition-colors">
                  À propos (20 ans d'expertise)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Prise de RDV
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog & Conseils Sécurité
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services Featured */}
          <div className="space-y-3">
            <h4 className="text-base font-bold text-white uppercase tracking-wider text-xs border-b border-slate-800 pb-2">
              Services Fréquents
            </h4>
            <ul className="space-y-2 text-xs">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="hover:text-white transition-colors flex items-center space-x-1"
                  >
                    <span className="text-brand-cyan">›</span>
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white uppercase tracking-wider text-xs border-b border-slate-800 pb-2">
              Contact Direct
            </h4>

            <div className="space-y-3 text-xs">
              <a
                href={businessInfo.phoneLink}
                className="flex items-center space-x-3 bg-brand-red text-white p-3 rounded-xl font-black text-sm shadow-md hover:bg-red-700 transition-colors"
              >
                <Phone className="w-4 h-4 fill-white animate-pulse" />
                <span>{businessInfo.phone}</span>
              </a>

              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                <span>{businessInfo.email}</span>
              </div>

              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                <span>Paris (75) & Hauts-de-Seine (92) — Petite Couronne</span>
              </div>

              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Urgences 24h/24 & 7j/7</div>
                  <div className="text-slate-400">Bureaux : Lun-Ven 8h-19h</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Notice */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © 2026 Elec-Paris — DESA Services. Tous droits réservés.
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/contact" className="hover:text-slate-400">
              Mentions Légales
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-slate-400">
              Politique de Confidentialité
            </Link>
            <span>•</span>
            <Link href="/tarifs" className="hover:text-slate-400">
              Devis Gratuit
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
