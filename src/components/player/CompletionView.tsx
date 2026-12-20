import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Award, Check, Download, RotateCcw, Save, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { pickLocalized } from '../../locales';
import type { BadgeTier, DrawingLesson } from '../../types';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { LessonIllustration } from '../common/LessonIllustration';

interface CompletionViewProps {
  lesson: DrawingLesson;
  previewDataUrl: string;
  starsEarned: number;
  badgeTier: BadgeTier;
  onSaveArtwork: () => Promise<unknown>;
  onDownloadPng: () => Promise<void>;
  onBackToCanvas: () => void;
  onRestartLesson: () => void;
}

const badgeStyles: Record<BadgeTier, { bg: string; ring: string; icon: string }> = {
  gold: {
    bg: 'bg-[#FEF3C7]',
    ring: 'border-[#F59E0B]',
    icon: 'text-[#D97706]',
  },
  silver: {
    bg: 'bg-[#E0F2FE]',
    ring: 'border-[#0284C7]',
    icon: 'text-[#0284C7]',
  },
  star: {
    bg: 'bg-[#D1FAE5]',
    ring: 'border-[#10B981]',
    icon: 'text-[#059669]',
  },
};

export function CompletionView({
  lesson,
  previewDataUrl,
  starsEarned,
  badgeTier,
  onSaveArtwork,
  onDownloadPng,
  onBackToCanvas,
  onRestartLesson,
}: CompletionViewProps) {
  const { language, t } = useApp();
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const style = badgeStyles[badgeTier];
  const badgeName = t.player.badges[badgeTier];
  const starWord = starsEarned === 1 ? t.player.starSingular : t.player.starsLabel;

  const handleSave = async () => {
    const res = await (onSaveArtwork as () => Promise<unknown>)();
    if (res === null || res === false) {
      setSaveError(true);
      setSaved(false);
      return;
    }
    setSaveError(false);
    setSaved(true);
  };

  return (
    <Card className="p-6 sm:p-10 space-y-8" data-testid="completion-screen">
      {/* Celebratory Badge Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div
          className={`w-24 h-24 rounded-full border-4 ${style.bg} ${style.ring} flex items-center justify-center mx-auto shadow-sm`}
          aria-hidden="true"
        >
          <Award className={`w-12 h-12 ${style.icon}`} />
        </div>

        {/* Earned Stars */}
        <div
          className="inline-flex items-center justify-center gap-1.5"
          role="img"
          aria-label={`${starsEarned} ${starWord}`}
        >
          {[1, 2, 3].map((slot) => {
            const filled = slot <= starsEarned;
            return (
              <Star
                key={slot}
                className={`w-7 h-7 ${
                  filled ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-line-strong'
                }`}
                aria-hidden="true"
              />
            );
          })}
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-indigo-brand">
            {t.player.badgeLabel}: {badgeName} · {starsEarned} {starWord}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {t.player.finishTitle}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {t.player.finishSubtitle}
          </p>
        </div>
      </div>

      {/* Side-by-Side Artwork Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-ink">{t.player.yourDrawing}</p>
          <div className="aspect-[4/3] bg-white border-2 border-line rounded-3xl overflow-hidden flex items-center justify-center p-2 shadow-2xs">
            {previewDataUrl ? (
              <img
                src={previewDataUrl}
                alt={`${pickLocalized(lesson.title, language)} — ${t.player.yourDrawing}`}
                className="w-full h-full object-contain rounded-2xl"
              />
            ) : (
              <p className="text-sm text-ink-muted px-4 text-center">{t.player.canvasHint}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-ink">
            {t.player.referenceLabel} — {pickLocalized(lesson.title, language)}
          </p>
          <div
            className="aspect-[4/3] rounded-3xl border border-line p-4"
            style={{ backgroundColor: lesson.accentHex }}
          >
            <div className="w-full h-full bg-white rounded-2xl p-3 border border-white">
              <LessonIllustration
                lesson={lesson}
                variant="full"
                label={pickLocalized(lesson.title, language)}
              />
            </div>
          </div>
        </div>
      </div>

      {saveError && (
        <p role="alert" className="text-sm font-semibold text-coral text-center">
          {t.common.saveErrorQuota}
        </p>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2 border-t border-line">
        <Button variant="primary" size="lg" onClick={handleSave}>
          {saved ? (
            <>
              <Check className="w-5 h-5" aria-hidden="true" />
              <span>{t.common.saved}</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" aria-hidden="true" />
              <span>{t.common.saveArtwork}</span>
            </>
          )}
        </Button>

        <Button variant="secondary" size="lg" onClick={onDownloadPng}>
          <Download className="w-5 h-5" aria-hidden="true" />
          <span>{t.common.download}</span>
        </Button>

        <Button variant="secondary" size="lg" onClick={onBackToCanvas}>
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>{t.player.keepDrawing}</span>
        </Button>

        <Button variant="ghost" size="lg" onClick={onRestartLesson}>
          <RotateCcw className="w-5 h-5" aria-hidden="true" />
          <span>{t.common.restart}</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
        <Link to="/artwork" className="text-sky-deep hover:text-ink transition-colors">
          {t.player.viewMyArtwork} →
        </Link>
        <span aria-hidden="true" className="text-line-strong">
          |
        </span>
        <Link to="/categories" className="text-ink-muted hover:text-ink transition-colors">
          {t.player.moreLessons} →
        </Link>
      </div>
    </Card>
  );
}
