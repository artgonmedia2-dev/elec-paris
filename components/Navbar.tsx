"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ShieldCheck, Clock, Zap } from "lucide-react";
import { businessInfo } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Urgence 24h/24", href: "/urgence-24h", badge: "24h/7j" },
    { name: "Nos Services", href: "/services" },
    { name: "Zone 75 & 92", href: "/zone-intervention" },
    { name: "Tarifs & Devis", href: "/tarifs" },
    { name: "À propos", href: "/a-propos" },
    { name: "Contact", href: "/contact" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2.5"
          : "bg-white border-b border-slate-100 py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Subtitle */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-44 h-12 sm:w-52 sm:h-14 transition-transform group-hover:scale-105">
              <Image
                src="/logo-elec-01.png"
                alt="Elec-Paris DESA Services"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
            <div className="hidden xl:flex flex-col border-l border-slate-200 pl-3">
              <span className="text-[11px] font-bold text-brand-dark uppercase tracking-wider">
                DESA Services
              </span>
              <span className="text-[10px] text-slate-500 font-medium">
                Électricien Paris & 92
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-xs xl:text-sm font-semibold transition-colors relative flex items-center space-x-1 ${
                    isActive
                      ? "text-brand-blue bg-blue-50/80 font-bold"
                      : "text-slate-700 hover:text-brand-blue hover:bg-slate-50"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="bg-brand-red text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-tighter">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Call CTA */}
          <div className="hidden sm:flex items-center space-x-3">
            <div className="text-right hidden xl:block">
              <div className="text-[10px] uppercase font-extrabold text-brand-red tracking-wider flex items-center justify-end space-x-1">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-ping inline-block"></span>
                <span>Urgence 24/7</span>
              </div>
              <div className="text-xs font-semibold text-slate-600">
                Devis Gratuit sans engagement
              </div>
            </div>

            <a
              href={businessInfo.phoneLink}
              className="flex items-center space-x-2 bg-brand-blue hover:bg-brand-darkBlue text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>{businessInfo.phone}</span>
            </a>
          </div>

          {/* Mobile menu button & quick phone link */}
          <div className="flex lg:hidden items-center space-x-2">
            <a
              href={businessInfo.phoneLink}
              className="flex items-center space-x-1 bg-brand-red text-white px-3 py-2 rounded-lg text-xs font-bold shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 fill-white animate-pulse" />
              <span>Appeler</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-3 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-brand-red uppercase tracking-wider">
                ⚡ Dépannage Express 24h/24
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {businessInfo.phone}
              </div>
            </div>
            <a
              href={businessInfo.phoneLink}
              className="bg-brand-red text-white px-4 py-2 rounded-lg font-bold text-xs shadow-md"
            >
              Appeler Now
            </a>
          </div>

          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-between ${
                  isActive
                    ? "bg-brand-blue text-white font-bold"
                    : "text-slate-800 hover:bg-slate-100"
                }`}
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white text-brand-blue"
                        : "bg-brand-red text-white"
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1.5 px-2">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-brand-blue" />
              <span>Garantie Décennale & Norme NFC 15-100</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-brand-blue" />
              <span>Paris 75 & Hauts-de-Seine 92</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
