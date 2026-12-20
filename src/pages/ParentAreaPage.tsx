import { useState, type FormEvent } from 'react';
import { Check, Lock, ShieldCheck, Trash2 } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageHeader } from '../components/common/PageHeader';
import { LanguageSwitch } from '../components/layout/LanguageSwitch';
import { useApp } from '../context/AppContext';
import { LEARNING_LEVELS } from '../data/levels';
import { pickLocalized } from '../locales';
import { createParentGateChallenge, verifyParentGateAnswer } from '../services/academyLogic';
import type { LevelId } from '../types';

export function ParentAreaPage() {
  const {
    language,
    settings,
    t,
    artworks,
    progress,
    updateSettings,
    resetAllArtworks,
    resetAllProgress,
  } = useApp();

  const [challenge, setChallenge] = useState(() => createParentGateChallenge());
  const [answerInput, setAnswerInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [gateError, setGateError] = useState(false);
  const [confirmType, setConfirmType] = useState<'progress' | 'artworks' | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (verifyParentGateAnswer(challenge, answerInput)) {
      setUnlocked(true);
      setGateError(false);
      setAnswerInput('');
    } else {
      setGateError(true);
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setChallenge(createParentGateChallenge());
    setAnswerInput('');
    setConfirmType(null);
  };

  const handleConfirmClear = () => {
    if (confirmType === 'progress') {
      resetAllProgress();
      setNotice(t.parentsPage.resetSuccess);
    } else if (confirmType === 'artworks') {
      resetAllArtworks();
      setNotice(t.parentsPage.resetSuccess);
    }
    setConfirmType(null);
    window.setTimeout(() => setNotice(null), 2600);
  };

  const progressCount = Object.keys(progress).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <PageHeader
        kicker={t.brand.name}
        title={t.parentsPage.title}
        subtitle={t.parentsPage.subtitle}
        action={
          unlocked ? (
            <Button variant="secondary" size="sm" onClick={handleLock}>
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>{t.parentsPage.lockAgain}</span>
            </Button>
          ) : undefined
        }
      />

      {!unlocked ? (
        <Card className="p-8 sm:p-10 max-w-lg mx-auto space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-soft text-indigo-brand flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {t.parentsPage.gateTitle}
              </h2>
              <p className="text-sm text-ink-muted">{t.parentsPage.gateDescription}</p>
            </div>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="bg-paper-warm border border-line rounded-2xl p-4 text-center">
              <p className="text-sm text-ink-muted mb-1">{t.parentsPage.gateHint}</p>
              <p
                className="font-display text-3xl font-bold text-ink tabular-nums"
                data-testid="parent-gate-question"
              >
                {challenge.a} × {challenge.b} = ?
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="parent-gate-input" className="sr-only">
                {t.parentsPage.gatePlaceholder}
              </label>
              <input
                id="parent-gate-input"
                type="text"
                inputMode="numeric"
                value={answerInput}
                onChange={(e) => {
                  setAnswerInput(e.target.value);
                  if (gateError) setGateError(false);
                }}
                placeholder={t.parentsPage.gatePlaceholder}
                className="w-full min-h-[48px] px-4 rounded-xl bg-surface border border-line-strong text-ink text-center text-lg font-semibold tabular-nums"
              />
              {gateError && (
                <p role="alert" className="text-sm font-medium text-coral text-center">
                  {t.parentsPage.gateError}
                </p>
              )}
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              {t.parentsPage.gateButton}
            </Button>
          </form>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Preferences */}
          <Card className="p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t.parentsPage.settingsHeading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="child-name-input" className="block text-sm font-semibold text-ink">
                  {t.parentsPage.childNameLabel}
                </label>
                <input
                  id="child-name-input"
                  type="text"
                  maxLength={40}
                  value={settings.childName}
                  onChange={(e) => updateSettings({ childName: e.target.value })}
                  placeholder={t.parentsPage.childNamePlaceholder}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-paper border border-line-strong text-ink text-sm"
                />
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-ink">{t.parentsPage.languageLabel}</p>
                <LanguageSwitch />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="default-level-select" className="block text-sm font-semibold text-ink">
                {t.parentsPage.defaultLevelLabel}
              </label>
              <select
                id="default-level-select"
                value={settings.defaultLevel}
                onChange={(e) => updateSettings({ defaultLevel: e.target.value as LevelId })}
                className="w-full sm:w-auto min-w-[260px] min-h-[44px] px-4 rounded-xl bg-paper border border-line-strong text-ink text-sm font-medium"
              >
                {LEARNING_LEVELS.map((level) => (
                  <option key={level.id} value={level.id}>
                    {pickLocalized(level.title, language)} ({level.ageRange})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3 pt-4 border-t border-line">
              <label className="flex items-center gap-3 cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={settings.showGuideGrid}
                  onChange={(e) => updateSettings({ showGuideGrid: e.target.checked })}
                  className="w-5 h-5 accent-sky-brand rounded"
                />
                <span className="text-sm font-medium text-ink">{t.parentsPage.guideGridLabel}</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={settings.showStepHints}
                  onChange={(e) => updateSettings({ showStepHints: e.target.checked })}
                  className="w-5 h-5 accent-sky-brand rounded"
                />
                <span className="text-sm font-medium text-ink">{t.parentsPage.stepHintsLabel}</span>
              </label>
            </div>
          </Card>

          {/* Privacy Guarantee */}
          <Card className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-meadow" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-ink">
                {t.parentsPage.privacyHeading}
              </h2>
            </div>
            <ul className="space-y-2.5">
              {t.parentsPage.privacyItems.map((line, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <Check className="w-4 h-4 text-meadow shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Device Data Management */}
          <Card className="p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t.parentsPage.dataHeading}
            </h2>
            <p className="text-sm text-ink-muted">
              {t.parentsPage.savedSummary}{' '}
              <span className="font-semibold text-ink tabular-nums">
                {artworks.length} {t.parentsPage.artworksStored}
              </span>{' '}
              ·{' '}
              <span className="font-semibold text-ink tabular-nums">
                {progressCount} {t.parentsPage.lessonsProgressStored}
              </span>
            </p>

            {notice && (
              <p role="status" className="text-sm font-semibold text-meadow">
                {notice}
              </p>
            )}

            {confirmType ? (
              <div className="bg-coral-soft/60 border border-coral/25 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-ink">{t.parentsPage.confirmActionTitle}</p>
                <div className="flex gap-2">
                  <Button variant="danger" size="sm" onClick={handleConfirmClear}>
                    {t.parentsPage.confirmYes}
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => setConfirmType(null)}>
                    {t.artworkPage.cancel}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setConfirmType('progress')}
                  disabled={progressCount === 0}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.parentsPage.resetProgressBtn}</span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setConfirmType('artworks')}
                  disabled={artworks.length === 0}
                >
                  <Trash2 className="w-4 h-4 text-coral" aria-hidden="true" />
                  <span>{t.parentsPage.clearArtworksBtn}</span>
                </Button>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
