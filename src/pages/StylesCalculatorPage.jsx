import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Check,
  Calculator,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Phone,
  CheckCircle2,
  Ruler,
  Layers,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FENCE_STYLES,
  LINEAR_FOOTAGE_PRESETS,
  calculateEstimateRange,
} from '../data/fences';

const STEPS = [
  { id: 1, title: 'Linear Footage', icon: Ruler },
  { id: 2, title: 'Material & Style', icon: Layers },
  { id: 3, title: 'Unlock Estimate', icon: UserCheck },
];

export default function StylesCalculatorPage() {
  const [searchParams] = useSearchParams();
  const initialStyle = searchParams.get('style');

  const [step, setStep] = useState(1);
  const [linearFeet, setLinearFeet] = useState(150);
  const [gates, setGates] = useState(1);
  const [selectedStyleId, setSelectedStyleId] = useState(
    FENCE_STYLES.some((s) => s.id === initialStyle) ? initialStyle : 'wood-privacy'
  );
  const [contact, setContact] = useState({
    name: '',
    phone: '',
    email: '',
    neighborhood: '',
  });
  const [formError, setFormError] = useState('');
  const [revealed, setRevealed] = useState(false);

  const estimate = useMemo(
    () => calculateEstimateRange(selectedStyleId, linearFeet, gates),
    [selectedStyleId, linearFeet, gates]
  );

  const handleSelectStyleFromGallery = (styleId) => {
    setSelectedStyleId(styleId);
    setRevealed(false);
    setStep(1);
    const el = document.getElementById('cost-estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRevealEstimate = (e) => {
    e.preventDefault();
    if (!contact.name.trim()) {
      setFormError('Please enter your name to unlock your custom estimate.');
      return;
    }
    if (!contact.phone.trim() && !contact.email.trim()) {
      setFormError('Please provide a phone number or email address for your quote copy.');
      return;
    }
    setFormError('');
    setRevealed(true);
  };

  const formatMoney = (amount) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#123228] text-white py-12 sm:py-16 border-b border-[#1F4B3D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D4A853]">
                Knightdale Fence Gallery &amp; Instant Estimator
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Fence Styles &amp; Interactive Cost Calculator
              </h1>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
                Compare our four proven HOA-friendly fencing systems built for North Carolina
                weather, then use our 3-step estimator below to see your project investment range
                in seconds.
              </p>
            </div>
            <a
              href="#cost-estimator"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#C6933A] text-[#123228] font-bold text-sm hover:bg-[#D4A853] transition-colors shrink-0 whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>Jump to Cost Estimator</span>
            </a>
          </div>
        </div>
      </section>

      {/* Style Gallery & Spec Breakdown */}
      <section className="py-14 sm:py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#C6933A]">
              Style Gallery &amp; Spec Breakdown
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#123228]">
              Choose the Right Fence for Your Yard &amp; HOA
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {FENCE_STYLES.map((style, index) => {
              const isSelected = selectedStyleId === style.id;
              return (
                <article
                  key={style.id}
                  className={`flex flex-col bg-white rounded-3xl overflow-hidden border transition-all ${
                    isSelected
                      ? 'border-[#C6933A] ring-2 ring-[#C6933A]/25 shadow-lg'
                      : 'border-[#E6E1D6] hover:border-[#C6933A]/50 hover:shadow-md'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                    <img
                      src={style.image}
                      alt={style.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#123228]/90 text-white text-xs font-bold backdrop-blur-sm">
                      <span className="text-[#D4A853]">0{index + 1}</span>
                      <span>•</span>
                      <span>{style.height}</span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#123228]">
                          {style.name}
                        </h3>
                        <span className="px-2.5 py-1 rounded-lg bg-[#FAF8F4] border border-[#E6E1D6] text-xs font-semibold text-[#123228]">
                          {style.maintenance}
                        </span>
                      </div>

                      <p className="text-sm sm:text-base text-[#4B5651] leading-relaxed">
                        {style.description}
                      </p>

                      <ul className="space-y-2 pt-1">
                        {style.specs.map((spec) => (
                          <li
                            key={spec}
                            className="flex items-start gap-2.5 text-sm text-[#2B3430]"
                          >
                            <Check
                              className="w-4 h-4 text-[#C6933A] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#E6E1D6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-xs font-semibold text-[#5B6661]">
                        HOA Status:{' '}
                        <span className="text-[#123228] font-bold">{style.hoaFriendly}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectStyleFromGallery(style.id)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#123228] text-white text-sm font-bold hover:bg-[#194537] transition-colors cursor-pointer"
                      >
                        <span>Calculate With This Style</span>
                        <ArrowRight className="w-4 h-4 text-[#D4A853]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 3-Step Cost Estimator */}
      <section id="cost-estimator" className="py-16 sm:py-20 bg-white border-t border-[#E6E1D6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#C6933A]">
              Instant Online Estimator
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#123228]">
              Calculate Your Fence Cost in 3 Simple Steps
            </h2>
            <p className="text-sm sm:text-base text-[#5B6661]">
              Select your approximate yard footage and preferred fence style to reveal an upfront
              installed estimate range.
            </p>
          </div>

          <div className="rounded-3xl bg-[#FAF8F4] border border-[#E6E1D6] shadow-xl shadow-[#123228]/5 overflow-hidden">
            {/* Step Progress Header */}
            <div className="bg-[#123228] px-5 py-4 sm:px-8 sm:py-5">
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {STEPS.map((s) => {
                  const Icon = s.icon;
                  const active = step === s.id;
                  const completed = step > s.id || (s.id === 3 && revealed);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        if (s.id <= step || revealed) {
                          setStep(s.id);
                        }
                      }}
                      className={`flex items-center gap-2 sm:gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-white/15 text-white ring-1 ring-[#D4A853]'
                          : completed
                          ? 'bg-[#194537] text-stone-200'
                          : 'text-stone-400 opacity-80'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                          active || completed
                            ? 'bg-[#C6933A] text-[#123228]'
                            : 'bg-white/10 text-stone-300'
                        }`}
                      >
                        {completed && !active ? (
                          <Check className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-[#D4A853] font-bold">
                          Step {s.id}
                        </div>
                        <div className="text-xs sm:text-sm font-bold truncate">{s.title}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step Body */}
            <div className="p-6 sm:p-8 lg:p-10">
              {/* STEP 1: Linear Footage */}
              {step === 1 && (
                <div className="space-y-8">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#123228]">
                      Step 1: How many linear feet of fencing do you need?
                    </h3>
                    <p className="text-sm text-[#5B6661]">
                      Most Knightdale subdivision backyards range between 150 ft and 250 ft. Pick a
                      preset or drag the slider.
                    </p>
                  </div>

                  {/* Presets */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {LINEAR_FOOTAGE_PRESETS.map((preset) => {
                      const isPreset = linearFeet === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setLinearFeet(preset)}
                          className={`px-4 py-3.5 rounded-xl font-bold text-base border transition-all cursor-pointer ${
                            isPreset
                              ? 'bg-[#123228] text-white border-[#123228] shadow-md'
                              : 'bg-white text-[#123228] border-[#E6E1D6] hover:border-[#C6933A]'
                          }`}
                        >
                          {preset} ft
                        </button>
                      );
                    })}
                  </div>

                  {/* Slider + Direct Input */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E6E1D6] space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <label
                        htmlFor="linear-feet-range"
                        className="text-sm font-bold text-[#123228]"
                      >
                        Custom Linear Footage
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          id="linear-feet-input"
                          type="number"
                          min={50}
                          max={600}
                          step={5}
                          value={linearFeet}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setLinearFeet(Number.isNaN(val) ? 100 : Math.max(50, Math.min(600, val)));
                          }}
                          className="w-24 px-3 py-1.5 rounded-lg border border-[#D8D1C2] bg-[#FAF8F4] text-right font-bold text-[#123228] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                        />
                        <span className="text-sm font-semibold text-[#5B6661]">linear ft</span>
                      </div>
                    </div>

                    <input
                      id="linear-feet-range"
                      type="range"
                      min={50}
                      max={500}
                      step={5}
                      value={Math.min(500, linearFeet)}
                      onChange={(e) => setLinearFeet(Number(e.target.value))}
                      className="w-full knight-slider"
                    />
                    <div className="flex justify-between text-xs text-[#5B6661] font-medium tabular-nums">
                      <span>50 ft</span>
                      <span>150 ft</span>
                      <span>250 ft</span>
                      <span>375 ft</span>
                      <span>500+ ft</span>
                    </div>
                  </div>

                  {/* Gate Selector */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-[#E6E1D6]">
                    <div>
                      <div className="text-sm font-bold text-[#123228]">Walk / Access Gates</div>
                      <div className="text-xs text-[#5B6661]">
                        Includes heavy-duty latches &amp; HOA placement diagram
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2">
                      {[0, 1, 2, 3].map((count) => (
                        <button
                          key={count}
                          type="button"
                          onClick={() => setGates(count)}
                          className={`px-3.5 py-2 rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
                            gates === count
                              ? 'bg-[#123228] text-white border-[#123228]'
                              : 'bg-[#FAF8F4] text-[#123228] border-[#E6E1D6] hover:border-[#C6933A]'
                          }`}
                        >
                          {count === 0 ? 'None' : `${count} ${count === 1 ? 'Gate' : 'Gates'}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C6933A] text-[#123228] font-bold text-sm hover:bg-[#D4A853] transition-colors cursor-pointer"
                    >
                      <span>Continue to Material &amp; Style</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Material / Style */}
              {step === 2 && (
                <div className="space-y-8">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#123228]">
                      Step 2: Select Your Fence Material &amp; Style
                    </h3>
                    <p className="text-sm text-[#5B6661]">
                      Selected run: <strong className="text-[#123228]">{linearFeet} linear ft</strong>{' '}
                      with <strong className="text-[#123228]">{gates}</strong>{' '}
                      {gates === 1 ? 'gate' : 'gates'}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {FENCE_STYLES.map((style) => {
                      const active = selectedStyleId === style.id;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => setSelectedStyleId(style.id)}
                          className={`flex items-center gap-4 p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                            active
                              ? 'bg-white border-[#C6933A] ring-2 ring-[#C6933A]/30 shadow-md'
                              : 'bg-white border-[#E6E1D6] hover:border-[#C6933A]/60'
                          }`}
                        >
                          <img
                            src={style.image}
                            alt={style.shortName}
                            className="w-20 h-20 rounded-xl object-cover shrink-0 bg-stone-200"
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-bold text-base text-[#123228]">
                                {style.shortName}
                              </span>
                              {active && (
                                <span className="w-5 h-5 rounded-full bg-[#123228] text-[#D4A853] flex items-center justify-center shrink-0">
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-semibold text-[#C6933A]">
                              {style.tagline}
                            </div>
                            <div className="text-xs text-[#5B6661]">{style.height}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#D8D1C2] bg-white text-[#123228] font-bold text-sm hover:border-[#123228] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Back to Footage</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C6933A] text-[#123228] font-bold text-sm hover:bg-[#D4A853] transition-colors cursor-pointer"
                    >
                      <span>Continue to Reveal Estimate</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Contact Details & Revealed Estimate */}
              {step === 3 && (
                <div className="space-y-6">
                  {!revealed ? (
                    <form onSubmit={handleRevealEstimate} className="space-y-6">
                      <div className="space-y-2">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#123228]">
                          Step 3: Enter Contact Details to Reveal Your Estimate Range
                        </h3>
                        <p className="text-sm text-[#5B6661]">
                          You selected{' '}
                          <strong className="text-[#123228]">{estimate.style.name}</strong> •{' '}
                          <strong className="text-[#123228]">{estimate.feet} linear ft</strong> •{' '}
                          <strong className="text-[#123228]">
                            {estimate.gateCount} {estimate.gateCount === 1 ? 'gate' : 'gates'}
                          </strong>
                          .
                        </p>
                      </div>

                      {formError && (
                        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-red-800">
                          {formError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="est-name"
                            className="block text-xs font-bold uppercase tracking-wider text-[#123228] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="est-name"
                            type="text"
                            required
                            placeholder="e.g., Jordan Carter"
                            value={contact.name}
                            onChange={(e) => setContact({ ...contact, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[#D8D1C2] bg-white text-sm text-[#123228] focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="est-phone"
                            className="block text-xs font-bold uppercase tracking-wider text-[#123228] mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="est-phone"
                            type="tel"
                            placeholder="(919) 555-0199"
                            value={contact.phone}
                            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[#D8D1C2] bg-white text-sm text-[#123228] focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="est-email"
                            className="block text-xs font-bold uppercase tracking-wider text-[#123228] mb-1.5"
                          >
                            Email Address (Optional)
                          </label>
                          <input
                            id="est-email"
                            type="email"
                            placeholder="you@example.com"
                            value={contact.email}
                            onChange={(e) => setContact({ ...contact, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-[#D8D1C2] bg-white text-sm text-[#123228] focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="est-subdivision"
                            className="block text-xs font-bold uppercase tracking-wider text-[#123228] mb-1.5"
                          >
                            Knightdale Subdivision (Optional)
                          </label>
                          <input
                            id="est-subdivision"
                            type="text"
                            placeholder="e.g., Knightdale Station / Cheswick"
                            value={contact.neighborhood}
                            onChange={(e) =>
                              setContact({ ...contact, neighborhood: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-[#D8D1C2] bg-white text-sm text-[#123228] focus:outline-none focus:ring-2 focus:ring-[#C6933A]"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#D8D1C2] bg-white text-[#123228] font-bold text-sm hover:border-[#123228] transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Change Style</span>
                        </button>

                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#123228] text-white font-bold text-sm hover:bg-[#194537] shadow-md transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-[#D4A853]" aria-hidden="true" />
                          <span>Reveal Instant Estimate Range</span>
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Revealed Estimate Result */
                    <div className="space-y-6">
                      <div className="p-6 sm:p-8 rounded-2xl bg-[#123228] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-2">
                          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4A853]">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>Estimate Prepared for {contact.name}</span>
                          </div>
                          <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tabular-nums text-white">
                            {formatMoney(estimate.low)} – {formatMoney(estimate.high)}
                          </div>
                          <p className="text-sm text-stone-300">
                            Estimated installed range for{' '}
                            <strong className="text-white">{estimate.feet} linear ft</strong> of{' '}
                            <strong className="text-white">{estimate.style.name}</strong> (
                            {estimate.gateCount} {estimate.gateCount === 1 ? 'gate' : 'gates'}).
                          </p>
                        </div>

                        <div className="flex flex-col gap-3 shrink-0">
                          <Link
                            to={`/schedule-estimate?style=${encodeURIComponent(
                              estimate.style.name
                            )}&feet=${estimate.feet}`}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C6933A] text-[#123228] font-bold text-sm hover:bg-[#D4A853] transition-colors whitespace-nowrap"
                          >
                            <span>Lock Quote &amp; Unlock HOA Blueprint</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                          <a
                            href={BUSINESS_INFO.phoneHref}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors whitespace-nowrap"
                          >
                            <Phone className="w-4 h-4 text-[#D4A853]" aria-hidden="true" />
                            <span>Speak With Estimator: {BUSINESS_INFO.phoneDisplay}</span>
                          </a>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl bg-white border border-[#E6E1D6]">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#C6933A]">
                            Included
                          </div>
                          <div className="mt-1 text-sm font-bold text-[#123228]">
                            Materials, Posts &amp; Concrete
                          </div>
                          <p className="mt-1 text-xs text-[#5B6661]">
                            Full turn-key installation built for NC soil &amp; terrain.
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-white border border-[#E6E1D6]">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#C6933A]">
                            Included
                          </div>
                          <div className="mt-1 text-sm font-bold text-[#123228]">
                            HOA Submission Blueprint
                          </div>
                          <p className="mt-1 text-xs text-[#5B6661]">
                            Gate diagram &amp; material specs ready for your HOA board.
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-white border border-[#E6E1D6]">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#C6933A]">
                            Zero Guesswork
                          </div>
                          <div className="mt-1 text-sm font-bold text-[#123228]">
                            Free On-Site Boundary Check
                          </div>
                          <p className="mt-1 text-xs text-[#5B6661]">
                            Exact laser measurement confirms your final penny-accurate price.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setRevealed(false);
                            setStep(1);
                          }}
                          className="text-sm font-bold text-[#123228] underline underline-offset-4 hover:text-[#C6933A] cursor-pointer"
                        >
                          Recalculate With Different Dimensions or Style
                        </button>
                        <div className="inline-flex items-center gap-1.5 text-xs text-[#5B6661]">
                          <ShieldCheck className="w-4 h-4 text-[#C6933A]" aria-hidden="true" />
                          <span>Final price confirmed after free Knightdale property measure</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
