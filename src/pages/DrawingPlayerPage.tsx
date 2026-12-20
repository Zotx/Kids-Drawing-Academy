import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, RotateCcw } from 'lucide-react';
import { Button } from '../components/common/Button';
import { DrawingCanvas, type DrawingCanvasHandle } from '../components/common/DrawingCanvas';
import { CompletionView } from '../components/player/CompletionView';
import { ReferenceStepCard } from '../components/player/ReferenceStepCard';
import { useApp } from '../context/AppContext';
import { DRAWING_LESSONS } from '../data/lessons';
import { pickLocalized } from '../locales';
import { calculateProgressPercent } from '../services/academyLogic';
import { computeCompletionAward } from '../services/drawingEngine';
import {
  clearLessonDraft,
  loadLessonDraft,
  saveLessonDraft,
} from '../services/storageService';
import type { DrawingStroke } from '../types';

export function DrawingPlayerPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { language, settings, t, recordLessonStep, addArtwork } = useApp();

  const lesson = DRAWING_LESSONS.find((item) => item.id === lessonId);
  const canvasHandleRef = useRef<DrawingCanvasHandle | null>(null);
  const strokesRef = useRef<DrawingStroke[]>([]);

  const [stepIndex, setStepIndex] = useState(() => {
    if (!lesson) return 0;
    const draft = loadLessonDraft(lesson.id);
    if (!draft) return 0;
    return Math.max(0, Math.min(draft.stepIndex, lesson.steps.length - 1));
  });
  const [initialStrokes, setInitialStrokes] = useState<DrawingStroke[]>(() => {
    if (!lesson) return [];
    const draft = loadLessonDraft(lesson.id);
    strokesRef.current = draft?.strokes ?? [];
    return draft?.strokes ?? [];
  });
  const [guideVisible, setGuideVisible] = useState(true);
  const [showCompletion, setShowCompletion] = useState(false);
  const [completionPreviewUrl, setCompletionPreviewUrl] = useState('');
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [draftSavedTick, setDraftSavedTick] = useState(0);

  const hydratedLessonIdRef = useRef<string | null>(lesson?.id ?? null);

  // When navigating between different lesson IDs dynamically, load that lesson's draft
  useEffect(() => {
    if (!lesson) return;
    if (hydratedLessonIdRef.current === lesson.id) return;
    hydratedLessonIdRef.current = lesson.id;
    const draft = loadLessonDraft(lesson.id);
    const nextStep = draft
      ? Math.max(0, Math.min(draft.stepIndex, lesson.steps.length - 1))
      : 0;
    const nextStrokes = draft?.strokes ?? [];
    strokesRef.current = nextStrokes;
    setStepIndex(nextStep);
    setInitialStrokes(nextStrokes);
    setShowCompletion(false);
    setCompletionPreviewUrl('');
    setConfirmRestart(false);
    setGuideVisible(true);
    setDraftSavedTick(nextStrokes.length > 0 ? 1 : 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  // Persist step progress locally whenever the learner advances within the hydrated lesson
  useEffect(() => {
    if (!lesson || hydratedLessonIdRef.current !== lesson.id) return;
    recordLessonStep(lesson, stepIndex, false);
    saveLessonDraft(lesson.id, stepIndex, strokesRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, stepIndex]);

  const handleStrokesChange = useCallback(
    (nextStrokes: DrawingStroke[]) => {
      strokesRef.current = nextStrokes;
      if (lesson) {
        saveLessonDraft(lesson.id, stepIndex, nextStrokes);
        setDraftSavedTick((n) => n + 1);
      }
    },
    [lesson, stepIndex]
  );

  if (!lesson) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <h1 className="font-display text-3xl font-bold text-ink">
          {t.lessonDetails.notFoundTitle}
        </h1>
        <p className="text-ink-muted">{t.lessonDetails.notFoundText}</p>
        <Link
          to="/categories"
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-2xl bg-sky-brand text-white font-semibold hover:bg-sky-deep transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.categoriesPage.title}</span>
        </Link>
      </div>
    );
  }

  const totalSteps = lesson.steps.length;
  const percent = calculateProgressPercent(stepIndex, totalSteps);
  const isLastStep = stepIndex >= totalSteps - 1;
  const award = computeCompletionAward(lesson);

  const handleNext = async () => {
    if (isLastStep) {
      recordLessonStep(lesson, totalSteps - 1, true);
      const preview = canvasHandleRef.current
        ? await canvasHandleRef.current.exportCompositeDataUrl({ includeGuide: false })
        : '';
      setCompletionPreviewUrl(preview);
      setShowCompletion(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setStepIndex((idx) => Math.min(idx + 1, totalSteps - 1));
    }
  };

  const handlePrevious = () => {
    setShowCompletion(false);
    setStepIndex((idx) => Math.max(idx - 1, 0));
  };

  const handleSelectStep = (idx: number) => {
    setShowCompletion(false);
    setStepIndex(Math.max(0, Math.min(idx, totalSteps - 1)));
  };

  const handleRestartConfirmed = () => {
    clearLessonDraft(lesson.id);
    strokesRef.current = [];
    setInitialStrokes([]);
    setStepIndex(0);
    setShowCompletion(false);
    setCompletionPreviewUrl('');
    setConfirmRestart(false);
    setDraftSavedTick(0);
    canvasHandleRef.current?.resetAll();
  };

  const handleSaveDataUrl = (dataUrl: string) => {
    return addArtwork({
      title: pickLocalized(lesson.title, language),
      mode: 'lesson',
      lessonId: lesson.id,
      dataUrl,
    });
  };

  const handleCompletionSave = async () => {
    if (completionPreviewUrl) {
      return handleSaveDataUrl(completionPreviewUrl);
    }
    const url = await canvasHandleRef.current?.exportCompositeDataUrl({ includeGuide: guideVisible });
    if (url) return handleSaveDataUrl(url);
    return null;
  };

  const handleCompletionDownload = async () => {
    const url =
      completionPreviewUrl ||
      (await canvasHandleRef.current?.exportCompositeDataUrl({ includeGuide: guideVisible })) ||
      '';
    if (!url) return;
    const link = document.createElement('a');
    link.href = url;
    link.download = `${lesson.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6"
      data-testid="drawing-player"
      data-step={stepIndex + 1}
      data-total-steps={totalSteps}
      data-completed={showCompletion ? 'true' : 'false'}
    >
      {/* Top Player Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to={`/lessons/${lesson.id}`}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-surface border border-line text-ink hover:bg-paper-warm transition-colors shrink-0"
            aria-label={t.common.back}
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-sky-deep tabular-nums">
              {t.player.stepOf} {stepIndex + 1} {t.player.of} {totalSteps}
              {draftSavedTick > 0 && (
                <span className="text-meadow font-medium ml-2 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  <span>{t.player.savedDraft}</span>
                </span>
              )}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink truncate">
              {pickLocalized(lesson.title, language)}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex-1 sm:w-44 space-y-1">
            <div
              className="h-3 rounded-full bg-paper-warm border border-line overflow-hidden"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-meadow rounded-full transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="text-xs text-ink-muted text-right tabular-nums">{percent}%</p>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setConfirmRestart(true)}
            className="whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.common.restart}</span>
          </Button>
        </div>
      </div>

      {/* Gentle Inline Restart Confirmation */}
      {confirmRestart && (
        <div
          role="alertdialog"
          aria-labelledby="restart-confirm-title"
          className="bg-surface border border-coral/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
        >
          <p id="restart-confirm-title" className="text-sm font-semibold text-ink">
            {t.player.restartConfirm}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="danger" size="sm" onClick={handleRestartConfirmed}>
              {t.player.restartYes}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setConfirmRestart(false)}>
              {t.player.restartCancel}
            </Button>
          </div>
        </div>
      )}

      {/* Celebratory Completion Screen (shown after final step) */}
      {showCompletion && (
        <CompletionView
          lesson={lesson}
          previewDataUrl={completionPreviewUrl}
          starsEarned={award.stars}
          badgeTier={award.badgeTier}
          onSaveArtwork={handleCompletionSave}
          onDownloadPng={handleCompletionDownload}
          onBackToCanvas={() => setShowCompletion(false)}
          onRestartLesson={handleRestartConfirmed}
        />
      )}

      {/* Main Two-Zone Player Stage (stays mounted while hidden on completion so canvas strokes are never lost!) */}
      <div className={showCompletion ? 'hidden' : 'grid grid-cols-1 xl:grid-cols-12 gap-6 items-start'}>
        {/* Left: High-DPR Vector Drawing Canvas */}
        <div className="xl:col-span-7 space-y-2">
          <DrawingCanvas
            guideLesson={lesson}
            guideMode="trace"
            guideMaxStep={stepIndex + 1}
            guideOpacity={0.58}
            guideVisible={guideVisible}
            onGuideVisibleChange={setGuideVisible}
            defaultGrid={settings.showGuideGrid}
            defaultTool="pencil"
            saveTitle={pickLocalized(lesson.title, language)}
            onSave={handleSaveDataUrl}
            canvasTestId="player-canvas"
            resetKey={lesson.id}
            initialStrokes={initialStrokes}
            onStrokesChange={handleStrokesChange}
            canvasHandleRef={canvasHandleRef}
          />
          <p className="text-xs text-ink-muted pl-1">{t.player.canvasHint}</p>
        </div>

        {/* Right: Isolated Reference Illustration & Step Controller */}
        <div className="xl:col-span-5">
          <ReferenceStepCard
            lesson={lesson}
            stepIndex={stepIndex}
            isLastStep={isLastStep}
            showHints={settings.showStepHints}
            onSelectStep={handleSelectStep}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        </div>
      </div>
    </div>
  );
}
