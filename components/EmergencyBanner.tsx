import { Phone, Zap } from "lucide-react";
import { businessInfo } from "@/lib/data";

export default function EmergencyBanner() {
  return (
    <div className="bg-brand-red text-white text-xs sm:text-sm font-semibold py-2 px-4 shadow-inner relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2 animate-pulse">
          <span className="bg-white text-brand-red p-1 rounded-full text-xs font-black">
            <Zap className="w-3.5 h-3.5 fill-brand-red" />
          </span>
          <span className="tracking-wide uppercase font-bold text-[11px] sm:text-xs">
            Intervention Dépannage Urgent 24h/24 & 7j/7
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <span className="hidden md:inline text-red-100 font-normal text-xs">
            Paris (75) & Hauts-de-Seine (92)
          </span>
          <a
            href={businessInfo.phoneLink}
            className="flex items-center space-x-1.5 bg-white text-brand-red hover:bg-red-50 font-bold px-3 py-1 rounded-full text-xs sm:text-sm transition-all transform hover:scale-105 shadow-sm"
          >
            <Phone className="w-3.5 h-3.5 animate-bounce" />
            <span>{businessInfo.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
