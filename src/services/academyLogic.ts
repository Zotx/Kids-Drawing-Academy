import type {
  CategoryId,
  Difficulty,
  DrawingLesson,
  LessonProgress,
  LessonTier,
  LevelId,
  ParentGateChallenge,
} from '../types';
import { computeCompletionAward } from './drawingEngine';

export interface LessonFilterOptions {
  levelId?: LevelId | 'all';
  categoryId?: CategoryId | 'all';
  difficulty?: Difficulty | 'all';
  tier?: LessonTier | 'all';
  query?: string;
}

export function filterLessons(
  lessons: DrawingLesson[],
  optionsOrLevel: LessonFilterOptions | LevelId | 'all',
  legacyCategoryId: CategoryId | 'all' = 'all'
): DrawingLesson[] {
  const opts: LessonFilterOptions =
    typeof optionsOrLevel === 'string'
      ? { levelId: optionsOrLevel, categoryId: legacyCategoryId }
      : optionsOrLevel;

  const levelId = opts.levelId ?? 'all';
  const categoryId = opts.categoryId ?? 'all';
  const difficulty = opts.difficulty ?? 'all';
  const tier = opts.tier ?? 'all';
  const normalizedQuery = (opts.query ?? '').trim().toLowerCase();

  return lessons.filter((lesson) => {
    if (levelId !== 'all' && lesson.levelId !== levelId) return false;
    if (categoryId !== 'all' && lesson.categoryId !== categoryId) return false;
    if (difficulty !== 'all' && lesson.difficulty !== difficulty) return false;
    if (tier !== 'all' && lesson.tier !== tier) return false;

    if (normalizedQuery) {
      const haystack = [
        lesson.id,
        lesson.title.en,
        lesson.title.hi,
        lesson.summary.en,
        lesson.summary.hi,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });
}

export function getFeaturedLessons(lessons: DrawingLesson[]): DrawingLesson[] {
  return lessons.filter((lesson) => lesson.isFeatured);
}

export function getPopularLessons(lessons: DrawingLesson[]): DrawingLesson[] {
  return lessons.filter((lesson) => lesson.isPopular);
}

export function countLessonsByLevel(lessons: DrawingLesson[], levelId: LevelId): number {
  return lessons.filter((lesson) => lesson.levelId === levelId).length;
}

export function countLessonsByCategory(lessons: DrawingLesson[], categoryId: CategoryId): number {
  return lessons.filter((lesson) => lesson.categoryId === categoryId).length;
}

export function calculateProgressPercent(stepIndex: number, totalSteps: number): number {
  if (totalSteps <= 0) return 0;
  const clamped = Math.max(0, Math.min(stepIndex + 1, totalSteps));
  return Math.round((clamped / totalSteps) * 100);
}

export function upsertLessonProgress(
  existing: Record<string, LessonProgress>,
  lesson: DrawingLesson,
  stepIndex: number,
  markCompleted = false
): Record<string, LessonProgress> {
  const prev = existing[lesson.id];
  const stepNumber = Math.max(1, Math.min(stepIndex + 1, lesson.steps.length));
  const bestStep = Math.max(prev?.completedStep ?? 0, stepNumber);
  const completed = markCompleted || prev?.completed || bestStep >= lesson.steps.length;
  const award = completed ? computeCompletionAward(lesson) : null;

  return {
    ...existing,
    [lesson.id]: {
      lessonId: lesson.id,
      completedStep: bestStep,
      totalSteps: lesson.steps.length,
      completed,
      starsEarned: completed ? Math.max(prev?.starsEarned ?? 0, award?.stars ?? 1) : prev?.starsEarned,
      badgeTier: completed ? (award?.badgeTier ?? prev?.badgeTier ?? 'star') : prev?.badgeTier,
      updatedAt: new Date().toISOString(),
    },
  };
}

export function createParentGateChallenge(seedA?: number, seedB?: number): ParentGateChallenge {
  const a = seedA ?? 4 + Math.floor(Math.random() * 6);
  const b = seedB ?? 3 + Math.floor(Math.random() * 7);
  return { a, b, answer: a * b };
}

export function verifyParentGateAnswer(challenge: ParentGateChallenge, rawInput: string): boolean {
  const trimmed = rawInput.trim();
  if (!trimmed || !/^\d+$/.test(trimmed)) return false;
  return Number.parseInt(trimmed, 10) === challenge.answer;
}

export function buildSafeFilename(title: string): string {
  const cleaned = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${cleaned || 'kids-drawing'}.png`;
}
