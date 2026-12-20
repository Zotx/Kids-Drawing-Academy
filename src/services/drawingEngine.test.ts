import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CANVAS_VIEWBOX,
  canRedoHistory,
  canUndoHistory,
  clearWithUndo,
  commitStroke,
  computeCompletionAward,
  computeEffectiveStrokeWidth,
  createHistoryState,
  redoStroke,
  resetHistory,
  screenToNormalized,
  undoStroke,
} from './drawingEngine';
import type { DrawingStroke } from '../types';

function makeStroke(id: string, color = '#1E293B'): DrawingStroke {
  return {
    id,
    tool: 'brush',
    color,
    size: 10,
    points: [
      { x: 100, y: 120 },
      { x: 200, y: 180 },
    ],
  };
}

test('history supports commit, undo, redo, branch truncation, and undoable clear', () => {
  let state = createHistoryState();
  assert.equal(canUndoHistory(state), false);
  assert.equal(canRedoHistory(state), false);

  state = commitStroke(state, makeStroke('s1'));
  state = commitStroke(state, makeStroke('s2', '#E11D48'));
  assert.equal(state.present.length, 2);
  assert.equal(canUndoHistory(state), true);
  assert.equal(canRedoHistory(state), false);

  // Undo once
  state = undoStroke(state);
  assert.deepEqual(
    state.present.map((s) => s.id),
    ['s1']
  );
  assert.equal(canRedoHistory(state), true);

  // Redo restores s2
  state = redoStroke(state);
  assert.deepEqual(
    state.present.map((s) => s.id),
    ['s1', 's2']
  );
  assert.equal(canRedoHistory(state), false);

  // Undo then commit new stroke clears redo stack
  state = undoStroke(state);
  state = commitStroke(state, makeStroke('s3', '#0284C7'));
  assert.deepEqual(
    state.present.map((s) => s.id),
    ['s1', 's3']
  );
  assert.equal(canRedoHistory(state), false);

  // Clear is undoable
  state = clearWithUndo(state);
  assert.equal(state.present.length, 0);
  state = undoStroke(state);
  assert.deepEqual(
    state.present.map((s) => s.id),
    ['s1', 's3']
  );

  // Restart resets completely
  state = resetHistory();
  assert.equal(state.present.length, 0);
  assert.equal(canUndoHistory(state), false);
  assert.equal(canRedoHistory(state), false);
});

test('screenToNormalized scales across responsive screen sizes and clamps edges', () => {
  const center = screenToNormalized(250, 200, { left: 50, top: 50, width: 400, height: 300 });
  assert.equal(center.x, CANVAS_VIEWBOX.width / 2);
  assert.equal(center.y, CANVAS_VIEWBOX.height / 2);

  const clamped = screenToNormalized(-40, 999, { left: 0, top: 0, width: 400, height: 300 }, 0.8);
  assert.equal(clamped.x, 0);
  assert.equal(clamped.y, CANVAS_VIEWBOX.height);
  assert.equal(clamped.pressure, 0.8);
});

test('tool width math differentiates pencil, brush, and eraser cleanly', () => {
  const pencil = computeEffectiveStrokeWidth('pencil', 10);
  const brush = computeEffectiveStrokeWidth('brush', 10);
  const eraser = computeEffectiveStrokeWidth('eraser', 10);
  assert.ok(pencil < brush, 'pencil should be finer than brush');
  assert.ok(eraser > brush, 'eraser should be wider than brush');

  const lightBrush = computeEffectiveStrokeWidth('brush', 10, 0.2);
  const heavyBrush = computeEffectiveStrokeWidth('brush', 10, 0.95);
  assert.ok(lightBrush < heavyBrush, 'stylus pressure should modulate brush width');
});

test('computeCompletionAward rewards multi-step and advanced lessons dynamically', () => {
  const easyFour = computeCompletionAward({
    difficulty: 'easy',
    steps: [{}, {}, {}, {}] as never[],
  });
  assert.equal(easyFour.badgeTier, 'star');
  assert.equal(easyFour.stars, 1);

  const mediumFive = computeCompletionAward({
    difficulty: 'medium',
    steps: [{}, {}, {}, {}, {}] as never[],
  });
  assert.equal(mediumFive.badgeTier, 'silver');
  assert.equal(mediumFive.stars, 2);

  const eightStepDog = computeCompletionAward({
    difficulty: 'medium',
    steps: [{}, {}, {}, {}, {}, {}, {}, {}] as never[],
  });
  assert.equal(eightStepDog.badgeTier, 'gold');
  assert.equal(eightStepDog.stars, 3);
});
