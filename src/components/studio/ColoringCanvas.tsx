import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  Check,
  Download,
  Eraser,
  PaintBucket,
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
  applyRegionFill,
  canRedoColoring,
  canUndoColoring,
  clearColoringWithUndo,
  commitColoringStroke,
  countColoringEdits,
  createColoringHistory,
  isFillableShape,
  redoColoring,
  undoColoring,
  type ColoringHistoryState,
  type ColoringSnapshot,
} from '../../services/coloringEngine';
import {
  CANVAS_VIEWBOX,
  renderStrokesToContext,
  screenToNormalized,
} from '../../services/drawingEngine';
import type { DrawingLesson, DrawingShape, DrawingStroke } from '../../types';
import { Button } from '../common/Button';

type ColoringTool = 'fill' | 'brush' | 'pencil' | 'eraser';

interface ColoringCanvasProps {
  lesson: DrawingLesson;
  initialDraft?: ColoringSnapshot;
  onDraftChange?: (snapshot: ColoringSnapshot) => void;
  palette?: string[];
  saveTitle: string;
  onSave: (dataUrl: string) => unknown;
}

const BRUSH_SIZES = [
  { label: 'S', value: 6, dot: 6 },
  { label: 'M', value: 14, dot: 11 },
  { label: 'L', value: 24, dot: 16 },
  { label: 'XL', value: 36, dot: 21 },
];

function renderSvgShapeElement(
  shape: DrawingShape,
  key: string,
  props: React.SVGProps<SVGElement>
) {
  switch (shape.kind) {
    case 'circle':
      return (
        <circle
          key={key}
          cx={shape.cx}
          cy={shape.cy}
          r={shape.r}
          {...(props as React.SVGProps<SVGCircleElement>)}
        />
      );
    case 'ellipse':
      return (
        <ellipse
          key={key}
          cx={shape.cx}
          cy={shape.cy}
          rx={shape.rx}
          ry={shape.ry}
          {...(props as React.SVGProps<SVGEllipseElement>)}
        />
      );
    case 'rect':
      return (
        <rect
          key={key}
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          rx={4}
          {...(props as React.SVGProps<SVGRectElement>)}
        />
      );
    case 'line':
      return (
        <line
          key={key}
          x1={shape.x1}
          y1={shape.y1}
          x2={shape.x2}
          y2={shape.y2}
          {...(props as React.SVGProps<SVGLineElement>)}
        />
      );
    case 'polygon':
      return (
        <polygon
          key={key}
          points={shape.points}
          {...(props as React.SVGProps<SVGPolygonElement>)}
        />
      );
    case 'path':
    default:
      return <path key={key} d={shape.d} {...(props as React.SVGProps<SVGPathElement>)} />;
  }
}

function serializeSvgShape(shape: DrawingShape, attrs: string): string {
  switch (shape.kind) {
    case 'circle':
      return `<circle cx="${shape.cx}" cy="${shape.cy}" r="${shape.r}" ${attrs} />`;
    case 'ellipse':
      return `<ellipse cx="${shape.cx}" cy="${shape.cy}" rx="${shape.rx}" ry="${shape.ry}" ${attrs} />`;
    case 'rect':
      return `<rect x="${shape.x}" y="${shape.y}" width="${shape.width}" height="${shape.height}" rx="4" ${attrs} />`;
    case 'line':
      return `<line x1="${shape.x1}" y1="${shape.y1}" x2="${shape.x2}" y2="${shape.y2}" ${attrs} />`;
    case 'polygon':
      return `<polygon points="${shape.points}" ${attrs} />`;
    case 'path':
    default:
      return shape.d ? `<path d="${shape.d}" ${attrs} />` : '';
  }
}

function shouldRenderFixedDetail(shape: DrawingShape): boolean {
  if (shape.stroke !== 'none') return false;
  if (shape.kind === 'circle' && (shape.r ?? 0) <= 8) return true;
  if (shape.kind === 'ellipse' && (shape.rx ?? 0) <= 10 && (shape.ry ?? 0) <= 8) return true;
  return false;
}

