import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Calculator,
  MapPin,
  FileCheck2,
  Ruler,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_US, FENCE_STYLES } from '../data/fences';

const WHY_ICONS = {
  'local-experts': MapPin,
  'hoa-process': FileCheck2,
  'zero-guesswork': Ruler,
};

export default function HomePage() {
  return (
    <div>
      {/* Hero Section (Above the Fold) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F4] via-[#FAF8F4] to-[#F3EFE6] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Subtle decorative background accents */}
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#C6933A]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 -left-24 w-[340px] h-[340px] rounded-full bg-[#123228]/5 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123228]/8 border border-[#123228]/15 text-[#123228] text-xs sm:text-sm font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#C6933A] shrink-0" aria-hidden="true" />
                <span>Knightdale, NC • Trusted by New Subdivision Homeowners</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#123228] leading-[1.12]">
                Secure Your Privacy. Beautifully Built Fences for Knightdale&apos;s New
                Neighborhoods.
              </h1>

              <p className="text-base sm:text-lg text-[#4B5651] leading-relaxed max-w-2xl">
                Hundreds of your neighbors trust LD-56 Knights Fencing to transform their yards into
                private sanctuaries. Fast installations, HOA-approved designs, and premium materials
                built to last.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  to="/styles-calculator"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#123228] text-white font-bold text-base shadow-lg shadow-[#123228]/15 hover:bg-[#194537] transition-all"
                >
                  <Calculator className="w-5 h-5 text-[#D4A853] shrink-0" aria-hidden="true" />
                  <span>Calculate Your Fence Cost Instantly</span>
                </Link>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-white border-2 border-[#123228]/20 text-[#123228] font-bold text-base hover:border-[#C6933A] hover:bg-[#FAF8F4] transition-all"
                >
                  <Phone className="w-5 h-5 text-[#C6933A] shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              {/* Micro-trust indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#E6E1D6]">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#2B3430]">
                  <CheckCircle2 className="w-4 h-4 text-[#C6933A] shrink-0" aria-hidden="true" />
                  <span>HOA Spec Package</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#2B3430]">
                  <CheckCircle2 className="w-4 h-4 text-[#C6933A] shrink-0" aria-hidden="true" />
                  <span>Boundary Checked</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#2B3430]">
                  <CheckCircle2 className="w-4 h-4 text-[#C6933A] shrink-0" aria-hidden="true" />
                  <span>Fast NC Installs</span>
                </div>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden bg-[#123228] shadow-2xl shadow-[#123228]/15 border border-[#E6E1D6]">
                <div className="aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/hero-fence.jpg"
                    alt="Freshly installed 6ft privacy fence in a sunny Knightdale, NC residential backyard"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Clean bottom caption bar aligned inside frame */}
                <div className="bg-[#123228] text-white px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#D4A853]">
                      Built for Knightdale Living
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-white">
                      HOA-Ready Layouts &amp; Concrete-Set Posts
                    </div>
                  </div>
                  <Link
                    to="/schedule-estimate"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#C6933A] text-[#123228] text-xs sm:text-sm font-bold hover:bg-[#D4A853] transition-colors shrink-0 whitespace-nowrap"
                  >
                    <span>Book Free Measure</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Value Proposition */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#C6933A]">
              Why Choose LD-56 Knights Fencing
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#123228]">
              Crafted for Knightdale Yards &amp; Subdivision Standards
            </h2>
            <p className="text-sm sm:text-base text-[#5B6661]">
              From brand-new closings to established backyards, we make privacy fencing simple,
              compliant, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = WHY_ICONS[item.id] || ShieldCheck;
              return (
                <article
                  key={item.id}
                  className="h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#E6E1D6] hover:border-[#C6933A]/60 hover:shadow-md transition-all"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#123228] text-[#D4A853] flex items-center justify-center shadow-sm">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#123228]">{item.title}</h3>
                    <p className="text-sm sm:text-base text-[#4B5651] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E6E1D6] text-xs font-bold uppercase tracking-wider text-[#123228]">
                    {item.highlight}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fence Styles Preview Grid */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#C6933A]">
                Popular Neighborhood Styles
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#123228]">
                Compare Styles &amp; Estimate Your Yard
              </h2>
            </div>
            <Link
              to="/styles-calculator"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#123228] hover:text-[#C6933A] transition-colors shrink-0"
            >
              <span>Explore All Specs &amp; Cost Calculator</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FENCE_STYLES.map((style) => (
              <div
                key={style.id}
                className="group h-full flex flex-col bg-white rounded-2xl border border-[#E6E1D6] overflow-hidden hover:shadow-lg hover:border-[#C6933A]/50 transition-all"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-stone-200">
                  <img
                    src={style.image}
                    alt={style.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#FAF8F4] border border-[#E6E1D6] text-[11px] font-bold uppercase tracking-wider text-[#123228]">
                      {style.hoaFriendly}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#123228]">{style.name}</h3>
                    <p className="text-sm text-[#5B6661] leading-relaxed line-clamp-3">
                      {style.description}
                    </p>
                  </div>
                  <Link
                    to={`/styles-calculator?style=${style.id}#cost-estimator`}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E6E1D6] text-xs font-bold text-[#123228] group-hover:bg-[#123228] group-hover:text-white group-hover:border-[#123228] transition-colors"
                  >
                    <span>Estimate This Style</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner: HOA Blueprint & On-Site Estimate */}
      <section className="py-14 sm:py-16 bg-[#123228] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#194537] to-[#123228] border border-white/15 p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4A853]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Includes Free HOA Submission Blueprint</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Ready for Your Private Sanctuary in Knightdale?
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Start with an instant cost range online or book your free on-site boundary
                measurement—complete with gate placement diagrams and material specs for your HOA.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                to="/styles-calculator"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#C6933A] text-[#123228] font-bold text-sm hover:bg-[#D4A853] transition-colors whitespace-nowrap"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Calculate Fence Cost</span>
              </Link>
              <Link
                to="/schedule-estimate"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white font-bold text-sm hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <Clock className="w-4 h-4 text-[#D4A853]" aria-hidden="true" />
                <span>Schedule On-Site Estimate</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
