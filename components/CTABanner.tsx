import { Phone, Zap, ShieldAlert, ArrowRight } from "lucide-react";
import { businessInfo } from "@/lib/data";

export default function CTABanner() {
  return (
    <section className="bg-gradient-to-r from-brand-red via-red-600 to-red-800 text-white py-14 sm:py-20 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        
        <div className="inline-flex items-center space-x-2 bg-white/20 border border-white/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-white shadow-sm">
          <Zap className="w-4 h-4 fill-white" />
          <span>Intervention Dépannage 24h/24</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
          Une urgence électrique ? <br className="hidden sm:inline" />
          Ne prenez aucun risque d'incendie ou d'électrocution.
        </h2>

        <p className="text-base sm:text-xl text-red-100 max-w-2xl mx-auto font-medium">
          Électriciens qualifiés sur place en moins de 45 minutes à Paris (75) et dans l'ensemble des Hauts-de-Seine (92).
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={businessInfo.phoneLink}
            className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-white text-brand-red hover:bg-red-50 font-black text-xl sm:text-2xl py-4 px-8 rounded-2xl shadow-2xl transition-all transform hover:scale-105"
          >
            <Phone className="w-7 h-7 fill-brand-red animate-bounce" />
            <span>{businessInfo.phone}</span>
          </a>

          <a
            href="#devis-form"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-red-950/40 hover:bg-red-950/60 border border-white/40 text-white font-bold text-base py-4 px-6 rounded-2xl transition-all backdrop-blur-sm"
          >
            <span>Demander un devis en ligne</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="pt-2 text-xs text-red-200 font-semibold flex items-center justify-center space-x-4">
          <span>✓ Devis Gratuit</span>
          <span>•</span>
          <span>✓ Transparence des Prix</span>
          <span>•</span>
          <span>✓ Garantie Décennale</span>
        </div>

      </div>
    </section>
  );
}
