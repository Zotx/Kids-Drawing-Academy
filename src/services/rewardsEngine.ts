import type {
  CategoryId,
  DrawingCategory,
  DrawingLesson,
  LearningLevel,
  LessonProgress,
  LevelId,
  LocalizedText,
  SavedArtwork,
} from '../types';

export type BadgeId =
  | 'first-lesson'
  | 'first-save'
  | 'color-explorer'
  | 'tracer-pro'
  | 'star-collector'
  | 'detail-artist'
  | 'daily-hero'
  | 'world-explorer';

export interface BadgeStatus {
  id: BadgeId;
  unlocked: boolean;
  progressCurrent: number;
  progressTarget: number;
  accent: 'marigold' | 'sky' | 'meadow' | 'coral' | 'indigo';
}

export interface DailyChallengeInfo {
  dateKey: string;
  lesson: DrawingLesson;
  prompt: LocalizedText;
  isCompleted: boolean;
}

export interface GroupProgressStat {
  id: string;
  completed: number;
  total: number;
  percent: number;
}

export interface LearningSummary {
  completedLessons: number;
  totalLessons: number;
  inProgressLessons: number;
  totalStarsEarned: number;
  maxPossibleStars: number;
  completionPercent: number;
  savedArtworksCount: number;
  categoriesCompletedCount: number;
  levelStats: Record<LevelId, GroupProgressStat>;
  categoryStats: Record<CategoryId, GroupProgressStat>;
  dailyCompletedToday: boolean;
  dailyStreak: number;
}

export const DAILY_CHALLENGE_PROMPTS: readonly LocalizedText[] = [
  {
    en: 'Try adding a cheerful background like clouds, grass, or bright stars after you finish!',
    hi: 'चित्र पूरा होने के बाद बादल, घास या चमकते सितारों जैसी प्यारी पृष्ठभूमि जोड़ें!',
  },
  {
    en: 'Use at least three favorite colors from your palette to make it extra vibrant.',
    hi: 'अपने चित्र को और भी रंगीन बनाने के लिए कम से कम तीन पसंदीदा रंग इस्तेमाल करें।',
  },
  {
    en: 'Take your time with gentle strokes — every artist improves one line at a time.',
    hi: 'धीरे-धीरे और आराम से रेखाएँ खींचें — हर कलाकार एक-एक रेखा से बेहतर बनता है।',
  },
  {
    en: 'Give your drawing a fun title and save it to your private My Artwork gallery.',
    hi: 'अपने चित्र को एक मज़ेदार नाम दें और इसे मेरी कलाकृतियाँ गैलरी में सहेजें।',
  },
  {
    en: 'Try drawing the outlines first, then switch to a thicker brush to fill in color.',
    hi: 'पहले पतली रेखाओं से आकार बनाएँ, फिर मोटे ब्रश से सुंदर रंग भरें।',
  },
  {
    en: 'Add one tiny surprise detail of your own — maybe a smiling sun or a little butterfly!',
    hi: 'अपनी कल्पना से एक प्यारा विवरण जोड़ें — जैसे मुस्कुराता सूरज या छोटी तितली!',
  },
];

