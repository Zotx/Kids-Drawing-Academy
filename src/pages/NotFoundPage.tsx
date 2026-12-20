import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function NotFoundPage() {
  const { t } = useApp();

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
      <div className="w-16 h-16 rounded-2xl bg-sky-soft text-sky-deep flex items-center justify-center mx-auto">
        <Compass className="w-8 h-8" aria-hidden="true" />
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
        {t.errors.notFoundTitle}
      </h1>
      <p className="text-base text-ink-muted leading-relaxed">{t.errors.notFoundText}</p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-2xl bg-sky-brand text-white font-semibold hover:bg-sky-deep transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.errors.backHome}</span>
        </Link>
        <Link
          to="/categories"
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-2xl bg-surface border border-line-strong text-ink font-semibold hover:bg-paper-warm transition-colors"
        >
          <span>{t.common.viewLessons}</span>
        </Link>
      </div>
    </div>
  );
}
