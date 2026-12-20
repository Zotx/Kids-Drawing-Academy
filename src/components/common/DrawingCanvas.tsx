import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type Ref,
} from 'react';
import {
  Check,
  Download,
  Eraser,
  Eye,
  EyeOff,
  Grid3X3,
  Paintbrush,
  Pencil,
  Redo2,
  Save,
  Trash2,
  Undo2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DRAWING_PALETTE } from '../../data/studios';
import { buildSafeFilename } from '../../services/academyLogic';
import {
  CANVAS_VIEWBOX,
  canRedoHistory,
  canUndoHistory,
  clearWithUndo,
  commitStroke,
  createHistoryState,
  redoStroke,
  renderStrokesToContext,
  resetHistory,
  screenToNormalized,
  undoStroke,
  type StrokeHistoryState,
} from '../../services/drawingEngine';
import type { DrawingLesson, DrawingStroke, DrawingTool } from '../../types';
import { Button } from './Button';
import { buildLessonSvgDataUrl, LessonIllustration } from './LessonIllustration';

export interface DrawingCanvasHandle {
  /** Export a high-resolution composite PNG (guide layer + crisp user strokes) */
  exportCompositeDataUrl: (options?: { includeGuide?: boolean }) => Promise<string>;
  /** Export ONLY user strokes on a clean white background */
  exportArtworkOnlyDataUrl: () => string;
  /** Reset strokes and undo/redo history cleanly (used by Restart Lesson) */
  resetAll: () => void;
  /** Current committed stroke count */
  getStrokeCount: () => number;
}

export interface DrawingCanvasProps {
  /** Optional lesson displayed either underneath as a tracing guide or on top as coloring lines */
  guideLesson?: DrawingLesson;
  guideMode?: 'trace' | 'outline';
  guideMaxStep?: number;
  guideOpacity?: number;
  defaultGrid?: boolean;
  defaultColor?: string;
  defaultTool?: DrawingTool;
  palette?: string[];
  saveTitle?: string;
  onSave?: (dataUrl: string) => unknown;
  showGuideToggle?: boolean;
  canvasTestId?: string;
  /** Change this value only when switching to a completely different template/lesson */
  resetKey?: string | number;
  /** Optional initial strokes restored from local draft */
  initialStrokes?: DrawingStroke[];
  /** Called whenever committed strokes change (for local draft saving) */
  onStrokesChange?: (strokes: DrawingStroke[]) => void;
  /** Optional imperative handle for parent completion/restart flows */
  canvasHandleRef?: Ref<DrawingCanvasHandle>;
  /** Optional controlled guide visibility */
  guideVisible?: boolean;
  onGuideVisibleChange?: (visible: boolean) => void;
  /** Ask for inline confirmation before clearing the canvas */
  confirmClear?: boolean;
}

const BRUSH_SIZES = [
  { label: 'S', value: 5, dot: 6 },
  { label: 'M', value: 11, dot: 11 },
  { label: 'L', value: 20, dot: 16 },
  { label: 'XL', value: 32, dot: 21 },
];

