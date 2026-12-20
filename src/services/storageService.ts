import type { DrawingStroke, LessonProgress, SavedArtwork, UserSettings } from '../types';

const KEYS = {
  settings: 'kda_settings_v1',
  progress: 'kda_progress_v1',
  artworks: 'kda_artworks_v1',
  daily: 'kda_daily_v1',
} as const;

export const DEFAULT_SETTINGS: UserSettings = {
  language: 'en',
  defaultLevel: 'young',
  showGuideGrid: true,
  showStepHints: true,
  soundEffects: false,
  childName: '',
};

function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    // Ignore storage quota or private-mode restrictions safely
    return false;
  }
}

function safeRemoveItem(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore safely
  }
}

export function loadSettings(): UserSettings {
  const raw = safeGetItem(KEYS.settings);
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const parsed = JSON.parse(raw) as Partial<UserSettings>;
    return {
      language: parsed.language === 'hi' ? 'hi' : 'en',
      defaultLevel:
        parsed.defaultLevel === 'little' || parsed.defaultLevel === 'creative'
          ? parsed.defaultLevel
          : 'young',
      showGuideGrid: typeof parsed.showGuideGrid === 'boolean' ? parsed.showGuideGrid : true,
      showStepHints: typeof parsed.showStepHints === 'boolean' ? parsed.showStepHints : true,
      soundEffects: typeof parsed.soundEffects === 'boolean' ? parsed.soundEffects : false,
      childName: typeof parsed.childName === 'string' ? parsed.childName.slice(0, 40) : '',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  safeSetItem(KEYS.settings, JSON.stringify(settings));
}

export function loadProgress(): Record<string, LessonProgress> {
  const raw = safeGetItem(KEYS.progress);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, LessonProgress>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress: Record<string, LessonProgress>): void {
  safeSetItem(KEYS.progress, JSON.stringify(progress));
}

export function clearProgress(): void {
  safeRemoveItem(KEYS.progress);
}

export function loadArtworks(): SavedArtwork[] {
  const raw = safeGetItem(KEYS.artworks);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as SavedArtwork[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveArtworks(artworks: SavedArtwork[]): boolean {
  // Keep up to 24 recent artworks to remain comfortably under browser storage quotas
  return safeSetItem(KEYS.artworks, JSON.stringify(artworks.slice(0, 24)));
}

export function clearArtworks(): void {
  safeRemoveItem(KEYS.artworks);
}

export function loadDailyCompletions(): string[] {
  const raw = safeGetItem(KEYS.daily);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item))
      : [];
  } catch {
    return [];
  }
}

export function saveDailyCompletions(dates: string[]): void {
  // Keep up to 120 recent completed days
  const uniqueSorted = Array.from(new Set(dates)).sort().reverse().slice(0, 120);
  safeSetItem(KEYS.daily, JSON.stringify(uniqueSorted));
}

export function clearDailyCompletions(): void {
  safeRemoveItem(KEYS.daily);
}

export interface LessonDraft {
  lessonId: string;
  stepIndex: number;
  strokes: DrawingStroke[];
  updatedAt: string;
}

const DRAFT_PREFIX = 'kda_draft_v1_';

export function loadLessonDraft(lessonId: string): LessonDraft | null {
  const raw = safeGetItem(`${DRAFT_PREFIX}${lessonId}`);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<LessonDraft>;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.strokes)) {
      return null;
    }
    return {
      lessonId,
      stepIndex: typeof parsed.stepIndex === 'number' && parsed.stepIndex >= 0 ? parsed.stepIndex : 0,
      strokes: parsed.strokes,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveLessonDraft(lessonId: string, stepIndex: number, strokes: DrawingStroke[]): void {
  const draft: LessonDraft = {
    lessonId,
    stepIndex,
    // Keep drafts safely bounded under browser storage quotas
    strokes: strokes.slice(-150),
    updatedAt: new Date().toISOString(),
  };
  safeSetItem(`${DRAFT_PREFIX}${lessonId}`, JSON.stringify(draft));
}

export function clearLessonDraft(lessonId: string): void {
  safeRemoveItem(`${DRAFT_PREFIX}${lessonId}`);
}

export function clearAllLessonDrafts(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(DRAFT_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Ignore safely
  }
}

const STUDIO_DRAFT_PREFIX = 'kda_studio_v1_';

export function loadStudioDraft(slotId: string): DrawingStroke[] {
  const raw = safeGetItem(`${STUDIO_DRAFT_PREFIX}${slotId}`);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as DrawingStroke[]) : [];
  } catch {
    return [];
  }
}

export function saveStudioDraft(slotId: string, strokes: DrawingStroke[]): void {
  safeSetItem(`${STUDIO_DRAFT_PREFIX}${slotId}`, JSON.stringify(strokes.slice(-150)));
}

export function clearStudioDraft(slotId: string): void {
  safeRemoveItem(`${STUDIO_DRAFT_PREFIX}${slotId}`);
}

export interface StoredColoringDraft {
  fills: Record<string, string>;
  strokes: DrawingStroke[];
}

export function loadColoringDraft(lessonId: string): StoredColoringDraft {
  const raw = safeGetItem(`${STUDIO_DRAFT_PREFIX}coloring_${lessonId}`);
  if (!raw) return { fills: {}, strokes: [] };
  try {
    const parsed = JSON.parse(raw) as Partial<StoredColoringDraft>;
    return {
      fills: parsed && typeof parsed.fills === 'object' && parsed.fills ? parsed.fills : {},
      strokes: parsed && Array.isArray(parsed.strokes) ? parsed.strokes : [],
    };
  } catch {
    return { fills: {}, strokes: [] };
  }
}

export function saveColoringDraft(lessonId: string, draft: StoredColoringDraft): void {
  safeSetItem(
    `${STUDIO_DRAFT_PREFIX}coloring_${lessonId}`,
    JSON.stringify({
      fills: draft.fills,
      strokes: draft.strokes.slice(-150),
    })
  );
}

export function clearColoringDraft(lessonId: string): void {
  safeRemoveItem(`${STUDIO_DRAFT_PREFIX}coloring_${lessonId}`);
}