function buildLayerSvgDataUrl(
  lesson: DrawingLesson,
  layer: 'fills' | 'outlines',
  fills: Record<string, string>
): string {
  const parts: string[] = [];
  for (const step of lesson.steps) {
    step.shapes.forEach((shape, idx) => {
      const key = `s${step.stepNumber}-i${idx}`;
      if (layer === 'fills') {
        if (!isFillableShape(shape)) return;
        const color = fills[key];
        if (!color) return;
        parts.push(serializeSvgShape(shape, `fill="${color}" stroke="none"`));
      } else {
        const hasStroke = shape.stroke !== 'none';
        if (hasStroke) {
          const sw = Math.max(3.5, shape.strokeWidth ?? 4);
          parts.push(
            serializeSvgShape(
              shape,
              `fill="none" stroke="#1E293B" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"`
            )
          );
        } else if (shouldRenderFixedDetail(shape)) {
          // Keep tiny fixed details (pupils, sparkles, noses) crisp like a printed coloring book
          const detailFill = shape.fill === '#FFFFFF' ? '#FFFFFF' : '#1E293B';
          parts.push(serializeSvgShape(shape, `fill="${detailFill}" stroke="none"`));
        }
      }
    });
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="1600" height="1200">${parts.join('')}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function ColoringCanvas({
  lesson,
  initialDraft,
  onDraftChange,
  palette = DRAWING_PALETTE,
  saveTitle,
  onSave,
}: ColoringCanvasProps) {
  const { t } = useApp();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const historyRef = useRef<ColoringHistoryState>(createColoringHistory(initialDraft));
  const activeStrokeRef = useRef<DrawingStroke | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const prevLessonIdRef = useRef<string>(lesson.id);

  // Merge lesson suggested colors first without duplicates
  const fullPalette = useMemo(() => {
    const merged = [...lesson.palette, ...palette];
    return Array.from(new Set(merged)).slice(0, 12);
  }, [lesson.palette, palette]);

  const [tool, setTool] = useState<ColoringTool>('fill');
  const [color, setColor] = useState<string>(lesson.palette[0] ?? '#E11D48');
  const [brushSize, setBrushSize] = useState(14);
  const [snapshot, setSnapshot] = useState<ColoringSnapshot>(historyRef.current.present);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const redrawStrokes = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const list = activeStrokeRef.current
      ? [...historyRef.current.present.strokes, activeStrokeRef.current]
      : historyRef.current.present.strokes;

    renderStrokesToContext(ctx, list, canvas.width, canvas.height);
  }, []);

  const syncState = useCallback(
    (notifyParent = true) => {
      const h = historyRef.current;
      setSnapshot(h.present);
      setCanUndo(canUndoColoring(h));
      setCanRedo(canRedoColoring(h));
      if (notifyParent) {
        onDraftChange?.(h.present);
      }
      redrawStrokes();
    },
    [onDraftChange, redrawStrokes]
  );

  // Sync canvas backing size accurately with container CSS size & devicePixelRatio
  const resizeBacking = useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      redrawStrokes();
    }
  }, [redrawStrokes]);

  useEffect(() => {
    resizeBacking();
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', resizeBacking);
      return () => window.removeEventListener('resize', resizeBacking);
    }
    const observer = new ResizeObserver(() => resizeBacking());
    observer.observe(stage);
    window.addEventListener('resize', resizeBacking);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resizeBacking);
    };
  }, [resizeBacking]);

  // Block touch scrolling inside the coloring canvas while keeping normal scroll outside
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const blockTouch = (e: TouchEvent) => e.preventDefault();
    canvas.addEventListener('touchstart', blockTouch, { passive: false });
    canvas.addEventListener('touchmove', blockTouch, { passive: false });
    return () => {
      canvas.removeEventListener('touchstart', blockTouch);
      canvas.removeEventListener('touchmove', blockTouch);
    };
  }, []);

  // Reset internal history cleanly when switching between prepared coloring illustrations
  useEffect(() => {
    if (prevLessonIdRef.current !== lesson.id) {
      prevLessonIdRef.current = lesson.id;
      activeStrokeRef.current = null;
      activePointerIdRef.current = null;
      historyRef.current = createColoringHistory(initialDraft);
      setColor(lesson.palette[0] ?? '#E11D48');
      setShowClearConfirm(false);
      syncState(false);
    }
  }, [lesson.id, lesson.palette, initialDraft, syncState]);

  const handleRegionClick = (regionKey: string) => {
    if (tool === 'fill') {
      historyRef.current = applyRegionFill(historyRef.current, regionKey, color);
      syncState(true);
    } else if (tool === 'eraser') {
      historyRef.current = applyRegionFill(historyRef.current, regionKey, null);
      syncState(true);
    }
  };

  const handleUndo = useCallback(() => {
    if (!canUndoColoring(historyRef.current)) return;
    historyRef.current = undoColoring(historyRef.current);
    syncState(true);
  }, [syncState]);

  const handleRedo = useCallback(() => {
    if (!canRedoColoring(historyRef.current)) return;
    historyRef.current = redoColoring(historyRef.current);
    syncState(true);
  }, [syncState]);

  const executeClear = useCallback(() => {
    historyRef.current = clearColoringWithUndo(historyRef.current);
    activeStrokeRef.current = null;
    setShowClearConfirm(false);
    syncState(true);
  }, [syncState]);

  // Keyboard Undo/Redo shortcuts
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
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if (e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const isFreehandActive = tool === 'brush' || tool === 'pencil' || tool === 'eraser';

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isFreehandActive) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }

    activePointerIdRef.current = e.pointerId;
    const rect = canvas.getBoundingClientRect();
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : undefined;
    const startPoint = screenToNormalized(e.clientX, e.clientY, rect, pressure);

    activeStrokeRef.current = {
      id: `col-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tool: tool === 'eraser' ? 'eraser' : tool === 'pencil' ? 'pencil' : 'brush',
      color,
      size: brushSize,
      points: [startPoint],
    };
    redrawStrokes();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current || activePointerIdRef.current !== e.pointerId) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : undefined;
    const pt = screenToNormalized(e.clientX, e.clientY, rect, pressure);
    const pts = activeStrokeRef.current.points;
    if (Math.hypot(pt.x - pts[pts.length - 1].x, pt.y - pts[pts.length - 1].y) < 1.2) return;
    pts.push(pt);
    redrawStrokes();
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current || activePointerIdRef.current !== e.pointerId) return;
    const completed = activeStrokeRef.current;
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }

    // If the user quickly tapped with the Eraser tool, also unfill any filled region underneath
    if (tool === 'eraser' && completed.points.length <= 2) {
      const canvas = canvasRef.current;
      if (canvas) {
        const prevPe = canvas.style.pointerEvents;
        canvas.style.pointerEvents = 'none';
        const under = document.elementFromPoint(e.clientX, e.clientY);
        canvas.style.pointerEvents = prevPe;
        const regionKey = under?.getAttribute?.('data-region-key');
        if (regionKey && historyRef.current.present.fills[regionKey]) {
          historyRef.current = applyRegionFill(historyRef.current, regionKey, null);
          syncState(true);
          return;
        }
      }
    }

    historyRef.current = commitColoringStroke(historyRef.current, completed);
    syncState(true);
  };

  const exportCompletedPng = async (): Promise<string> => {
    const out = document.createElement('canvas');
    out.width = CANVAS_VIEWBOX.width * 2;
    out.height = CANVAS_VIEWBOX.height * 2;
    const ctx = out.getContext('2d');
    if (!ctx) return '';

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, out.width, out.height);

    const drawSvgUrl = async (url: string) => {
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 0, 0, out.width, out.height);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = url;
      });
    };

    // Layer 2: Crisp SVG fills
    await drawSvgUrl(buildLayerSvgDataUrl(lesson, 'fills', historyRef.current.present.fills));

    // Layer 3: High-DPR freehand strokes
    const strokeLayer = document.createElement('canvas');
    strokeLayer.width = out.width;
    strokeLayer.height = out.height;
    const sCtx = strokeLayer.getContext('2d');
    if (sCtx) {
      renderStrokesToContext(sCtx, historyRef.current.present.strokes, out.width, out.height);
      ctx.drawImage(strokeLayer, 0, 0);
    }

    // Layer 4: Crisp outlines & details on top
    await drawSvgUrl(buildLayerSvgDataUrl(lesson, 'outlines', {}));

    return out.toDataURL('image/png');
  };

  const handleSave = async () => {
    const url = await exportCompletedPng();
    if (!url) return;
    const result = await onSave(url);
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
    const url = await exportCompletedPng();
    if (!url) return;
    const link = document.createElement('a');
    link.href = url;
    link.download = buildSafeFilename(saveTitle);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filledRegionCount = Object.keys(snapshot.fills).length;
  const totalEdits = countColoringEdits(snapshot);

  const activeHint =
    tool === 'fill'
      ? t.coloringStudio.fillHint
      : tool === 'eraser'
        ? t.coloringStudio.eraserHint
        : t.coloringStudio.brushHint;

  return (
    <div className="space-y-4">
      {/* 4-Layer Coloring Stage */}
      <div
        ref={stageRef}
        className="relative w-full aspect-[4/3] bg-white rounded-3xl border-2 border-line overflow-hidden shadow-sm select-none"
      >
        {/* Layer 2: Interactive SVG Fill Regions (clickable when Fill tool is active) */}
        <div
          className={`absolute inset-0 p-2 sm:p-4 ${
            tool === 'fill' ? 'z-20 cursor-pointer' : 'z-0 pointer-events-none'
          }`}
        >
          <svg
            viewBox="0 0 400 300"
            className="w-full h-full"
            role="img"
            aria-label={saveTitle}
            data-testid="coloring-fill-svg"
            data-fills={filledRegionCount}
          >
            {lesson.steps.map((step) =>
              step.shapes.map((shape, idx) => {
                if (!isFillableShape(shape)) return null;
                const key = `s${step.stepNumber}-i${idx}`;
                const fillHex = snapshot.fills[key] ?? '#FFFFFF';
                return renderSvgShapeElement(shape, key, {
                  fill: fillHex,
                  stroke: 'transparent',
                  strokeWidth: 8,
                  onClick: () => handleRegionClick(key),
                  'data-region-key': key,
                  'data-fill-color': fillHex,
                  className: tool === 'fill' ? 'transition-opacity hover:opacity-85' : undefined,
                } as React.SVGProps<SVGElement>);
              })
            )}
          </svg>
        </div>

        {/* Layer 3: High-DPR Freehand Brush / Pencil / Eraser Canvas */}
        <canvas
          ref={canvasRef}
          data-testid="coloring-canvas"
          data-strokes={snapshot.strokes.length}
          data-fills={filledRegionCount}
          data-edits={totalEdits}
          data-tool={tool}
          data-can-undo={canUndo ? 'true' : 'false'}
          data-can-redo={canRedo ? 'true' : 'false'}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`absolute inset-0 w-full h-full touch-none block ${
            tool === 'fill'
              ? 'z-10 pointer-events-none'
              : 'z-20 cursor-crosshair'
          }`}
          aria-label={t.coloringStudio.title}
        />

        {/* Layer 4: Crisp Black Outlines & Pupils Always Stay On Top */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-30 pointer-events-none select-none p-2 sm:p-4"
        >
          <svg viewBox="0 0 400 300" className="w-full h-full">
            {lesson.steps.map((step) =>
              step.shapes.map((shape, idx) => {
                const key = `ol-s${step.stepNumber}-i${idx}`;
                const hasStroke = shape.stroke !== 'none';
                if (hasStroke) {
                  return renderSvgShapeElement(shape, key, {
                    fill: 'none',
                    stroke: '#1E293B',
                    strokeWidth: Math.max(3.5, shape.strokeWidth ?? 4),
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                  });
                }
                if (!shouldRenderFixedDetail(shape)) return null;
                const detailFill = shape.fill === '#FFFFFF' ? '#FFFFFF' : '#1E293B';
                return renderSvgShapeElement(shape, key, {
                  fill: detailFill,
                  stroke: 'none',
                });
              })
            )}
          </svg>
        </div>
      </div>

      {/* Coloring Toolbar */}
      <div className="bg-surface border border-line rounded-3xl p-3.5 sm:p-4 space-y-3">
        {/* Row 1: Color Palette + Filled Region Count */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-muted mr-0.5">{t.common.colors}</span>
            {fullPalette.map((swatch) => {
              const active = tool !== 'eraser' && color === swatch;
              return (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => {
                    setColor(swatch);
                    if (tool === 'eraser') setTool('fill');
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

          <p className="text-xs font-semibold text-ink-muted tabular-nums whitespace-nowrap">
            {filledRegionCount} {t.coloringStudio.fillsCount}
          </p>
        </div>

        {/* Row 2: Fill / Brush / Pencil / Eraser + Brush Size + Undo / Redo / Clear */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-line">
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex flex-wrap items-center rounded-xl bg-paper-warm border border-line p-1"
              role="group"
              aria-label={t.aria.coloringTools}
            >
              <button
                type="button"
                onClick={() => setTool('fill')}
                aria-pressed={tool === 'fill'}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  tool === 'fill'
                    ? 'bg-surface text-coral shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <PaintBucket className="w-4 h-4" aria-hidden="true" />
                <span>{t.coloringStudio.fillTool}</span>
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
                <span>{t.coloringStudio.brushTool}</span>
              </button>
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
                <span>{t.coloringStudio.pencilTool}</span>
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
                <span>{t.coloringStudio.eraserTool}</span>
              </button>
            </div>

            {tool !== 'fill' && (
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
                      className={`min-w-[38px] min-h-[40px] px-1.5 rounded-lg flex items-center justify-center transition-colors ${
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
            )}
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
              onClick={() => setShowClearConfirm(true)}
              disabled={totalEdits === 0}
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.clearCanvas}</span>
            </Button>
          </div>
        </div>

        {/* Inline Clear Confirmation */}
        {showClearConfirm && (
          <div
            role="alertdialog"
            aria-label={t.coloringStudio.clearConfirm}
            className="bg-paper-warm border border-coral/40 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <p className="text-sm font-semibold text-ink">{t.coloringStudio.clearConfirm}</p>
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="danger" size="sm" onClick={executeClear}>
                {t.coloringStudio.clearYes}
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setShowClearConfirm(false)}>
                {t.coloringStudio.clearCancel}
              </Button>
            </div>
          </div>
        )}

        {saveError && (
          <p role="alert" className="text-xs font-semibold text-coral pt-2">
            {t.common.saveErrorQuota}
          </p>
        )}

        {/* Row 3: Tool hint + Download & Save */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-line">
          <p className="text-xs text-ink-muted">{activeHint}</p>
          <div className="flex items-center gap-2 shrink-0 justify-end">
            <Button variant="secondary" size="sm" onClick={handleDownload}>
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.download}</span>
            </Button>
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
          </div>
        </div>
      </div>
    </div>
  );
}
