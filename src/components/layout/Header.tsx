import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Paintbrush, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LanguageSwitch } from './LanguageSwitch';

export function Header() {
  const { t } = useApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/levels', label: t.nav.levels },
    { to: '/categories', label: t.nav.categories },
    { to: '/studio', label: t.nav.studio },
    { to: '/artwork', label: t.nav.artwork },
  ];

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md border-b border-line">
      {/* Subtle colorful crayon accent bar along top edge */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#F59E0B] via-[#E11D48] via-[#0284C7] to-[#10B981]"
      />
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 sm:gap-2.5 text-ink hover:opacity-85 transition-opacity min-w-0 shrink"
        >
          <span
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#FCD34D] to-[#F59E0B] text-ink flex items-center justify-center shrink-0 shadow-xs"
            aria-hidden="true"
          >
            <Paintbrush className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <span className="font-display text-sm min-[400px]:text-base sm:text-xl font-bold tracking-tight truncate">
            {t.brand.name}
          </span>
        </Link>

        {/* Zone 2: Clean Typography Nav Links (Desktop) */}
        <nav
          aria-label={t.aria.primaryNav}
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                data-active={active}
                className={`nav-link-underline text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-sky-deep' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Parent Area CTA (Desktop) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitch compact />
          <Link
            to="/parents"
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-indigo-brand text-white text-sm font-semibold hover:bg-sky-deep transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.parents}</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-1.5 shrink-0">
          <LanguageSwitch compact />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menu}
            className="w-10 h-10 rounded-xl border border-line bg-surface flex items-center justify-center text-ink hover:bg-paper-warm transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label={t.aria.mobileNav}
          className="lg:hidden border-t border-line bg-surface px-4 py-4 space-y-1.5"
        >
          {navLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center min-h-[48px] px-4 rounded-xl text-base font-semibold transition-colors ${
                  active
                    ? 'bg-sky-soft text-sky-deep'
                    : 'text-ink hover:bg-paper-warm'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-line mt-2">
            <Link
              to="/parents"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl bg-ink text-white text-base font-semibold hover:bg-sky-deep transition-colors"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.parents}</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
