import { Link } from 'react-router-dom';
import { ArrowRight, Paintbrush, Palette, PenTool } from 'lucide-react';
import { Card } from '../components/common/Card';
import { PageHeader } from '../components/common/PageHeader';
import { SafeImage } from '../components/common/SafeImage';
import { useApp } from '../context/AppContext';
import { STUDIO_BANNER_IMAGE, STUDIO_MODES } from '../data/studios';
import { pickLocalized } from '../locales';

const iconMap = {
  Paintbrush,
  PenTool,
  Palette,
};

const accentStyles = {
  sky: 'bg-sky-soft text-sky-deep',
  marigold: 'bg-marigold-soft text-marigold',
  coral: 'bg-coral-soft text-coral',
};

export function CreativeStudioPage() {
  const { language, t } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <PageHeader
        kicker={t.brand.name}
        title={t.studioPage.title}
        subtitle={t.studioPage.subtitle}
      />

      {/* Editorial Studio Banner */}
      <div className="rounded-[2rem] overflow-hidden border border-line bg-surface aspect-[16/7] max-h-[360px]">
        <SafeImage
          src={STUDIO_BANNER_IMAGE}
          alt={t.aria.studioBannerAlt}
          fallbackTitle={t.studioPage.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Three Studio Modes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {STUDIO_MODES.map((mode) => {
          const Icon = iconMap[mode.iconName];
          const copy = t.studioPage.modes[mode.id];
          return (
            <Card key={mode.id} className="p-7 flex flex-col hover:shadow-md group">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${accentStyles[mode.accent]}`}
              >
                <Icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-ink-muted mb-1">
                {pickLocalized(mode.badge, language)}
              </p>
              <h2 className="font-display text-2xl font-bold text-ink">{copy.title}</h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed mt-2 flex-1">
                {copy.description}
              </p>
              <Link
                to={mode.path}
                className="mt-6 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-2xl bg-sky-brand text-white text-sm font-semibold hover:bg-sky-deep transition-colors"
              >
                <span>{copy.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
