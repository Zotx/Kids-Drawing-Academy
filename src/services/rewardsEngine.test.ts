import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DRAWING_CATEGORIES } from '../data/categories';
import { DRAWING_LESSONS } from '../data/lessons';
import { LEARNING_LEVELS } from '../data/levels';
import type { LessonProgress, SavedArtwork } from '../types';
import {
  computeDailyStreak,
  computeLearningSummary,
  evaluateBadges,
  getDailyChallenge,
  shiftDateKey,
} from './rewardsEngine';

describe('rewardsEngine', () => {
  it('picks a deterministic daily challenge for a given date key', () => {
    const a = getDailyChallenge(DRAWING_LESSONS, [], '2026-12-20');
    const b = getDailyChallenge(DRAWING_LESSONS, ['2026-12-20'], '2026-12-20');

    assert.ok(a && b);
    assert.equal(a.lesson.id, b.lesson.id);
    assert.equal(a.prompt.en, b.prompt.en);
    assert.equal(a.isCompleted, false);
    assert.equal(b.isCompleted, true);
  });

  it('computes consecutive daily streaks accurately across month boundaries', () => {
    assert.equal(shiftDateKey('2026-03-01', -1), '2026-02-28');
    assert.equal(computeDailyStreak([], '2026-03-02'), 0);
    assert.equal(computeDailyStreak(['2026-03-02', '2026-03-01', '2026-02-28'], '2026-03-02'), 3);
    // Yesterday still keeps streak alive before today is finished
    assert.equal(computeDailyStreak(['2026-03-01', '2026-02-28'], '2026-03-02'), 2);
    // Gap resets streak
    assert.equal(computeDailyStreak(['2026-02-27'], '2026-03-02'), 0);
  });

  it('computes learning summary and unlocks matching badges', () => {
    const progress: Record<string, LessonProgress> = {
      'playful-dog': {
        lessonId: 'playful-dog',
        completedStep: 8,
        totalSteps: 8,
        completed: true,
        starsEarned: 3,
        badgeTier: 'gold',
        updatedAt: '2026-12-20T09:00:00Z',
      },
      'smiling-sun': {
        lessonId: 'smiling-sun',
        completedStep: 4,
        totalSteps: 4,
        completed: true,
        starsEarned: 2,
        badgeTier: 'silver',
        updatedAt: '2026-12-20T09:10:00Z',
      },
      'friendly-cat': {
        lessonId: 'friendly-cat',
        completedStep: 2,
        totalSteps: 5,
        completed: false,
        updatedAt: '2026-12-20T09:15:00Z',
      },
    };

    const artworks: SavedArtwork[] = [
      {
        id: 'art-1',
        title: 'Rainbow Dog',
        mode: 'coloring',
        dataUrl: 'data:image/png;base64,aaa',
        createdAt: '2026-12-20T09:20:00Z',
      },
    ];

    const summary = computeLearningSummary(
      DRAWING_LESSONS,
      DRAWING_CATEGORIES,
      LEARNING_LEVELS,
      progress,
      artworks,
      ['2026-12-20'],
      '2026-12-20'
    );

    assert.equal(summary.completedLessons, 2);
    assert.equal(summary.totalLessons, DRAWING_LESSONS.length);
    assert.equal(summary.inProgressLessons, 1);
    assert.equal(summary.totalStarsEarned, 5);
    assert.equal(summary.maxPossibleStars, DRAWING_LESSONS.length * 3);
    assert.equal(summary.savedArtworksCount, 1);
    assert.equal(summary.dailyCompletedToday, true);
    assert.equal(summary.dailyStreak, 1);
    assert.equal(summary.categoriesCompletedCount, 2);

    const badges = evaluateBadges(DRAWING_LESSONS, summary, progress, artworks, ['2026-12-20']);
    const byId = Object.fromEntries(badges.map((b) => [b.id, b.unlocked]));

    assert.equal(byId['first-lesson'], true);
    assert.equal(byId['first-save'], true);
    assert.equal(byId['color-explorer'], true);
    assert.equal(byId['tracer-pro'], false);
    assert.equal(byId['star-collector'], true);
    assert.equal(byId['detail-artist'], true);
    assert.equal(byId['daily-hero'], true);
    assert.equal(byId['world-explorer'], false);
  });
});
