import test from 'node:test';
import assert from 'node:assert/strict';
import { DRAWING_CATEGORIES } from '../data/categories';
import { DRAWING_LESSONS } from '../data/lessons';
import {
  buildSafeFilename,
  calculateProgressPercent,
  countLessonsByCategory,
  countLessonsByLevel,
  createParentGateChallenge,
  filterLessons,
  getFeaturedLessons,
  getPopularLessons,
  upsertLessonProgress,
  verifyParentGateAnswer,
} from './academyLogic';

test('lesson library ships JSON-serializable lessons covering all 7 categories including 8-step dog lesson', () => {
  assert.ok(DRAWING_LESSONS.length >= 11);
  assert.equal(DRAWING_CATEGORIES.length, 7);

  // Confirm pure JSON portability for future Android reuse
  const roundTrip = JSON.parse(JSON.stringify(DRAWING_LESSONS));
  assert.equal(roundTrip.length, DRAWING_LESSONS.length);

  // Confirm every lesson ID is unique and every category has at least 1 lesson
  const ids = new Set(DRAWING_LESSONS.map((l) => l.id));
  assert.equal(ids.size, DRAWING_LESSONS.length);
  for (const cat of DRAWING_CATEGORIES) {
    assert.ok(countLessonsByCategory(DRAWING_LESSONS, cat.id) >= 1, `Missing lesson for ${cat.id}`);
  }

  // Confirm 8-step playful-dog test lesson
  const dog = DRAWING_LESSONS.find((l) => l.id === 'playful-dog');
  assert.ok(dog, 'playful-dog lesson must exist');
  assert.equal(dog.steps.length, 8);
});

test('filterLessons supports search, level, category, difficulty, and tier', () => {
  assert.equal(filterLessons(DRAWING_LESSONS, 'all', 'all').length, DRAWING_LESSONS.length);
  assert.equal(filterLessons(DRAWING_LESSONS, { difficulty: 'advanced' }).length, 1);
  assert.equal(filterLessons(DRAWING_LESSONS, { tier: 'premium' }).length, 2);
  assert.equal(filterLessons(DRAWING_LESSONS, { tier: 'free' }).length, 9);
  assert.equal(filterLessons(DRAWING_LESSONS, { query: 'dragon' }).length, 1);
  assert.equal(filterLessons(DRAWING_LESSONS, { query: 'पिल्ला' }).length, 1);
  assert.equal(filterLessons(DRAWING_LESSONS, { query: 'बिल्ली' }).length, 1);
  assert.equal(filterLessons(DRAWING_LESSONS, { categoryId: 'fantasy' }).length, 1);
});

test('featured and popular helpers return curated subsets', () => {
  assert.ok(getFeaturedLessons(DRAWING_LESSONS).length >= 5);
  assert.ok(getPopularLessons(DRAWING_LESSONS).length >= 5);
});

test('count helpers match level and category totals', () => {
  assert.equal(countLessonsByLevel(DRAWING_LESSONS, 'little'), 3);
  assert.equal(countLessonsByLevel(DRAWING_LESSONS, 'young'), 5);
  assert.equal(countLessonsByLevel(DRAWING_LESSONS, 'creative'), 3);
  assert.equal(countLessonsByCategory(DRAWING_LESSONS, 'animals'), 2);
  assert.equal(countLessonsByCategory(DRAWING_LESSONS, 'nature'), 2);
  assert.equal(countLessonsByCategory(DRAWING_LESSONS, 'birds'), 1);
  assert.equal(countLessonsByCategory(DRAWING_LESSONS, 'fruits'), 1);
  assert.equal(countLessonsByCategory(DRAWING_LESSONS, 'objects'), 2);
  assert.equal(countLessonsByCategory(DRAWING_LESSONS, 'fantasy'), 1);
});

test('calculateProgressPercent computes bounded percentages', () => {
  assert.equal(calculateProgressPercent(0, 4), 25);
  assert.equal(calculateProgressPercent(3, 4), 100);
  assert.equal(calculateProgressPercent(10, 4), 100);
  assert.equal(calculateProgressPercent(0, 0), 0);
});

test('upsertLessonProgress preserves highest step and completion flag', () => {
  const lesson = DRAWING_LESSONS[0];
  let map = upsertLessonProgress({}, lesson, 1);
  assert.equal(map[lesson.id].completedStep, 2);
  assert.equal(map[lesson.id].completed, false);

  map = upsertLessonProgress(map, lesson, 0);
  assert.equal(map[lesson.id].completedStep, 2);

  map = upsertLessonProgress(map, lesson, lesson.steps.length - 1, true);
  assert.equal(map[lesson.id].completed, true);
  assert.equal(map[lesson.id].completedStep, lesson.steps.length);
  assert.ok((map[lesson.id].starsEarned ?? 0) >= 1);
  assert.ok(map[lesson.id].badgeTier);
});

test('parent gate challenge verifies strictly numeric exact answers', () => {
  const challenge = createParentGateChallenge(6, 7);
  assert.equal(challenge.answer, 42);
  assert.equal(verifyParentGateAnswer(challenge, '42'), true);
  assert.equal(verifyParentGateAnswer(challenge, ' 42 '), true);
  assert.equal(verifyParentGateAnswer(challenge, '41'), false);
  assert.equal(verifyParentGateAnswer(challenge, '42abc'), false);
  assert.equal(verifyParentGateAnswer(challenge, ''), false);
});

test('buildSafeFilename sanitizes titles cleanly', () => {
  assert.equal(buildSafeFilename('My Happy Cat!'), 'my-happy-cat.png');
  assert.equal(buildSafeFilename('   '), 'kids-drawing.png');
});
