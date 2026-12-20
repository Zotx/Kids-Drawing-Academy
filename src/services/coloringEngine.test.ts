import test from 'node:test';
import assert from 'node:assert/strict';
import { DRAWING_LESSONS } from '../data/lessons';
import {
  applyRegionFill,
  canRedoColoring,
  canUndoColoring,
  clearColoringWithUndo,
  commitColoringStroke,
  countColoringEdits,
  createColoringHistory,
  extractFillableRegions,
  redoColoring,
  undoColoring,
} from './coloringEngine';
import type { DrawingStroke } from '../types';

const sampleStroke: DrawingStroke = {
  id: 'st-1',
  tool: 'brush',
  color: '#0284C7',
  size: 12,
  points: [
    { x: 50, y: 60 },
    { x: 120, y: 80 },
  ],
};

test('coloring history unifies region fills and freehand strokes with undo/redo', () => {
  let state = createColoringHistory();
  assert.equal(canUndoColoring(state), false);
  assert.equal(canRedoColoring(state), false);
  assert.equal(countColoringEdits(state.present), 0);

  // Fill region 1
  state = applyRegionFill(state, 's1-i0', '#F59E0B');
  assert.equal(state.present.fills['s1-i0'], '#F59E0B');
  assert.equal(countColoringEdits(state.present), 1);

  // Add freehand stroke
  state = commitColoringStroke(state, sampleStroke);
  assert.equal(state.present.strokes.length, 1);
  assert.equal(countColoringEdits(state.present), 2);

  // Undo stroke leaves fill intact
  state = undoColoring(state);
  assert.equal(state.present.strokes.length, 0);
  assert.equal(state.present.fills['s1-i0'], '#F59E0B');
  assert.equal(canRedoColoring(state), true);

  // Undo fill restores empty state
  state = undoColoring(state);
  assert.equal(countColoringEdits(state.present), 0);

  // Redo twice restores both
  state = redoColoring(state);
  state = redoColoring(state);
  assert.equal(state.present.fills['s1-i0'], '#F59E0B');
  assert.equal(state.present.strokes.length, 1);
  assert.equal(canRedoColoring(state), false);

  // Clear is undoable
  state = clearColoringWithUndo(state);
  assert.equal(countColoringEdits(state.present), 0);
  state = undoColoring(state);
  assert.equal(state.present.fills['s1-i0'], '#F59E0B');
  assert.equal(state.present.strokes.length, 1);
});

test('extractFillableRegions returns closed fillable shapes across all lessons', () => {
  for (const lesson of DRAWING_LESSONS) {
    const regions = extractFillableRegions(lesson);
    assert.ok(regions.length >= 1, `Expected fillable regions for ${lesson.id}`);
    const keys = new Set(regions.map((r) => r.key));
    assert.equal(keys.size, regions.length, `Duplicate region keys in ${lesson.id}`);
  }
});

test('applyRegionFill ignores redundant fill and supports clearing a single region', () => {
  let state = createColoringHistory();
  state = applyRegionFill(state, 's1-i0', '#E11D48');
  const unchanged = applyRegionFill(state, 's1-i0', '#E11D48');
  assert.equal(unchanged, state);

  state = applyRegionFill(state, 's1-i0', null);
  assert.equal(state.present.fills['s1-i0'], undefined);
  assert.equal(countColoringEdits(state.present), 0);
});
