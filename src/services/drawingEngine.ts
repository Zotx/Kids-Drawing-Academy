import type { BadgeTier, DrawingLesson, DrawingStroke, DrawingTool, StrokePoint } from '../types';

export const CANVAS_VIEWBOX = { width: 800, height: 600 } as const;
export const MAX_HISTORY_SNAPSHOTS = 40;

export interface StrokeHistoryState {
  /** Past snapshots before the current strokes state (enables multi-step undo including Clear) */
  past: DrawingStroke[][];
  /** Current active vector strokes */
  present: DrawingStroke[];
  /** Future snapshots after undo (enables redo until a new edit branches history) */
  future: DrawingStroke[][];
}

export function createHistoryState(initialStrokes: DrawingStroke[] = []): StrokeHistoryState {
  return {
    past: [],
    present: [...initialStrokes],
    future: [],
  };
}

export function commitStroke(
  state: StrokeHistoryState,
  stroke: DrawingStroke
): StrokeHistoryState {
  if (!stroke.points.length) return state;
  const nextPast = [...state.past, state.present].slice(-MAX_HISTORY_SNAPSHOTS);
  return {
    past: nextPast,
    present: [...state.present, stroke],
    future: [],
  };
}

export function undoStroke(state: StrokeHistoryState): StrokeHistoryState {
  if (state.past.length === 0) return state;
  const previous = state.past[state.past.length - 1];
  return {
    past: state.past.slice(0, -1),
    present: previous,
    future: [state.present, ...state.future].slice(0, MAX_HISTORY_SNAPSHOTS),
  };
}

export function redoStroke(state: StrokeHistoryState): StrokeHistoryState {
  if (state.future.length === 0) return state;
  const [next, ...remainingFuture] = state.future;
  return {
    past: [...state.past, state.present].slice(-MAX_HISTORY_SNAPSHOTS),
    present: next,
    future: remainingFuture,
  };
}

export function clearWithUndo(state: StrokeHistoryState): StrokeHistoryState {
  if (state.present.length === 0) return state;
  return {
    past: [...state.past, state.present].slice(-MAX_HISTORY_SNAPSHOTS),
    present: [],
    future: [],
  };
}

export function resetHistory(): StrokeHistoryState {
  return createHistoryState([]);
}

export function canUndoHistory(state: StrokeHistoryState): boolean {
  return state.past.length > 0;
}

export function canRedoHistory(state: StrokeHistoryState): boolean {
  return state.future.length > 0;
}

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Convert pointer screen coordinates to normalized 800x600 canvas space so strokes
 * remain crisp and properly positioned across window resizes and devicePixelRatio changes.
 */
export function screenToNormalized(
  clientX: number,
  clientY: number,
  rect: RectLike,
  pressure?: number
): StrokePoint {
  const safeW = rect.width > 0 ? rect.width : 1;
  const safeH = rect.height > 0 ? rect.height : 1;
  const nx = ((clientX - rect.left) / safeW) * CANVAS_VIEWBOX.width;
  const ny = ((clientY - rect.top) / safeH) * CANVAS_VIEWBOX.height;
  const x = Math.max(0, Math.min(CANVAS_VIEWBOX.width, Math.round(nx * 10) / 10));
  const y = Math.max(0, Math.min(CANVAS_VIEWBOX.height, Math.round(ny * 10) / 10));

  if (typeof pressure === 'number' && Number.isFinite(pressure) && pressure > 0) {
    return { x, y, pressure: Math.max(0.1, Math.min(1, Math.round(pressure * 100) / 100)) };
  }
  return { x, y };
}

/** Compute crisp stroke width for each tool and optional stylus pressure */
export function computeEffectiveStrokeWidth(
  tool: DrawingTool,
  baseSize: number,
  pressure?: number
): number {
  const clampedBase = Math.max(1, baseSize);
  const p =
    typeof pressure === 'number' && pressure > 0
      ? Math.max(0.45, Math.min(1.45, 0.55 + pressure * 0.9))
      : 1;

  if (tool === 'pencil') {
    return Math.max(1.5, Math.round(clampedBase * 0.48 * p * 10) / 10);
  }
  if (tool === 'eraser') {
    return Math.max(8, Math.round(clampedBase * 2.1 * 10) / 10);
  }
  return Math.max(2, Math.round(clampedBase * p * 10) / 10);
}

/** Determine stroke alpha (pencil has a gentle graphite texture feel, brush is opaque) */
export function getToolAlpha(tool: DrawingTool): number {
  return tool === 'pencil' ? 0.88 : 1;
}

/** Determine star count & badge tier for completing any lesson dynamically */
export function computeCompletionAward(lesson: Pick<DrawingLesson, 'steps' | 'difficulty'>): {
  stars: number;
  badgeTier: BadgeTier;
} {
  const stepCount = lesson.steps.length;
  if (lesson.difficulty === 'advanced' || stepCount >= 7) {
    return { stars: 3, badgeTier: 'gold' };
  }
  if (lesson.difficulty === 'medium' || stepCount >= 5) {
    return { stars: 2, badgeTier: 'silver' };
  }
  return { stars: 1, badgeTier: 'star' };
}

/** Render normalized vector strokes crisply onto a 2D context of any physical pixel size */
export function renderStrokesToContext(
  ctx: CanvasRenderingContext2D,
  strokes: DrawingStroke[],
  targetWidth: number,
  targetHeight: number
): void {
  const scaleX = targetWidth / CANVAS_VIEWBOX.width;
  const scaleY = targetHeight / CANVAS_VIEWBOX.height;
  const widthScale = (scaleX + scaleY) / 2;

  ctx.save();
  ctx.clearRect(0, 0, targetWidth, targetHeight);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const stroke of strokes) {
    if (stroke.points.length === 0) continue;

    ctx.save();
    const isEraser = stroke.tool === 'eraser';
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.globalAlpha = isEraser ? 1 : getToolAlpha(stroke.tool);

    const first = stroke.points[0];
    const strokeWidth =
      computeEffectiveStrokeWidth(stroke.tool, stroke.size, first.pressure) * widthScale;

    if (stroke.points.length === 1) {
      ctx.fillStyle = isEraser ? '#000000' : stroke.color;
      ctx.beginPath();
      ctx.arc(first.x * scaleX, first.y * scaleY, strokeWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      continue;
    }

    ctx.strokeStyle = isEraser ? '#000000' : stroke.color;
    ctx.lineWidth = strokeWidth;
    ctx.beginPath();
    ctx.moveTo(first.x * scaleX, first.y * scaleY);

    for (let i = 1; i < stroke.points.length - 1; i++) {
      const curr = stroke.points[i];
      const next = stroke.points[i + 1];
      const midX = ((curr.x + next.x) / 2) * scaleX;
      const midY = ((curr.y + next.y) / 2) * scaleY;
      ctx.quadraticCurveTo(curr.x * scaleX, curr.y * scaleY, midX, midY);
    }

    const last = stroke.points[stroke.points.length - 1];
    ctx.lineTo(last.x * scaleX, last.y * scaleY);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}
