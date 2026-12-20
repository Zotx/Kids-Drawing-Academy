import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Download, Eye, Paintbrush, Star, Trash2 } from 'lucide-react';
import { ArtworkPreviewModal } from '../components/artwork/ArtworkPreviewModal';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageHeader } from '../components/common/PageHeader';
import { DailyChallengeCard } from '../components/rewards/DailyChallengeCard';
import { ProgressOverview } from '../components/rewards/ProgressOverview';
import { useApp } from '../context/AppContext';
import { DRAWING_LESSONS } from '../data/lessons';
import { pickLocalized } from '../locales';
import { buildSafeFilename } from '../services/academyLogic';
import type { SavedArtwork } from '../types';

type ArtworkFilter = 'all' | SavedArtwork['mode'];

export function MyArtworkPage() {
  const { language, settings, t, artworks, progress, removeArtwork } = useApp();
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<SavedArtwork | null>(null);
  const [filterMode, setFilterMode] = useState<ArtworkFilter>('all');

  const completedLessons = DRAWING_LESSONS.filter((lesson) => progress[lesson.id]?.completed);
  const filteredArtworks =
    filterMode === 'all' ? artworks : artworks.filter((item) => item.mode === filterMode);

  const heading = settings.childName
    ? `${settings.childName} — ${t.artworkPage.title}`
    : t.artworkPage.title;

  const filterOptions: { id: ArtworkFilter; label: string }[] = [
    { id: 'all', label: t.artworkPage.filterAll },
    { id: 'free', label: t.artworkPage.modeLabels.free },
    { id: 'tracing', label: t.artworkPage.modeLabels.tracing },
    { id: 'coloring', label: t.artworkPage.modeLabels.coloring },
    { id: 'lesson', label: t.artworkPage.modeLabels.lesson },
  ];

  const handleDownload = (title: string, dataUrl: string) => {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = buildSafeFilename(title);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <PageHeader
        kicker={`${artworks.length} ${
          artworks.length === 1 ? t.artworkPage.savedCountSingular : t.artworkPage.savedCount
        }`}
        title={heading}
        subtitle={t.artworkPage.subtitle}
        action={
          <Link
            to="/studio/free"
            className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-2xl bg-sky-brand text-white text-sm font-semibold hover:bg-sky-deep transition-colors"
          >
            <Paintbrush className="w-4 h-4" aria-hidden="true" />
            <span>{t.studioPage.modes.free.cta}</span>
          </Link>
        }
      />

      {/* Daily Drawing Challenge */}
      <DailyChallengeCard />

      {/* Saved Artworks Gallery */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {t.artworkPage.galleryHeading}
          </h2>

          {artworks.length > 0 && (
            <div
              role="group"
              aria-label={t.artworkPage.galleryHeading}
              className="flex flex-wrap items-center gap-2"
            >
              {filterOptions.map((option) => {
                const active = filterMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilterMode(option.id)}
                    className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-sky-brand text-white shadow-xs'
                        : 'bg-surface border border-line text-ink-muted hover:text-ink hover:bg-paper-warm'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {artworks.length === 0 ? (
          <Card className="p-10 sm:p-16 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-marigold-soft text-marigold flex items-center justify-center mx-auto">
              <Paintbrush className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-bold text-ink">{t.artworkPage.emptyTitle}</h3>
            <p className="text-base text-ink-muted max-w-md mx-auto leading-relaxed">
              {t.artworkPage.emptyText}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/studio/free"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-2xl bg-sky-brand text-white font-semibold hover:bg-sky-deep transition-colors"
              >
                <span>{t.studioPage.modes.free.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-2xl bg-surface border border-line-strong text-ink font-semibold hover:bg-paper-warm transition-colors"
              >
                <span>{t.common.viewLessons}</span>
              </Link>
            </div>
          </Card>
        ) : filteredArtworks.length === 0 ? (
          <Card className="p-8 sm:p-10 text-center space-y-3">
            <p className="text-sm sm:text-base text-ink-muted">{t.artworkPage.noFilteredArtworks}</p>
            <Button variant="secondary" size="sm" onClick={() => setFilterMode('all')}>
              {t.common.resetFilters}
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtworks.map((item) => {
              const isConfirming = confirmDeleteId === item.id;
              return (
                <Card key={item.id} className="overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    aria-label={`${t.aria.previewArtwork} ${item.title}`}
                    className="aspect-[4/3] bg-white border-b border-line p-2 group cursor-pointer focus-visible:outline-offset-[-4px]"
                  >
                    <img
                      src={item.dataUrl}
                      alt={item.title}
                      className="w-full h-full object-contain rounded-xl transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <div>
                      <p className="text-xs font-medium text-ink-muted">
                        {t.artworkPage.modeLabels[item.mode]} ·{' '}
                        {new Date(item.createdAt).toLocaleDateString(
                          language === 'hi' ? 'hi-IN' : 'en-US'
                        )}
                      </p>
                      <h3 className="font-display text-lg font-bold text-ink mt-0.5 truncate">
                        {item.title}
                      </h3>
                    </div>

                    {isConfirming ? (
                      <div className="mt-auto pt-3 border-t border-line space-y-2">
                        <p className="text-xs font-semibold text-coral">
                          {t.artworkPage.confirmDelete}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => {
                              removeArtwork(item.id);
                              setConfirmDeleteId(null);
                            }}
                          >
                            {t.common.delete}
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            {t.artworkPage.cancel}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-auto pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setPreviewItem(item)}
                          >
                            <Eye className="w-4 h-4" aria-hidden="true" />
                            <span>{t.artworkPage.previewAction}</span>
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            aria-label={`${t.common.download} ${item.title}`}
                            onClick={() => handleDownload(item.title, item.dataUrl)}
                          >
                            <Download className="w-4 h-4" aria-hidden="true" />
                            <span>{t.artworkPage.downloadShort}</span>
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`${t.common.delete} ${item.title}`}
                          onClick={() => setConfirmDeleteId(item.id)}
                        >
                          <Trash2 className="w-4 h-4 text-coral" aria-hidden="true" />
                          <span>{t.common.delete}</span>
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Learning Progress, Stars & Achievement Badges */}
      <ProgressOverview />

      {/* Completed Lessons */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          {t.artworkPage.completedLessonsHeading}
        </h2>
        {completedLessons.length === 0 ? (
          <p className="text-sm text-ink-muted">{t.artworkPage.noCompletedLessons}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedLessons.map((lesson) => {
              const rec = progress[lesson.id];
              const stars = rec?.starsEarned ?? 1;
              const badgeTier = rec?.badgeTier;
              return (
                <Link
                  key={lesson.id}
                  to={`/play/${lesson.id}`}
                  className="flex items-center justify-between gap-3 bg-surface border border-line rounded-2xl p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-meadow shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block font-display text-base font-bold text-ink truncate">
                        {pickLocalized(lesson.title, language)}
                      </span>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                        <span
                          className="inline-flex items-center gap-0.5"
                          aria-label={`${stars} ${stars === 1 ? t.player.starSingular : t.player.starsLabel}`}
                        >
                          {[1, 2, 3].map((slot) => (
                            <Star
                              key={slot}
                              className={`w-3.5 h-3.5 ${
                                slot <= stars ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-line-strong'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </span>
                        {badgeTier && (
                          <span className="text-[11px] font-medium text-ink-muted">
                            {t.player.badges[badgeTier]}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-sky-deep whitespace-nowrap">
                    {t.common.drawAgain}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <ArtworkPreviewModal
        artwork={previewItem}
        onClose={() => setPreviewItem(null)}
        onDownload={handleDownload}
        onDelete={removeArtwork}
      />
    </div>
  );
}
