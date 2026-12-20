export type Language = 'en' | 'hi';

export type LevelId = 'little' | 'young' | 'creative';

export type CategoryId =
  | 'animals'
  | 'birds'
  | 'vehicles'
  | 'fruits'
  | 'nature'
  | 'objects'
  | 'fantasy';

export type Difficulty = 'easy' | 'medium' | 'advanced';

export type LessonTier = 'free' | 'premium';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface LearningLevel {
  id: LevelId;
  ageRange: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  focusSkills: LocalizedText[];
  image: string;
  accent: 'marigold' | 'sky' | 'meadow';
}

export interface DrawingCategory {
  id: CategoryId;
  title: LocalizedText;
  description: LocalizedText;
  accent: 'marigold' | 'sky' | 'meadow' | 'coral' | 'indigo';
  image: string;
  bgClass: string;
  bgHex: string;
  iconName: 'Cat' | 'Bird' | 'Car' | 'Apple' | 'Trees' | 'Umbrella' | 'Wand2';
}

export interface DrawingShape {
  kind: 'circle' | 'ellipse' | 'rect' | 'path' | 'line' | 'polygon';
  cx?: number;
  cy?: number;
  r?: number;
  rx?: number;
  ry?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  d?: string;
  points?: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  strokeLinecap?: 'round' | 'butt' | 'square';
  strokeLinejoin?: 'round' | 'miter' | 'bevel';
  dasharray?: string;
}

export interface LessonStep {
  stepNumber: number;
  title: LocalizedText;
  instruction: LocalizedText;
  tip: LocalizedText;
  shapes: DrawingShape[];
}

export interface DrawingLesson {
  id: string;
  schemaVersion: 1;
  categoryId: CategoryId;
  levelId: LevelId;
  ageGroup: '3–5' | '6–8' | '9–12';
  difficulty: Difficulty;
  tier: LessonTier;
  isFeatured: boolean;
  isPopular: boolean;
  estimatedMinutes: number;
  viewBox: { width: number; height: number };
  thumbnailAsset: string;
  title: LocalizedText;
  summary: LocalizedText;
  supplies: LocalizedText[];
  palette: string[];
  accentHex: string;
  accentBg: string;
  steps: LessonStep[];
}

export type StudioModeId = 'free' | 'tracing' | 'coloring';

export interface SavedArtwork {
  id: string;
  title: string;
  mode: StudioModeId | 'lesson';
  lessonId?: string;
  dataUrl: string;
  createdAt: string;
}

export type DrawingTool = 'pencil' | 'brush' | 'eraser';

export interface StrokePoint {
  x: number;
  y: number;
  pressure?: number;
}

export interface DrawingStroke {
  id: string;
  tool: DrawingTool;
  color: string;
  size: number;
  points: StrokePoint[];
}

export type BadgeTier = 'star' | 'silver' | 'gold';

export interface LessonProgress {
  lessonId: string;
  completedStep: number;
  totalSteps: number;
  completed: boolean;
  starsEarned?: number;
  badgeTier?: BadgeTier;
  updatedAt: string;
}

export interface UserSettings {
  language: Language;
  defaultLevel: LevelId;
  showGuideGrid: boolean;
  showStepHints: boolean;
  soundEffects: boolean;
  childName: string;
}

export interface ParentGateChallenge {
  a: number;
  b: number;
  answer: number;
}
