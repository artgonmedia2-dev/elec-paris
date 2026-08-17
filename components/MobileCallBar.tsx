"use client";

import { Phone, ShieldCheck } from "lucide-react";
import { businessInfo } from "@/lib/data";

export default function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-2.5 shadow-2xl">
      <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
        <a
          href={businessInfo.phoneLink}
          className="w-full flex items-center justify-center space-x-2.5 bg-gradient-to-r from-brand-red to-red-700 active:from-red-700 active:to-brand-red text-white py-3 px-4 rounded-xl font-black text-base shadow-lg shadow-red-900/40 text-center tracking-tight transition-transform active:scale-95"
        >
          <Phone className="w-5 h-5 fill-white animate-bounce" />
          <span>Urgence 24/7 : {businessInfo.phone}</span>
        </a>
      </div>
    </div>
  );
}
