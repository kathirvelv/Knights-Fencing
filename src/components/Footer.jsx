import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_INFO } from '../data/fences';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#123228] text-stone-200 border-t border-[#1F4B3D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Logo variant="light" />
            <p className="text-sm text-stone-300 leading-relaxed max-w-md">
              Trusted by hundreds of homeowners across Knightdale&apos;s newest neighborhoods.
              We build HOA-approved wood privacy, white vinyl, pool-code aluminum, and chain link
              fences with transparent upfront pricing.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-[#E5C685]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>HOA Submission Blueprint Included With Every Estimate</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#D4A853]">
              Website Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-stone-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/styles-calculator"
                  className="text-stone-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Fence Styles &amp; Cost Calculator</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/schedule-estimate"
                  className="text-stone-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Schedule On-Site Estimate</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Service Area Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#D4A853]">
              Knightdale Office &amp; Direct Line
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4A853]/60 transition-colors group"
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#C6933A] text-[#123228] shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs text-stone-400">Call or Text for Fast Service</div>
                  <div className="font-bold text-white group-hover:text-[#D4A853] transition-colors">
                    {BUSINESS_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-2.5 text-stone-300">
                <MapPin className="w-4 h-4 text-[#D4A853] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.serviceArea} — Serving new subdivisions, corner lots &amp; pool
                  enclosures.
                </span>
              </div>

              <Link
                to="/schedule-estimate"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#D4A853] hover:text-white transition-colors pt-1"
              >
                <span>Request Free Boundary Measurement</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            © {CURRENT_YEAR} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Knightdale, North Carolina • Built for Neighborhood Privacy &amp; HOA Compliance</p>
        </div>
      </div>
    </footer>
  );
}
