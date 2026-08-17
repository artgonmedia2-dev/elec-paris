import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, User, ArrowRight, ShieldCheck } from "lucide-react";
import { blogPosts, businessInfo } from "@/lib/data";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Blog Électricité & Normes Paris | Conseils Elec-Paris",
  description:
    "Guides pratiques et conseils d'électriciens professionnels à Paris : normes NFC 15-100, disjoncteur qui saute, codes couleurs des fils électriques. Tél : 01 45 25 07 33",
};

export default function BlogPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-brand-darkBlue via-[#002253] to-brand-dark text-white py-16 lg:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-400/20 text-blue-300 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Conseils & Normes Électriques</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Le Blog d'Elec-Paris
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Retrouvez tous les conseils de nos artisans électriciens pour comprendre votre installation, prévenir les pannes et respecter la norme NF C 15-100.
          </p>
        </div>
      </section>

      {/* Blog Listing */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-4">
                    <span className="bg-blue-50 text-brand-blue px-3 py-1 rounded-full uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 mb-3 leading-snug hover:text-brand-blue transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="flex items-center space-x-2 text-xs text-slate-500">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>{post.author}</span>
                  </div>

                  <a
                    href={`/blog#${post.slug}`}
                    className="inline-flex items-center space-x-2 text-sm font-bold text-brand-blue hover:text-brand-darkBlue transition-colors"
                  >
                    <span>Lire l'article complet</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Expanded Article Previews */}
          <div className="space-y-12 pt-8">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Articles à la Une
              </h2>
            </div>

            {blogPosts.map((post) => (
              <div
                key={post.slug}
                id={post.slug}
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6 scroll-mt-28"
              >
                <div className="border-b border-slate-200 pb-4 space-y-2">
                  <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">
                    {post.category} — {post.date}
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {post.title}
                  </h3>
                </div>

                <div className="prose prose-slate max-w-none text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {post.content}
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <div className="flex items-center space-x-2 text-slate-700">
                    <ShieldCheck className="w-4 h-4 text-brand-blue" />
                    <span>Une question sur cet article ? Nos électriciens vous conseillent au téléphone.</span>
                  </div>
                  <a
                    href={businessInfo.phoneLink}
                    className="bg-brand-blue text-white font-bold px-4 py-2 rounded-xl shrink-0"
                  >
                    Appeler {businessInfo.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <CTABanner />
    </div>
  );
}
