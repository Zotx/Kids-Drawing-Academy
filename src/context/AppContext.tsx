import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getTranslations, type TranslationDictionary } from '../locales';
import { upsertLessonProgress } from '../services/academyLogic';
import { getTodayDateKey } from '../services/rewardsEngine';
import {
  clearAllLessonDrafts,
  clearArtworks,
  clearDailyCompletions,
  clearProgress,
  DEFAULT_SETTINGS,
  loadArtworks,
  loadDailyCompletions,
  loadProgress,
  loadSettings,
  saveArtworks,
  saveDailyCompletions,
  saveProgress,
  saveSettings,
} from '../services/storageService';
import type { DrawingLesson, Language, LessonProgress, SavedArtwork, UserSettings } from '../types';

interface AppContextValue {
  settings: UserSettings;
  language: Language;
  t: TranslationDictionary;
  progress: Record<string, LessonProgress>;
  artworks: SavedArtwork[];
  dailyCompletions: string[];
  setLanguage: (lang: Language) => void;
  updateSettings: (patch: Partial<UserSettings>) => void;
  recordLessonStep: (lesson: DrawingLesson, stepIndex: number, completed?: boolean) => void;
  markDailyChallengeComplete: (dateKey?: string) => void;
  addArtwork: (artwork: Omit<SavedArtwork, 'id' | 'createdAt'>) => SavedArtwork | null;
  removeArtwork: (id: string) => void;
  resetAllProgress: () => void;
  resetAllArtworks: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(() =>
    typeof window !== 'undefined' ? loadSettings() : DEFAULT_SETTINGS
  );
  const [progress, setProgress] = useState<Record<string, LessonProgress>>(() =>
    typeof window !== 'undefined' ? loadProgress() : {}
  );
  const [artworks, setArtworks] = useState<SavedArtwork[]>(() =>
    typeof window !== 'undefined' ? loadArtworks() : []
  );
  const [dailyCompletions, setDailyCompletions] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadDailyCompletions() : []
  );

  useEffect(() => {
    saveSettings(settings);
    document.documentElement.lang = settings.language;
  }, [settings]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveArtworks(artworks);
  }, [artworks]);

  useEffect(() => {
    saveDailyCompletions(dailyCompletions);
  }, [dailyCompletions]);

  const value = useMemo<AppContextValue>(() => {
    const t = getTranslations(settings.language);
    return {
      settings,
      language: settings.language,
      t,
      progress,
      artworks,
      dailyCompletions,
      setLanguage: (language) => setSettings((prev) => ({ ...prev, language })),
      updateSettings: (patch) => setSettings((prev) => ({ ...prev, ...patch })),
      recordLessonStep: (lesson, stepIndex, completed = false) =>
        setProgress((prev) => upsertLessonProgress(prev, lesson, stepIndex, completed)),
      markDailyChallengeComplete: (dateKey = getTodayDateKey()) =>
        setDailyCompletions((prev) => (prev.includes(dateKey) ? prev : [dateKey, ...prev])),
      addArtwork: (entry) => {
        const created: SavedArtwork = {
          ...entry,
          id: `art-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          createdAt: new Date().toISOString(),
        };
        const nextList = [created, ...artworks].slice(0, 24);
        const persisted = saveArtworks(nextList);
        if (!persisted) return null;
        setArtworks(nextList);
        return created;
      },
      removeArtwork: (id) => setArtworks((prev) => prev.filter((item) => item.id !== id)),
      resetAllProgress: () => {
        setProgress({});
        setDailyCompletions([]);
        clearProgress();
        clearDailyCompletions();
        clearAllLessonDrafts();
      },
      resetAllArtworks: () => {
        setArtworks([]);
        clearArtworks();
      },
    };
  }, [settings, progress, artworks, dailyCompletions]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
