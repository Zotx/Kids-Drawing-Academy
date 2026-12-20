import { Link } from 'react-router-dom';
import { Paintbrush } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LanguageSwitch } from './LanguageSwitch';

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5 text-ink">
              <span
                className="w-8 h-8 rounded-lg bg-marigold-bright text-ink flex items-center justify-center"
                aria-hidden="true"
              >
                <Paintbrush className="w-4 h-4" />
              </span>
              <span className="font-display text-lg font-bold">{t.brand.name}</span>
            </Link>
            <p className="text-sm text-ink-muted max-w-sm leading-relaxed">
              {t.brand.tagline} {t.footer.safetyNote}
            </p>
            <div className="pt-1">
              <LanguageSwitch />
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-base font-semibold text-ink">{t.footer.explore}</h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link to="/levels" className="hover:text-sky-deep transition-colors">
                  {t.nav.levels}
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-sky-deep transition-colors">
                  {t.nav.categories}
                </Link>
              </li>
              <li>
                <Link to="/artwork" className="hover:text-sky-deep transition-colors">
                  {t.nav.artwork}
                </Link>
              </li>
              <li>
                <Link to="/parents" className="hover:text-sky-deep transition-colors">
                  {t.nav.parents}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-base font-semibold text-ink">{t.footer.studios}</h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link to="/studio/free" className="hover:text-sky-deep transition-colors">
                  {t.studioPage.modes.free.title}
                </Link>
              </li>
              <li>
                <Link to="/studio/tracing" className="hover:text-sky-deep transition-colors">
                  {t.studioPage.modes.tracing.title}
                </Link>
              </li>
              <li>
                <Link to="/studio/coloring" className="hover:text-sky-deep transition-colors">
                  {t.studioPage.modes.coloring.title}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ink-muted">
          <span>© {new Date().getFullYear()} {t.footer.copyright}</span>
          <span>{t.brand.freeNote}</span>
        </div>
      </div>
    </footer>
  );
}
