import { useCallback, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { DrawingCanvas } from '../components/common/DrawingCanvas';
import { LessonIllustration } from '../components/common/LessonIllustration';
import { PageHeader } from '../components/common/PageHeader';
import { useApp } from '../context/AppContext';
import { DRAWING_LESSONS } from '../data/lessons';
import { pickLocalized } from '../locales';
import { loadStudioDraft, saveStudioDraft } from '../services/storageService';
import type { DrawingStroke } from '../types';

export function TracingStudioPage() {
  const { language, settings, t, addArtwork } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialId = searchParams.get('lesson') ?? DRAWING_LESSONS[0].id;
  const activeLesson =
    DRAWING_LESSONS.find((l) => l.id === initialId) ?? DRAWING_LESSONS[0];
  const [guideOpacity, setGuideOpacity] = useState(0.6);
  const [draftVersion, setDraftVersion] = useState(0);

  const slotKey = `tracing_${activeLesson.id}`;
  const initialStrokes = useMemo(
    () => loadStudioDraft(slotKey),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [slotKey]
  );

  const savedDraftIds = useMemo(() => {
    const set = new Set<string>();
    for (const lesson of DRAWING_LESSONS) {
      if (loadStudioDraft(`tracing_${lesson.id}`).length > 0) set.add(lesson.id);
    }
    return set;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draftVersion]);

  const handleSelectLesson = (id: string) => {
    setSearchParams({ lesson: id });
  };

  const handleStrokesChange = useCallback(
    (strokes: DrawingStroke[]) => {
      saveStudioDraft(slotKey, strokes);
      setDraftVersion((v) => v + 1);
    },
    [slotKey]
  );

  const handleSave = (dataUrl: string) => {
    return addArtwork({
      title: `${pickLocalized(activeLesson.title, language)} (${t.tracingStudio.title})`,
      mode: 'tracing',
      lessonId: activeLesson.id,
      dataUrl,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <Link
        to="/studio"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>
          {t.common.back} · {t.studioPage.title}
        </span>
      </Link>

      <PageHeader title={t.tracingStudio.title} subtitle={t.tracingStudio.subtitle} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Reference Picker & Opacity Controls */}
        <aside className="lg:col-span-4 bg-surface border border-line rounded-3xl p-5 space-y-5">
          <div className="space-y-2 pb-4 border-b border-line">
            <div className="flex items-center justify-between text-xs font-semibold text-ink">
              <label htmlFor="trace-opacity">{t.tracingStudio.guideOpacity}</label>
              <span className="tabular-nums text-sky-deep">{Math.round(guideOpacity * 100)}%</span>
            </div>
            <input
              id="trace-opacity"
              type="range"
              min={0.1}
              max={1}
              step={0.05}
              value={guideOpacity}
              onChange={(e) => setGuideOpacity(Number(e.target.value))}
              className="w-full accent-sky-brand min-h-[28px]"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-ink">
                {t.tracingStudio.pickTemplate}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1">
              {DRAWING_LESSONS.map((lesson) => {
                const selected = lesson.id === activeLesson.id;
                const hasSaved = savedDraftIds.has(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleSelectLesson(lesson.id)}
                    aria-pressed={selected}
                    className={`rounded-2xl p-2.5 border text-left transition-all relative ${
                      selected
                        ? 'border-sky-brand bg-sky-soft/40 ring-2 ring-sky-soft'
                        : 'border-line bg-paper hover:bg-paper-warm'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-white rounded-xl p-1.5 border border-line/60 mb-2">
                      <LessonIllustration
                        lesson={lesson}
                        variant="trace"
                        label={pickLocalized(lesson.title, language)}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="block text-xs font-semibold text-ink truncate">
                        {pickLocalized(lesson.title, language)}
                      </span>
                      {hasSaved && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-meadow shrink-0"
                          aria-label={t.freeDrawing.draftNote}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-ink-muted pt-3 border-t border-line leading-relaxed">
            {t.tracingStudio.draftNote}
          </p>
        </aside>

        {/* Separate Drawing Layer Above Adjustable-Opacity Reference */}
        <div className="lg:col-span-8">
          <DrawingCanvas
            guideLesson={activeLesson}
            guideMode="trace"
            guideOpacity={guideOpacity}
            defaultGrid={settings.showGuideGrid}
            defaultTool="pencil"
            confirmClear={true}
            initialStrokes={initialStrokes}
            onStrokesChange={handleStrokesChange}
            saveTitle={pickLocalized(activeLesson.title, language)}
            onSave={handleSave}
            resetKey={activeLesson.id}
            canvasTestId="tracing-canvas"
          />
        </div>
      </div>
    </div>
  );
}
