import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { DrawingCanvas } from '../components/common/DrawingCanvas';
import { PageHeader } from '../components/common/PageHeader';
import { useApp } from '../context/AppContext';
import { loadStudioDraft, saveStudioDraft } from '../services/storageService';
import type { DrawingStroke } from '../types';

const FREE_DRAFT_SLOT = 'free_canvas';

export function FreeDrawingPage() {
  const { t, addArtwork } = useApp();
  const [customTitle, setCustomTitle] = useState<string | null>(null);
  const [initialStrokes] = useState<DrawingStroke[]>(() => loadStudioDraft(FREE_DRAFT_SLOT));
  const [savedLocally, setSavedLocally] = useState(initialStrokes.length > 0);

  const displayedTitle = customTitle ?? t.freeDrawing.defaultTitle;

  const handleStrokesChange = useCallback((strokes: DrawingStroke[]) => {
    saveStudioDraft(FREE_DRAFT_SLOT, strokes);
    setSavedLocally(strokes.length > 0);
  }, []);

  const handleSave = (dataUrl: string) => {
    return addArtwork({
      title: displayedTitle.trim() || t.freeDrawing.defaultTitle,
      mode: 'free',
      dataUrl,
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <Link
        to="/studio"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>
          {t.common.back} · {t.studioPage.title}
        </span>
      </Link>

      <PageHeader title={t.freeDrawing.title} subtitle={t.freeDrawing.subtitle} />

      {/* Drawing Name Field + Local Draft Status */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="w-full max-w-sm space-y-1.5">
          <label htmlFor="free-drawing-title" className="block text-sm font-semibold text-ink">
            {t.freeDrawing.artworkTitleLabel}
          </label>
          <input
            id="free-drawing-title"
            type="text"
            value={displayedTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            maxLength={48}
            className="w-full min-h-[44px] px-4 rounded-xl bg-surface border border-line-strong text-ink text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-brand"
          />
        </div>

        {savedLocally && (
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-meadow pb-2">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{t.freeDrawing.draftNote}</span>
          </p>
        )}
      </div>

      {/* Mode 1: Blank Canvas with Pencil, Brush, Eraser, Undo/Redo, Confirm Clear, Save & Download */}
      <DrawingCanvas
        defaultGrid={false}
        defaultTool="brush"
        confirmClear={true}
        initialStrokes={initialStrokes}
        onStrokesChange={handleStrokesChange}
        saveTitle={displayedTitle || t.freeDrawing.defaultTitle}
        onSave={handleSave}
        canvasTestId="free-drawing-canvas"
      />
    </div>
  );
}
