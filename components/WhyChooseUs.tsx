import { Award, Clock, Receipt, BadgeCheck, Zap } from "lucide-react";
import { whyUs } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

const iconMap: Record<string, any> = {
  Award,
  Clock,
  Receipt,
  BadgeCheck,
};

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200" id="pourquoi-nous">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 border border-blue-200 px-3 py-1 rounded-full text-brand-blue text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 fill-brand-blue" />
            <span>Engagements Qualité DESA Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Pourquoi Faire Confiance à Elec-Paris ?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Une réputation bâtie depuis plus de 20 ans sur la rigueur technique, le respect des délais et une transparence totale envers nos clients.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {whyUs.map((item, idx) => {
            const Icon = iconMap[item.icon] || Award;
            return (
              <ScrollReveal key={idx} delay={idx * 0.08}>
                <div className="h-full bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 hover:bg-white hover:shadow-xl transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-2xl bg-brand-blue text-white flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-blue transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
