import { Award, Clock, Receipt, ShieldCheck } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: Award,
      title: "20+ Ans d'expérience",
      desc: "Artisan reconnu à Paris & 92",
      color: "text-blue-600 bg-blue-50 border-blue-200",
    },
    {
      icon: Clock,
      title: "Urgence 24h/24 & 7j/7",
      desc: "Dépannage rapide jour et nuit",
      color: "text-red-600 bg-red-50 border-red-200",
    },
    {
      icon: Receipt,
      title: "Devis Gratuit & Clair",
      desc: "Aucun frais caché, prix fixe",
      color: "text-amber-600 bg-amber-50 border-amber-200",
    },
    {
      icon: ShieldCheck,
      title: "Normes NFC 15-100",
      desc: "Garantie décennale & Sécurité",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    },
  ];

  return (
    <section className="bg-white py-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="flex items-center space-x-3 p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${badge.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {badge.title}
                  </h4>
                  <p className="text-xs text-slate-500 font-normal">
                    {badge.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
