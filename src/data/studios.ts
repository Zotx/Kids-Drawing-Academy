import type { LocalizedText, StudioModeId } from '../types';

export interface StudioModeConfig {
  id: StudioModeId;
  path: string;
  accent: 'sky' | 'marigold' | 'coral';
  iconName: 'Paintbrush' | 'PenTool' | 'Palette';
  badge: LocalizedText;
}

export const STUDIO_BANNER_IMAGE = '/src/assets/images/studio_creative_banner_1797709403049.jpg';
export const HERO_IMAGE = '/src/assets/images/hero_kids_art_studio_1797709401729.jpg';

export const STUDIO_MODES: StudioModeConfig[] = [
  {
    id: 'free',
    path: '/studio/free',
    accent: 'sky',
    iconName: 'Paintbrush',
    badge: { en: 'Open Canvas', hi: 'खुला कैनवास' },
  },
  {
    id: 'tracing',
    path: '/studio/tracing',
    accent: 'marigold',
    iconName: 'PenTool',
    badge: { en: 'Guided Lines', hi: 'गाइडेड रेखाएँ' },
  },
  {
    id: 'coloring',
    path: '/studio/coloring',
    accent: 'coral',
    iconName: 'Palette',
    badge: { en: 'Color Pages', hi: 'रंगीन पन्ने' },
  },
];

export const DRAWING_PALETTE = [
  '#1E293B', // Charcoal ink
  '#E11D48', // Berry coral
  '#F97316', // Bright orange
  '#F59E0B', // Sunshine marigold
  '#10B981', // Meadow green
  '#0284C7', // Sky cerulean
  '#4F46E5', // Royal indigo
  '#EC4899', // Playful pink
  '#92400E', // Warm brown
  '#94A3B8', // Cloud gray
];
