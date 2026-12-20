import { useCallback, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { LessonIllustration } from '../components/common/LessonIllustration';
import { PageHeader } from '../components/common/PageHeader';
import { ColoringCanvas } from '../components/studio/ColoringCanvas';
import { useApp } from '../context/AppContext';
import { DRAWING_LESSONS } from '../data/lessons';
import { pickLocalized } from '../locales';
import { countColoringEdits, type ColoringSnapshot } from '../services/coloringEngine';
import { loadColoringDraft, saveColoringDraft } from '../services/storageService';

export function ColoringStudioPage() {
  const { language, t, addArtwork } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialId = searchParams.get('lesson') ?? DRAWING_LESSONS[0].id;
  const activeLesson =
    DRAWING_LESSONS.find((l) => l.id === initialId) ?? DRAWING_LESSONS[0];
  const [draftVersion, setDraftVersion] = useState(0);

  const initialDraft = useMemo(
    () => loadColoringDraft(activeLesson.id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeLesson.id]
  );

  const savedDraftIds = useMemo(() => {
    const set = new Set<string>();
    for (const lesson of DRAWING_LESSONS) {
      if (countColoringEdits(loadColoringDraft(lesson.id)) > 0) set.add(lesson.id);
    }
    return set;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draftVersion]);

  const handleSelectLesson = (id: string) => {
    setSearchParams({ lesson: id });
  };

  const handleDraftChange = useCallback(
    (snapshot: ColoringSnapshot) => {
      saveColoringDraft(activeLesson.id, snapshot);
      setDraftVersion((v) => v + 1);
    },
    [activeLesson.id]
  );

  const handleSave = (dataUrl: string) => {
    return addArtwork({
      title: `${pickLocalized(activeLesson.title, language)} (${t.coloringStudio.title})`,
      mode: 'coloring',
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

      <PageHeader title={t.coloringStudio.title} subtitle={t.coloringStudio.subtitle} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coloring Template Picker */}
        <aside className="lg:col-span-4 bg-surface border border-line rounded-3xl p-5 space-y-4">
          <h2 className="font-display text-lg font-bold text-ink">
            {t.coloringStudio.pickTemplate}
          </h2>
          <div className="grid grid-cols-2 gap-3 max-h-[540px] overflow-y-auto pr-1">
            {DRAWING_LESSONS.map((lesson) => {
              const selected = lesson.id === activeLesson.id;
              const hasProgress = savedDraftIds.has(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson.id)}
                  aria-pressed={selected}
                  className={`rounded-2xl p-2.5 border text-left transition-all ${
                    selected
                      ? 'border-coral bg-coral-soft/40 ring-2 ring-coral-soft'
                      : 'border-line bg-paper hover:bg-paper-warm'
                  }`}
                >
                  <div className="aspect-[4/3] bg-white rounded-xl p-1.5 border border-line/60 mb-2">
                    <LessonIllustration
                      lesson={lesson}
                      variant="outline"
                      label={pickLocalized(lesson.title, language)}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="block text-xs font-semibold text-ink truncate">
                      {pickLocalized(lesson.title, language)}
                    </span>
                    {hasProgress && (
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
          <p className="text-xs text-ink-muted pt-3 border-t border-line leading-relaxed">
            {t.coloringStudio.outlineNote}
          </p>
        </aside>

        {/* Independent 4-Layer Fill + Freehand Coloring Canvas */}
        <div className="lg:col-span-8">
          <ColoringCanvas
            lesson={activeLesson}
            initialDraft={initialDraft}
            onDraftChange={handleDraftChange}
            saveTitle={pickLocalized(activeLesson.title, language)}
            onSave={handleSave}
          />
        </div>
      </div>
    </div>
  );
}