/** Returns local calendar date key formatted as YYYY-MM-DD. */
export function getTodayDateKey(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Shifts a YYYY-MM-DD date key by a signed number of days without DST drift. */
export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return dateKey;
  const dt = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Deterministic string hash for stable daily challenge selection. */
function hashDateKey(key: string): number {
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Picks a deterministic daily drawing challenge for a given YYYY-MM-DD key. */
export function getDailyChallenge(
  lessons: readonly DrawingLesson[],
  completedDateKeys: readonly string[],
  dateKey: string = getTodayDateKey()
): DailyChallengeInfo | null {
  if (lessons.length === 0) return null;
  const seed = hashDateKey(dateKey);
  const lesson = lessons[seed % lessons.length];
  const prompt = DAILY_CHALLENGE_PROMPTS[(seed >>> 3) % DAILY_CHALLENGE_PROMPTS.length];
  return {
    dateKey,
    lesson,
    prompt,
    isCompleted: completedDateKeys.includes(dateKey),
  };
}

/** Counts consecutive days completed ending today (or yesterday if today isn't completed yet). */
export function computeDailyStreak(
  completedDateKeys: readonly string[],
  todayKey: string = getTodayDateKey()
): number {
  if (completedDateKeys.length === 0) return 0;
  const dateSet = new Set(completedDateKeys);

  let cursor = dateSet.has(todayKey) ? todayKey : shiftDateKey(todayKey, -1);
  if (!dateSet.has(cursor)) return 0;

  let streak = 0;
  while (dateSet.has(cursor)) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }
  return streak;
}

/** Computes aggregate learning progress metrics across lessons, categories, levels, and artworks. */
export function computeLearningSummary(
  lessons: readonly DrawingLesson[],
  categories: readonly DrawingCategory[],
  levels: readonly LearningLevel[],
  progress: Record<string, LessonProgress>,
  artworks: readonly SavedArtwork[],
  dailyCompletedDates: readonly string[],
  todayKey: string = getTodayDateKey()
): LearningSummary {
  const totalLessons = lessons.length;
  let completedLessons = 0;
  let inProgressLessons = 0;
  let totalStarsEarned = 0;
  const completedCategorySet = new Set<CategoryId>();

  const levelStats = {} as Record<LevelId, GroupProgressStat>;
  for (const level of levels) {
    levelStats[level.id] = { id: level.id, completed: 0, total: 0, percent: 0 };
  }

  const categoryStats = {} as Record<CategoryId, GroupProgressStat>;
  for (const cat of categories) {
    categoryStats[cat.id] = { id: cat.id, completed: 0, total: 0, percent: 0 };
  }

  for (const lesson of lessons) {
    if (levelStats[lesson.levelId]) levelStats[lesson.levelId].total += 1;
    if (categoryStats[lesson.categoryId]) categoryStats[lesson.categoryId].total += 1;

    const rec = progress[lesson.id];
    if (!rec) continue;

    if (rec.completed) {
      completedLessons += 1;
      totalStarsEarned += rec.starsEarned ?? 1;
      completedCategorySet.add(lesson.categoryId);
      if (levelStats[lesson.levelId]) levelStats[lesson.levelId].completed += 1;
      if (categoryStats[lesson.categoryId]) categoryStats[lesson.categoryId].completed += 1;
    } else if (rec.completedStep > 0) {
      inProgressLessons += 1;
    }
  }

  for (const level of levels) {
    const stat = levelStats[level.id];
    stat.percent = stat.total > 0 ? Math.round((stat.completed / stat.total) * 100) : 0;
  }

  for (const cat of categories) {
    const stat = categoryStats[cat.id];
    stat.percent = stat.total > 0 ? Math.round((stat.completed / stat.total) * 100) : 0;
  }

  const maxPossibleStars = totalLessons * 3;
  const completionPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return {
    completedLessons,
    totalLessons,
    inProgressLessons,
    totalStarsEarned,
    maxPossibleStars,
    completionPercent,
    savedArtworksCount: artworks.length,
    categoriesCompletedCount: completedCategorySet.size,
    levelStats,
    categoryStats,
    dailyCompletedToday: dailyCompletedDates.includes(todayKey),
    dailyStreak: computeDailyStreak(dailyCompletedDates, todayKey),
  };
}

/** Evaluates achievement badges deterministically from local learning data. */
export function evaluateBadges(
  lessons: readonly DrawingLesson[],
  summary: LearningSummary,
  progress: Record<string, LessonProgress>,
  artworks: readonly SavedArtwork[],
  dailyCompletedDates: readonly string[]
): BadgeStatus[] {
  const hasColoringArtwork = artworks.some((item) => item.mode === 'coloring');
  const hasTracingArtwork = artworks.some((item) => item.mode === 'tracing');
  const hasDetailLesson = lessons.some(
    (lesson) =>
      (lesson.steps.length >= 8 || lesson.difficulty === 'advanced') &&
      Boolean(progress[lesson.id]?.completed)
  );
  const completedDailyCount = dailyCompletedDates.length;

  return [
    {
      id: 'first-lesson',
      unlocked: summary.completedLessons >= 1,
      progressCurrent: Math.min(summary.completedLessons, 1),
      progressTarget: 1,
      accent: 'meadow',
    },
    {
      id: 'first-save',
      unlocked: summary.savedArtworksCount >= 1,
      progressCurrent: Math.min(summary.savedArtworksCount, 1),
      progressTarget: 1,
      accent: 'sky',
    },
    {
      id: 'color-explorer',
      unlocked: hasColoringArtwork,
      progressCurrent: hasColoringArtwork ? 1 : 0,
      progressTarget: 1,
      accent: 'coral',
    },
    {
      id: 'tracer-pro',
      unlocked: hasTracingArtwork,
      progressCurrent: hasTracingArtwork ? 1 : 0,
      progressTarget: 1,
      accent: 'marigold',
    },
    {
      id: 'star-collector',
      unlocked: summary.totalStarsEarned >= 5,
      progressCurrent: Math.min(summary.totalStarsEarned, 5),
      progressTarget: 5,
      accent: 'marigold',
    },
    {
      id: 'detail-artist',
      unlocked: hasDetailLesson,
      progressCurrent: hasDetailLesson ? 1 : 0,
      progressTarget: 1,
      accent: 'indigo',
    },
    {
      id: 'daily-hero',
      unlocked: completedDailyCount >= 1,
      progressCurrent: Math.min(completedDailyCount, 1),
      progressTarget: 1,
      accent: 'coral',
    },
    {
      id: 'world-explorer',
      unlocked: summary.categoriesCompletedCount >= 3,
      progressCurrent: Math.min(summary.categoriesCompletedCount, 3),
      progressTarget: 3,
      accent: 'meadow',
    },
  ];
}
