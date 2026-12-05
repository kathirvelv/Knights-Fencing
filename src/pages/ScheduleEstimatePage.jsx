import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FileCheck2,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  ShieldCheck,
  CalendarCheck,
  ArrowRight,
  Compass,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HOA_BLUEPRINT_ITEMS,
  INSTALLATION_TIMELINES,
  TIME_SLOTS,
} from '../data/fences';

export default function ScheduleEstimatePage() {
  const [searchParams] = useSearchParams();
  const prefilledStyle = searchParams.get('style') || '';
  const prefilledFeet = searchParams.get('feet') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    propertyAddress: '',
    timeline: 'Immediate',
    timeSlot: TIME_SLOTS[0].value,
    notes: prefilledStyle
      ? `Interested in ${prefilledStyle}${prefilledFeet ? ` (~${prefilledFeet} linear ft)` : ''}.`
      : '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#123228] text-white py-12 sm:py-16 border-b border-[#1F4B3D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D4A853]">
              Free On-Site Boundary Measurement • Knightdale, NC
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Schedule Your On-Site Estimate
            </h1>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
              Book a free yard walkthrough and exact property-line measurement with LD-56 Knights
              Fencing—and unlock your custom HOA Submission Blueprint at no extra charge.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split Grid */}
      <section className="py-12 sm:py-16 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: HOA Approval Assistance Package Feature */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#123228] text-white p-6 sm:p-8 shadow-xl shadow-[#123228]/10 border border-[#1F4B3D] space-y-5">
                <div className="w-12 h-12 rounded-2xl bg-[#C6933A] text-[#123228] flex items-center justify-center">
                  <FileCheck2 className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D4A853]">
                    Included With Every Estimate
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-white">
                    HOA Approval Assistance Package
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
                  We bridge the gap between building and bureaucracy. Every scheduled estimate
                  unlocks our HOA Submission Blueprint, containing professional gate placement
                  diagrams and material specifications to ensure hassle-free approval.
                </p>

                <ul className="space-y-3 pt-2 border-t border-white/15">
                  {HOA_BLUEPRINT_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-stone-100">
                      <CheckCircle2
                        className="w-4 h-4 text-[#D4A853] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Call Fallback Card */}
              <div className="rounded-2xl bg-white border border-[#E6E1D6] p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E6E1D6] flex items-center justify-center text-[#C6933A] shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#5B6661]">
                      Prefer to Book by Phone?
                    </div>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-display text-lg font-extrabold text-[#123228] hover:text-[#C6933A] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#5B6661] leading-relaxed">
                  Call or text us directly for same-week boundary checks across Knightdale
                  neighborhoods, pool enclosures, and corner-lot layouts.
                </p>
              </div>
            </aside>

            {/* Right Column: Booking Form or Confirmation */}
            <div className="lg:col-span-7">
              {!submitted ? (
                <div className="rounded-3xl bg-white border border-[#E6E1D6] p-6 sm:p-8 lg:p-10 shadow-sm">
                  {prefilledStyle && (
                    <div className="mb-6 p-4 rounded-2xl bg-[#FAF8F4] border border-[#C6933A]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="text-sm text-[#123228]">
                        <span className="font-bold">Estimator Summary Attached:</span>{' '}
                        {prefilledStyle}
                        {prefilledFeet ? ` (${prefilledFeet} linear ft)` : ''}
                      </div>
                      <Link
                        to="/styles-calculator"
                        className="text-xs font-bold text-[#C6933A] hover:underline shrink-0"
                      >
                        Edit Estimate
                      </Link>
                    </div>
                  )}

                  <div className="space-y-2 mb-7">
                    <h2 className="font-display text-2xl font-extrabold text-[#123228]">
                      Request Your Free Boundary Measurement
                    </h2>
                    <p className="text-sm text-[#5B6661]">
                      Fill out the details below and we will confirm your on-site appointment
                      window promptly.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name & Contact Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="book-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#123228] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="book-name"
                          type="text"
                          required
                          placeholder="Your full name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#D8D1C2] bg-[#FAF8F4] text-sm text-[#123228] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="book-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-[#123228] mb-1.5"
                        >
                          Contact Number *
                        </label>
                        <input
                          id="book-phone"
                          type="tel"
                          required
                          placeholder="(919) 555-0142"
                          value={formData.contactNumber}
                          onChange={(e) =>
                            setFormData({ ...formData, contactNumber: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl border border-[#D8D1C2] bg-[#FAF8F4] text-sm text-[#123228] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                        />
                      </div>
                    </div>

                    {/* Property Address (Knightdale Area) */}
                    <div>
                      <label
                        htmlFor="book-address"
                        className="block text-xs font-bold uppercase tracking-wider text-[#123228] mb-1.5"
                      >
                        Property Address (Knightdale Area) *
                      </label>
                      <div className="relative">
                        <MapPin
                          className="w-4 h-4 text-[#C6933A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="book-address"
                          type="text"
                          required
                          placeholder="Street address & subdivision in Knightdale, NC"
                          value={formData.propertyAddress}
                          onChange={(e) =>
                            setFormData({ ...formData, propertyAddress: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#D8D1C2] bg-[#FAF8F4] text-sm text-[#123228] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                        />
                      </div>
                    </div>

                    {/* Desired Installation Timeline */}
                    <div className="space-y-2.5">
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#123228]">
                        Desired Installation Timeline *
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {INSTALLATION_TIMELINES.map((option) => {
                          const active = formData.timeline === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => setFormData({ ...formData, timeline: option.value })}
                              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#123228] text-white border-[#123228] shadow-sm'
                                  : 'bg-[#FAF8F4] text-[#123228] border-[#E6E1D6] hover:border-[#C6933A]'
                              }`}
                            >
                              <div className="text-sm font-bold">{option.label}</div>
                              <div
                                className={`mt-1 text-xs leading-snug ${
                                  active ? 'text-stone-300' : 'text-[#5B6661]'
                                }`}
                              >
                                {option.detail}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preferred Time Slot for Free Boundary Measurement */}
                    <div className="space-y-2.5">
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#123228]">
                        Preferred Time Slot for Free Boundary Measurement *
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {TIME_SLOTS.map((slot) => {
                          const active = formData.timeSlot === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              onClick={() => setFormData({ ...formData, timeSlot: slot.value })}
                              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#123228] text-white border-[#123228] shadow-sm'
                                  : 'bg-[#FAF8F4] text-[#123228] border-[#E6E1D6] hover:border-[#C6933A]'
                              }`}
                            >
                              <Clock
                                className={`w-4 h-4 shrink-0 ${
                                  active ? 'text-[#D4A853]' : 'text-[#C6933A]'
                                }`}
                                aria-hidden="true"
                              />
                              <div>
                                <div className="text-sm font-bold">{slot.label}</div>
                                <div
                                  className={`text-xs ${
                                    active ? 'text-stone-300' : 'text-[#5B6661]'
                                  }`}
                                >
                                  {slot.hours}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Optional Yard / Gate Notes */}
                    <div>
                      <label
                        htmlFor="book-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-[#123228] mb-1.5"
                      >
                        Yard, Pet, Pool, or Gate Notes (Optional)
                      </label>
                      <textarea
                        id="book-notes"
                        rows={3}
                        placeholder="Mention pool code requirements, double-driveway gates, slopes, or HOA deadline..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#D8D1C2] bg-[#FAF8F4] text-sm text-[#123228] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#C6933A] text-[#123228] font-extrabold text-base hover:bg-[#D4A853] shadow-md transition-all cursor-pointer"
                    >
                      <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                      <span>Schedule Free Measurement &amp; Unlock HOA Blueprint</span>
                    </button>

                    <p className="text-xs text-center text-[#5B6661] flex items-center justify-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#C6933A]" aria-hidden="true" />
                      <span>Zero obligation. Transparent upfront quoting on site.</span>
                    </p>
                  </form>
                </div>
              ) : (
                /* Confirmation State */
                <div className="rounded-3xl bg-white border border-[#C6933A]/60 p-6 sm:p-10 shadow-lg space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#123228] text-[#D4A853] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>

                  <div className="space-y-2">
                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#C6933A]">
                      Request Received • HOA Blueprint Unlocked
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#123228]">
                      Thank You, {formData.fullName}!
                    </h2>
                    <p className="text-sm sm:text-base text-[#4B5651] leading-relaxed">
                      Your Knightdale on-site boundary measurement request has been logged. Our
                      team will reach out at{' '}
                      <strong className="text-[#123228]">{formData.contactNumber}</strong> to
                      confirm your exact arrival window and prepare your HOA Submission Blueprint.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF8F4] border border-[#E6E1D6] p-5 space-y-3 text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[#5B6661] font-medium">Property Address:</span>
                      <span className="font-bold text-[#123228]">{formData.propertyAddress}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[#5B6661] font-medium">Installation Timeline:</span>
                      <span className="font-bold text-[#123228]">{formData.timeline}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[#5B6661] font-medium">Preferred Time Slot:</span>
                      <span className="font-bold text-[#123228]">{formData.timeSlot}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#123228]/5 border border-[#123228]/15 flex items-start gap-3 text-sm text-[#123228]">
                    <Compass className="w-5 h-5 text-[#C6933A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong>Fast-Track Tip:</strong> Need an urgent HOA deadline review today?
                      Call us directly at{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-bold underline hover:text-[#C6933A]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3 rounded-xl border border-[#D8D1C2] text-sm font-bold text-[#123228] hover:border-[#123228] transition-colors cursor-pointer"
                    >
                      Modify Request Details
                    </button>
                    <Link
                      to="/styles-calculator"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#123228] text-white text-sm font-bold hover:bg-[#194537] transition-colors"
                    >
                      <span>Review Fence Styles</span>
                      <ArrowRight className="w-4 h-4 text-[#D4A853]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
