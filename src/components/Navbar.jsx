import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calculator, CalendarCheck } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_INFO } from '../data/fences';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Fence Styles & Calculator', to: '/styles-calculator' },
  { label: 'Schedule Estimate', to: '/schedule-estimate' },
];

export default function Navbar() {
  const [openForPath, setOpenForPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const mobileOpen = openForPath === location.pathname;

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Subtle elevation shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 border-b border-[#E6E1D6] bg-white/95 backdrop-blur-md ${
        scrolled ? 'shadow-md shadow-[#123228]/5' : ''
      }`}
    >
      {/* Top Local Service Bar (Desktop) */}
      <div className="hidden md:block bg-[#123228] text-stone-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <p className="truncate font-medium">
            Serving Knightdale, NC Subdivisions • Fast Installations &amp; HOA Submission Packages Included
          </p>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#D4A853] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call Direct: {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label="LD-56 Knights Fencing Home"
            className="min-w-0 shrink focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6933A] rounded-xl"
          >
            <Logo variant="dark" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 bg-[#FAF8F4] p-1.5 rounded-full border border-[#E6E1D6]"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? 'bg-[#123228] text-white shadow-sm'
                      : 'text-[#2B3430] hover:text-[#123228] hover:bg-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#123228] border border-[#D8D1C2] bg-[#FAF8F4] hover:border-[#123228] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#C6933A]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/styles-calculator"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[#C6933A] text-[#123228] hover:bg-[#D4A853] shadow-sm transition-all whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>Instant Cost</span>
            </Link>
          </div>

          {/* Mobile / Tablet Quick Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FAF8F4] border border-[#E6E1D6] text-[#123228] hover:border-[#C6933A] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C6933A]" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname))
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#123228] text-white hover:bg-[#194537] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E6E1D6] bg-white shadow-xl"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#123228] text-white'
                        : 'text-[#1D2622] bg-[#FAF8F4] hover:bg-[#F3EFE6]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="pt-2 border-t border-[#E6E1D6] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#D8D1C2] bg-[#FAF8F4] text-[#123228] font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-[#C6933A]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <Link
                to="/schedule-estimate"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C6933A] text-[#123228] font-bold text-sm"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Book Free Estimate</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
