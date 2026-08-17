import { Star, Quote, MapPin, CheckCircle2 } from "lucide-react";
import { testimonials } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-brand-light border-t border-slate-200" id="avis">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <div className="flex space-x-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400" />
              ))}
            </div>
            <span>98% de Satisfaction Client</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Avis & Témoignages Clients Verifiés
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Découvrez l'expérience de particuliers et professionnels ayant fait appel à Elec-Paris pour un dépannage ou des travaux.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testi, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.08}>
              <div className="h-full bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between relative group">
                <Quote className="w-8 h-8 text-blue-100 absolute top-4 right-4 pointer-events-none group-hover:text-blue-200 transition-colors" />

                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1 text-amber-400 mb-4">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-6 relative z-10">
                    "{testi.text}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-1">
                      <span>{testi.name}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    </h4>
                    <p className="text-xs text-slate-500 flex items-center space-x-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{testi.location}</span>
                    </p>
                  </div>
                  {testi.serviceCategory && (
                    <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-1 rounded">
                      {testi.serviceCategory}
                    </span>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
