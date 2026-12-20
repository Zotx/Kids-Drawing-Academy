import type { DrawingLesson, DrawingShape, DrawingStroke } from '../types';

export interface ColoringSnapshot {
  /** Map of stable shape key (e.g. "step-1-shape-0") -> hex fill color */
  fills: Record<string, string>;
  /** Freehand brush/pencil/eraser strokes layered cleanly under the outlines */
  strokes: DrawingStroke[];
}

export interface ColoringHistoryState {
  past: ColoringSnapshot[];
  present: ColoringSnapshot;
  future: ColoringSnapshot[];
}

export const MAX_COLORING_HISTORY = 40;

export function createColoringHistory(
  initial?: Partial<ColoringSnapshot>
): ColoringHistoryState {
  return {
    past: [],
    present: {
      fills: { ...(initial?.fills ?? {}) },
      strokes: [...(initial?.strokes ?? [])],
    },
    future: [],
  };
}

function cloneSnapshot(snapshot: ColoringSnapshot): ColoringSnapshot {
  return {
    fills: { ...snapshot.fills },
    strokes: [...snapshot.strokes],
  };
}

export function applyRegionFill(
  state: ColoringHistoryState,
  regionKey: string,
  color: string | null
): ColoringHistoryState {
  const prevColor = state.present.fills[regionKey] ?? null;
  if (prevColor === color) return state;

  const nextFills = { ...state.present.fills };
  if (color === null) {
    delete nextFills[regionKey];
  } else {
    nextFills[regionKey] = color;
  }

  return {
    past: [...state.past, cloneSnapshot(state.present)].slice(-MAX_COLORING_HISTORY),
    present: {
      fills: nextFills,
      strokes: [...state.present.strokes],
    },
    future: [],
  };
}

export function commitColoringStroke(
  state: ColoringHistoryState,
  stroke: DrawingStroke
): ColoringHistoryState {
  if (!stroke.points.length) return state;
  return {
    past: [...state.past, cloneSnapshot(state.present)].slice(-MAX_COLORING_HISTORY),
    present: {
      fills: { ...state.present.fills },
      strokes: [...state.present.strokes, stroke],
    },
    future: [],
  };
}

export function undoColoring(state: ColoringHistoryState): ColoringHistoryState {
  if (state.past.length === 0) return state;
  const previous = state.past[state.past.length - 1];
  return {
    past: state.past.slice(0, -1),
    present: cloneSnapshot(previous),
    future: [cloneSnapshot(state.present), ...state.future].slice(0, MAX_COLORING_HISTORY),
  };
}

export function redoColoring(state: ColoringHistoryState): ColoringHistoryState {
  if (state.future.length === 0) return state;
  const [next, ...remaining] = state.future;
  return {
    past: [...state.past, cloneSnapshot(state.present)].slice(-MAX_COLORING_HISTORY),
    present: cloneSnapshot(next),
    future: remaining,
  };
}

export function clearColoringWithUndo(state: ColoringHistoryState): ColoringHistoryState {
  const hasContent =
    Object.keys(state.present.fills).length > 0 || state.present.strokes.length > 0;
  if (!hasContent) return state;
  return {
    past: [...state.past, cloneSnapshot(state.present)].slice(-MAX_COLORING_HISTORY),
    present: { fills: {}, strokes: [] },
    future: [],
  };
}

export function canUndoColoring(state: ColoringHistoryState): boolean {
  return state.past.length > 0;
}

export function canRedoColoring(state: ColoringHistoryState): boolean {
  return state.future.length > 0;
}

export function countColoringEdits(snapshot: ColoringSnapshot): number {
  return Object.keys(snapshot.fills).length + snapshot.strokes.length;
}

/**
 * Determine whether a shape from a lesson represents a closed, fillable coloring region.
 * Lines and stroke-less detail dots (like eye sparkles or pupils) remain fixed on the outline layer.
 */
export function isFillableShape(shape: DrawingShape): boolean {
  if (shape.kind === 'line') return false;
  if (shape.stroke === 'none') return false;
  if (shape.fill === 'none' && shape.kind === 'path') {
    // Open decorative curves (eyebrows, smile lines, whiskers) are not fillable pockets
    return Boolean(shape.d && shape.d.trim().toUpperCase().endsWith('Z'));
  }
  return true;
}

export interface ColoringRegionEntry {
  key: string;
  shape: DrawingShape;
}

/** Extract stable fillable regions in painting order for any DrawingLesson */
export function extractFillableRegions(lesson: DrawingLesson): ColoringRegionEntry[] {
  const regions: ColoringRegionEntry[] = [];
  for (const step of lesson.steps) {
    step.shapes.forEach((shape, idx) => {
      if (isFillableShape(shape)) {
        regions.push({
          key: `s${step.stepNumber}-i${idx}`,
          shape,
        });
      }
    });
  }
  return regions;
}