export function DrawingCanvas({
  guideLesson,
  guideMode = 'trace',
  guideMaxStep,
  guideOpacity = 0.65,
  defaultGrid = false,
  defaultColor = '#1E293B',
  defaultTool = 'pencil',
  palette = DRAWING_PALETTE,
  saveTitle = 'My Drawing',
  onSave,
  showGuideToggle = Boolean(guideLesson),
  canvasTestId = 'drawing-canvas',
  resetKey,
  initialStrokes,
  onStrokesChange,
  canvasHandleRef,
  guideVisible,
  onGuideVisibleChange,
  confirmClear = false,
}: DrawingCanvasProps) {
  const { t } = useApp();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const historyRef = useRef<StrokeHistoryState>(createHistoryState(initialStrokes));
  const activeStrokeRef = useRef<DrawingStroke | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const prevResetKeyRef = useRef<string | number | undefined>(resetKey);
  const canvasSizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: CANVAS_VIEWBOX.width,
    height: CANVAS_VIEWBOX.height,
    dpr: 1,
  });

  const [color, setColor] = useState(defaultColor);
  const [brushSize, setBrushSize] = useState(11);
  const [tool, setTool] = useState<DrawingTool>(defaultTool);
  const [showGrid, setShowGrid] = useState(defaultGrid);
  const [internalShowGuide, setInternalShowGuide] = useState(Boolean(guideLesson));
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [strokeCount, setStrokeCount] = useState(initialStrokes?.length ?? 0);
  const [savedNotice, setSavedNotice] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const isGuideShown = guideVisible !== undefined ? guideVisible : internalShowGuide;

  const setGuideShown = (next: boolean) => {
    if (guideVisible === undefined) {
      setInternalShowGuide(next);
    }
    onGuideVisibleChange?.(next);
  };

  // Repaint vector strokes crisply onto the current high-DPR backing buffer
  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const list = activeStrokeRef.current
      ? [...historyRef.current.present, activeStrokeRef.current]
      : historyRef.current.present;

    renderStrokesToContext(ctx, list, canvas.width, canvas.height);
  }, []);

  const syncHistoryMeta = useCallback(
    (notifyParent = true) => {
      const state = historyRef.current;
      setCanUndo(canUndoHistory(state));
      setCanRedo(canRedoHistory(state));
      setStrokeCount(state.present.length);
      if (notifyParent) {
        onStrokesChange?.(state.present);
      }
    },
    [onStrokesChange]
  );

  // Sync backing buffer dimensions accurately with container CSS size & devicePixelRatio
  const resizeCanvasBacking = useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const rect = stage.getBoundingClientRect();
    const cssWidth = Math.max(1, Math.round(rect.width));
    const cssHeight = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const backingW = Math.max(1, Math.round(cssWidth * dpr));
    const backingH = Math.max(1, Math.round(cssHeight * dpr));

    if (canvas.width !== backingW || canvas.height !== backingH) {
      canvas.width = backingW;
      canvas.height = backingH;
      canvasSizeRef.current = { width: backingW, height: backingH, dpr };
      redraw();
    }
  }, [redraw]);

  useEffect(() => {
    resizeCanvasBacking();
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', resizeCanvasBacking);
      return () => window.removeEventListener('resize', resizeCanvasBacking);
    }

    const observer = new ResizeObserver(() => resizeCanvasBacking());
    observer.observe(stage);
    window.addEventListener('resize', resizeCanvasBacking);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resizeCanvasBacking);
    };
  }, [resizeCanvasBacking]);

  // Prevent touch/wheel page scrolling while actively drawing on the canvas itself
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const blockTouchScroll = (e: TouchEvent) => {
      e.preventDefault();
    };
    canvas.addEventListener('touchstart', blockTouchScroll, { passive: false });
    canvas.addEventListener('touchmove', blockTouchScroll, { passive: false });
    return () => {
      canvas.removeEventListener('touchstart', blockTouchScroll);
      canvas.removeEventListener('touchmove', blockTouchScroll);
    };
  }, []);

  // Only reset when resetKey genuinely switches to a new lesson/template
  useEffect(() => {
    if (resetKey !== undefined && prevResetKeyRef.current !== resetKey) {
      prevResetKeyRef.current = resetKey;
      activeStrokeRef.current = null;
      activePointerIdRef.current = null;
      historyRef.current = createHistoryState(initialStrokes);
      setShowClearConfirm(false);
      syncHistoryMeta(false);
      redraw();
    }
  }, [resetKey, initialStrokes, redraw, syncHistoryMeta]);

  const handleUndo = useCallback(() => {
    if (!canUndoHistory(historyRef.current)) return;
    historyRef.current = undoStroke(historyRef.current);
    syncHistoryMeta(true);
    redraw();
  }, [redraw, syncHistoryMeta]);

  const handleRedo = useCallback(() => {
    if (!canRedoHistory(historyRef.current)) return;
    historyRef.current = redoStroke(historyRef.current);
    syncHistoryMeta(true);
    redraw();
  }, [redraw, syncHistoryMeta]);

  const executeClear = useCallback(() => {
    if (historyRef.current.present.length === 0) return;
    historyRef.current = clearWithUndo(historyRef.current);
    activeStrokeRef.current = null;
    setShowClearConfirm(false);
    syncHistoryMeta(true);
    redraw();
  }, [redraw, syncHistoryMeta]);

  const handleClear = useCallback(() => {
    if (historyRef.current.present.length === 0) return;
    if (confirmClear) {
      setShowClearConfirm(true);
      return;
    }
    executeClear();
  }, [confirmClear, executeClear]);

  const handleResetAll = useCallback(() => {
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    historyRef.current = resetHistory();
    syncHistoryMeta(true);
    redraw();
  }, [redraw, syncHistoryMeta]);

  // Keyboard shortcuts: Ctrl/Cmd+Z undo, Ctrl/Cmd+Shift+Z or Ctrl+Y redo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;

      if (e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      } else if (e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Safe on synthetic/older pointer implementations
    }

    activePointerIdRef.current = e.pointerId;
    const rect = canvas.getBoundingClientRect();
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : undefined;
    const startPoint = screenToNormalized(e.clientX, e.clientY, rect, pressure);

    activeStrokeRef.current = {
      id: `st-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tool,
      color,
      size: brushSize,
      points: [startPoint],
    };
    redraw();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current || activePointerIdRef.current !== e.pointerId) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : undefined;
    const point = screenToNormalized(e.clientX, e.clientY, rect, pressure);

    const pts = activeStrokeRef.current.points;
    const prev = pts[pts.length - 1];
    // Skip duplicate sub-pixel points for smooth curves & compact local drafts
    if (Math.hypot(point.x - prev.x, point.y - prev.y) < 1.2) return;

    pts.push(point);
    redraw();
  };

  const finishActiveStroke = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current || activePointerIdRef.current !== e.pointerId) return;
    const completed = activeStrokeRef.current;
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture already released
    }

    historyRef.current = commitStroke(historyRef.current, completed);
    syncHistoryMeta(true);
    redraw();
  };

  const exportArtworkOnlyDataUrl = useCallback((): string => {
    const out = document.createElement('canvas');
    out.width = CANVAS_VIEWBOX.width * 2;
    out.height = CANVAS_VIEWBOX.height * 2;
    const ctx = out.getContext('2d');
    if (!ctx) return '';

    const strokesLayer = document.createElement('canvas');
    strokesLayer.width = out.width;
    strokesLayer.height = out.height;
    const sCtx = strokesLayer.getContext('2d');
    if (!sCtx) return '';
    renderStrokesToContext(sCtx, historyRef.current.present, out.width, out.height);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(strokesLayer, 0, 0);
    return out.toDataURL('image/png');
  }, []);

  const exportCompositeDataUrl = useCallback(
    async (options?: { includeGuide?: boolean }): Promise<string> => {
      const includeGuide = options?.includeGuide ?? isGuideShown;
      const out = document.createElement('canvas');
      out.width = CANVAS_VIEWBOX.width * 2;
      out.height = CANVAS_VIEWBOX.height * 2;
      const ctx = out.getContext('2d');
      if (!ctx) return '';

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, out.width, out.height);

      const drawSvgLayer = async (variant: 'trace' | 'outline', alpha = 1) => {
        if (!guideLesson) return;
        const url = buildLessonSvgDataUrl(guideLesson, variant, guideMaxStep);
        await new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.drawImage(img, 0, 0, out.width, out.height);
            ctx.restore();
            resolve();
          };
          img.onerror = () => resolve();
          img.src = url;
        });
      };

      if (guideLesson && includeGuide && guideMode === 'trace') {
        await drawSvgLayer('trace', 0.45);
      }

      const strokesLayer = document.createElement('canvas');
      strokesLayer.width = out.width;
      strokesLayer.height = out.height;
      const sCtx = strokesLayer.getContext('2d');
      if (sCtx) {
        renderStrokesToContext(sCtx, historyRef.current.present, out.width, out.height);
        ctx.drawImage(strokesLayer, 0, 0);
      }

      if (guideLesson && includeGuide && guideMode === 'outline') {
        await drawSvgLayer('outline', 1);
      }

      return out.toDataURL('image/png');
    },
    [guideLesson, guideMaxStep, guideMode, isGuideShown]
  );

  useImperativeHandle(
    canvasHandleRef,
    () => ({
      exportCompositeDataUrl,
      exportArtworkOnlyDataUrl,
      resetAll: handleResetAll,
      getStrokeCount: () => historyRef.current.present.length,
    }),
    [exportCompositeDataUrl, exportArtworkOnlyDataUrl, handleResetAll]
  );

  const handleSave = async () => {
    if (!onSave) return;
    const dataUrl = await exportCompositeDataUrl();
    if (!dataUrl) return;
    const result = await onSave(dataUrl);
    if (result === null || result === false) {
      setSaveError(true);
      setSavedNotice(false);
      window.setTimeout(() => setSaveError(false), 4000);
      return;
    }
    setSaveError(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  const handleDownload = async () => {
    const dataUrl = await exportCompositeDataUrl();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = buildSafeFilename(saveTitle);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4">
      {/* High-DPR Canvas Stage (reference illustration stays completely separate from strokes) */}
      <div
        ref={stageRef}
        className={`relative w-full aspect-[4/3] rounded-3xl border-2 border-line overflow-hidden shadow-sm select-none ${
          showGrid ? 'drawing-paper-surface' : 'bg-white'
        }`}
      >
        {/* Tracing layer sits underneath the user strokes */}
        {guideLesson && isGuideShown && guideMode === 'trace' && (
          <div
            aria-hidden="true"
            data-testid="canvas-guide-layer"
            className="absolute inset-0 pointer-events-none select-none p-2 sm:p-4 transition-opacity duration-200"
            style={{ opacity: guideOpacity }}
          >
            <LessonIllustration
              lesson={guideLesson}
              maxStep={guideMaxStep}
              variant="trace"
            />
          </div>
        )}

        {/* Interactive HTML5 Drawing Canvas (normalized vector strokes rendered at devicePixelRatio) */}
        <canvas
          ref={canvasRef}
          data-testid={canvasTestId}
          data-strokes={strokeCount}
          data-can-undo={canUndo ? 'true' : 'false'}
          data-can-redo={canRedo ? 'true' : 'false'}
          data-dpr={canvasSizeRef.current.dpr}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishActiveStroke}
          onPointerCancel={finishActiveStroke}
          onPointerLeave={finishActiveStroke}
          className="relative z-10 w-full h-full touch-none cursor-crosshair block"
          aria-label={t.player.canvasTitle}
        />

        {/* Coloring outline stays crisp on top while user paints underneath */}
        {guideLesson && isGuideShown && guideMode === 'outline' && (
          <div
            aria-hidden="true"
            data-testid="canvas-guide-layer"
            className="absolute inset-0 z-20 pointer-events-none select-none p-2 sm:p-4"
          >
            <LessonIllustration
              lesson={guideLesson}
              maxStep={guideMaxStep}
              variant="outline"
            />
          </div>
        )}
      </div>

      {/* Accessible Toolbar */}
      <div className="bg-surface border border-line rounded-3xl p-3.5 sm:p-4 space-y-3">
        {/* Row 1: Color swatches + Grid / Guide toggles */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-muted mr-0.5">{t.common.colors}</span>
            {palette.map((swatch) => {
              const active = tool !== 'eraser' && color === swatch;
              return (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => {
                    setColor(swatch);
                    if (tool === 'eraser') setTool('brush');
                  }}
                  aria-label={`${t.aria.colorSwatch} ${swatch}`}
                  aria-pressed={active}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-transform duration-150 ${
                    active
                      ? 'scale-110 ring-4 ring-sky-soft border-2 border-ink'
                      : 'border border-black/15 hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch }}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowGrid((prev) => !prev)}
              aria-pressed={showGrid}
            >
              <Grid3X3 className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.grid}</span>
            </Button>
            {showGuideToggle && guideLesson && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setGuideShown(!isGuideShown)}
                aria-pressed={isGuideShown}
              >
                {isGuideShown ? (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{isGuideShown ? t.common.hideGuide : t.common.showGuide}</span>
              </Button>
            )}
          </div>
        </div>

        {/* Row 2: Drawing Tools (Pencil / Brush / Eraser) + Brush sizes */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-line">
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center rounded-xl bg-paper-warm border border-line p-1"
              role="group"
              aria-label={t.aria.drawingTools}
            >
              <button
                type="button"
                onClick={() => setTool('pencil')}
                aria-pressed={tool === 'pencil'}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  tool === 'pencil'
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.pencil}</span>
              </button>
              <button
                type="button"
                onClick={() => setTool('brush')}
                aria-pressed={tool === 'brush'}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  tool === 'brush'
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Paintbrush className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.brush}</span>
              </button>
              <button
                type="button"
                onClick={() => setTool('eraser')}
                aria-pressed={tool === 'eraser'}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  tool === 'eraser'
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Eraser className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.eraser}</span>
              </button>
            </div>

            <div
              className="inline-flex items-center gap-1 rounded-xl bg-paper-warm border border-line p-1"
              role="group"
              aria-label={t.common.brushSize}
            >
              {BRUSH_SIZES.map((s) => {
                const active = brushSize === s.value;
                return (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setBrushSize(s.value)}
                    aria-label={`${t.common.brushSize} ${s.label}`}
                    aria-pressed={active}
                    className={`min-w-[40px] min-h-[40px] px-2 rounded-lg flex items-center justify-center transition-colors ${
                      active
                        ? 'bg-surface text-sky-deep shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span
                      className="rounded-full bg-current"
                      style={{ width: s.dot, height: s.dot }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" onClick={handleUndo} disabled={!canUndo}>
              <Undo2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.undo}</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={handleRedo} disabled={!canRedo}>
              <Redo2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.redo}</span>
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleClear}
              disabled={strokeCount === 0}
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.clearCanvas}</span>
            </Button>
          </div>
        </div>

        {/* Inline Clear Confirmation (opt-in via confirmClear) */}
        {showClearConfirm && (
          <div
            role="alertdialog"
            aria-label={t.freeDrawing.clearConfirm}
            className="bg-paper-warm border border-coral/40 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <p className="text-sm font-semibold text-ink">{t.freeDrawing.clearConfirm}</p>
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="danger" size="sm" onClick={executeClear}>
                {t.freeDrawing.clearYes}
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setShowClearConfirm(false)}>
                {t.freeDrawing.clearCancel}
              </Button>
            </div>
          </div>
        )}

        {saveError && (
          <p role="alert" className="text-xs font-semibold text-coral pt-2">
            {t.common.saveErrorQuota}
          </p>
        )}

        {/* Row 3: Export & Save Artwork */}
        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-line">
          <Button variant="secondary" size="sm" onClick={handleDownload}>
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{t.common.download}</span>
          </Button>
          {onSave && (
            <Button variant="primary" size="sm" onClick={handleSave}>
              {savedNotice ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{t.common.saved}</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{t.common.saveArtwork}</span>
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
