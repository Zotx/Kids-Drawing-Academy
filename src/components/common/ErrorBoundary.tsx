import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import { getTranslations } from '../../locales';
import { loadSettings } from '../../services/storageService';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Kids Drawing Academy unexpected error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const lang = typeof window !== 'undefined' ? loadSettings().language : 'en';
      const t = getTranslations(lang);
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-paper">
          <div className="max-w-md w-full bg-surface border border-line rounded-3xl p-8 text-center space-y-4 shadow-sm">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {t.errors.somethingWrongTitle}
            </h1>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {t.errors.somethingWrongText}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-2xl bg-sky-brand text-white text-sm font-semibold hover:bg-sky-deep transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t.errors.reloadPage}</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
