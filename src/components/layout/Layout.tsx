import type { ReactNode } from 'react';
import { useApp } from '../../context/AppContext';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-sky-brand focus:text-white focus:font-semibold focus:shadow-lg"
      >
        {t.a11y.skipToContent}
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
