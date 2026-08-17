import { Clock, CheckCircle2, Phone } from "lucide-react";
import { businessInfo } from "@/lib/data";

export default function OpeningHours() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
      <div className="flex items-center space-x-3 border-b border-slate-100 pb-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-base font-bold text-slate-900">Horaires d'Ouverture</h4>
          <span className="text-xs text-slate-500">Paris (75) & Hauts-de-Seine (92)</span>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-ping" />
            <span className="font-extrabold text-brand-red text-xs uppercase tracking-wider">
              Astreinte Urgence
            </span>
          </div>
          <span className="font-black text-slate-900 text-xs sm:text-sm">24h/24 — 7j/7</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs sm:text-sm">
          <span className="font-semibold text-slate-700">Secrétariat & Rendez-vous :</span>
          <span className="font-bold text-slate-900">Lun-Ven 8h - 19h</span>
        </div>
      </div>

      <div className="pt-2 text-center">
        <a
          href={businessInfo.phoneLink}
          className="inline-flex items-center space-x-2 text-xs font-bold text-brand-blue hover:underline"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Appeler le secrétariat : {businessInfo.phone}</span>
        </a>
      </div>
    </div>
  );
}
