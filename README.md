# Kids Drawing Academy

**Learn to Draw. Create. Explore. Have Fun!**

A colorful, playful, bilingual (**English & Hindi**) children's drawing education web application built for young artists aged **3–12**.

---

## Project Overview

Kids Drawing Academy helps children build drawing confidence through simple, guided shapes, interactive canvases, and open-ended creative studios—all inside a calm, ad-free, private browser experience.

All child-facing drawings, lesson progress, daily challenge streaks, badges, and language preferences are stored locally in the browser using `localStorage`. There are no advertisements, public child profiles, chat rooms, or social feeds.

---

## Target Audience

Designed for children aged **3–12**, organized into three age-appropriate learning levels:

- **Little Artists (Ages 3–5):** Simple shapes, big friendly lines, and easy starter drawings.
- **Young Artists (Ages 6–8):** Multi-step animals, vehicles, fruits, and playful scenes.
- **Creative Artists (Ages 9–12):** Richer multi-step drawings with finer details and expressive features.

A separate math-gated **Parent Area** lets grown-ups manage language, default learning level, guide grid and artist tip preferences, and local device data.

---

## Key Features

- **Step-by-Step Drawing Player**
  - Dynamic, data-driven lesson player supporting any number of steps (including the 8-step **Playful Puppy** lesson).
  - Separate reference illustration panel with bilingual step titles, instructions, and optional artist tips.
  - High-DPI HTML5 Canvas supporting mouse, touch, and stylus pressure input, with scroll-locked drawing gestures.
  - Pencil, brush, and eraser tools, color palette, 4 brush sizes, grid toggle, tracing guide visibility toggle, and undo/redo (including `Ctrl/Cmd+Z` and `Ctrl/Cmd+Shift+Z` / `Ctrl+Y`).
  - Automatic local draft saving across steps and browser refreshes, plus inline restart confirmation.
  - Completion screen celebrating finished lessons with earned stars, tier badges, PNG download, and gallery saving.

- **Creative Studio (3 Independent Modes)**
  - **Free Drawing:** Blank sketchbook canvas with pencil, brush, eraser, colors, brush sizes, undo/redo, clear confirmation, editable drawing title, local draft auto-save, save to gallery, and PNG export.
  - **Tracing Studio:** Pick any lesson illustration to trace over with an adjustable reference opacity slider (10%–100%), separate drawing layer, and independent saved drafts per picture.
  - **Coloring Studio:** 4-layer coloring engine with tap-to-fill SVG regions, freehand brush/pencil/eraser underneath crisp outlines, unified fill + stroke undo/redo history, per-picture saved drafts, clear confirmation, and PNG export.

- **Lesson Library & Categories**
  - **11 data-driven lessons** across **7 illustrated categories**: Animals, Birds, Vehicles, Fruits & Vegetables, Nature & Scenery, Everyday Objects, and Characters & Fantasy.
  - Pure JSON-serializable vector lesson schema (`400×300` viewBox) designed for reuse across future platforms.
  - Search (English & Hindi), Featured/Popular/All tabs, and filters for learning level, category, difficulty, and access tier (`free` / `premium` preview note; no purchase flows).

- **My Artwork Gallery**
  - Local saving and retrieval (up to 24 recent artworks) with storage-quota error feedback.
  - Filter gallery by mode (`All`, `Free Drawing`, `Tracing Studio`, `Coloring Studio`, `Guided Lesson`).
  - Full-size accessible preview modal (`ArtworkPreviewModal`) with Escape-to-close, PNG download, and inline delete confirmation.
  - Completed lessons list showing earned stars and badge tiers.

- **Rewards & Learning Progress**
  - Total stars earned, lessons completed, in-progress count, and saved artwork totals.
  - Progress bars broken down by learning level (`Little`, `Young`, `Creative`).
  - **8 achievement badges** evaluated from local progress: *First Masterpiece*, *Gallery Keeper*, *Color Splash*, *Steady Hand*, *Star Collector*, *Detail Artist*, *Daily Creator*, and *World Explorer*.

- **Daily Drawing Challenge**
  - Deterministic date-seeded daily challenge picking a lesson and bilingual creative prompt each day.
  - Displayed on both the Homepage and My Artwork page with streak tracking and one-click completion saved locally.

- **Parent Area & Accessibility**
  - Math-challenge gate protecting studio defaults, artist name, language switch, and progress/artwork reset controls.
  - Skip-to-main-content link, Escape key support for modal preview and mobile navigation, responsive layouts for desktop, tablet, and mobile, a friendly 404 page, and a React `ErrorBoundary`.

---

## English & Hindi Language Support

- Complete bilingual UI powered by separate localization dictionaries (`src/locales/en.ts` and `src/locales/hi.ts`).
- Instant **EN / हिन्दी** switching in the header, footer, and Parent Area.
- Selected language is remembered in `localStorage` and synced to `<html lang="...">`.
- Uses **Fredoka** and **Plus Jakarta Sans** alongside **Noto Sans Devanagari** loaded via Google Fonts, with tuned Devanagari line-height rules so Hindi text renders cleanly without clipping or overflow.
- All navigation, buttons, headings, lesson steps, daily challenge prompts, badges, ARIA labels, image descriptions, and error messages support both English and Hindi.

---

## Technologies Used

Only technologies actually present in `package.json`, `index.html`, and `src/`:

- **React 19** (`react`, `react-dom`)
- **TypeScript** (`typescript`, `tsx`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **React Router 7** (`react-router-dom`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide React** (`lucide-react`) for UI icons
- **HTML5 Canvas API & Inline SVG** for drawing, tracing, coloring, and PNG export
- **Browser `localStorage`** for client-side persistence of settings, drafts, progress, daily challenge completions, and saved artworks
- **Node.js built-in test runner (`node:test` + `node:assert/strict`)** executed via `tsx` for unit tests
- **Google Fonts:** `Fredoka`, `Plus Jakarta Sans`, and `Noto Sans Devanagari`

*(Note: `package.json` also includes the template dependencies `@google/genai`, `dotenv`, and `express`, though the Kids Drawing Academy web app itself runs purely client-side without requiring a backend server or API key.)*

---

## Installation & Local Development

### Prerequisites
- **Node.js** (v18+ recommended; v20+ for running `tsx --test` cleanly)
- **npm**

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
The Vite dev server runs on port `3000` (`http://localhost:3000`).

### 3. Type-Check (Lint)
```bash
npm run lint
```

### 4. Run Unit Tests
```bash
npx tsx --test src/services/academyLogic.test.ts src/services/drawingEngine.test.ts src/services/coloringEngine.test.ts src/services/rewardsEngine.test.ts
```

### 5. Build for Production & Preview
```bash
npm run build
npm run preview
```

### Available `package.json` Scripts
| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `vite --port=3000 --host=0.0.0.0` | Starts local dev server on port 3000 |
| `build` | `vite build` | Creates production bundle in `dist/` and copies `src/assets/` |
| `preview` | `vite preview` | Previews the built production bundle locally |
| `lint` | `tsc --noEmit` | Runs TypeScript type-checking |
| `clean` | `rm -rf dist server.js` | Removes build output |

---

## Project Structure

```text
.
├── .env.example
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx                       # Routing, ErrorBoundary, and Layout wrapper
    ├── main.tsx                      # React entry point
    ├── index.css                     # Tailwind CSS v4 theme tokens & Hindi typography rules
    ├── assets/
    │   └── images/                   # Hero, studio banner, level, and 7 category illustrations
    ├── components/
    │   ├── artwork/
    │   │   └── ArtworkPreviewModal.tsx
    │   ├── common/
    │   │   ├── Button.tsx
    │   │   ├── Card.tsx
    │   │   ├── DrawingCanvas.tsx     # Reusable high-DPR vector drawing engine component
    │   │   ├── ErrorBoundary.tsx
    │   │   ├── LessonCard.tsx
    │   │   ├── LessonIllustration.tsx
    │   │   ├── PageHeader.tsx
    │   │   └── SafeImage.tsx
    │   ├── layout/
    │   │   ├── Footer.tsx
    │   │   ├── Header.tsx
    │   │   ├── LanguageSwitch.tsx
    │   │   └── Layout.tsx
    │   ├── player/
    │   │   ├── CompletionView.tsx
    │   │   └── ReferenceStepCard.tsx
    │   ├── rewards/
    │   │   ├── DailyChallengeCard.tsx
    │   │   └── ProgressOverview.tsx
    │   └── studio/
    │       └── ColoringCanvas.tsx    # 4-layer tap-to-fill + freehand coloring canvas
    ├── context/
    │   └── AppContext.tsx            # Global state & localStorage sync
    ├── data/
    │   ├── categories.ts             # 7 drawing categories
    │   ├── lessons.ts                # 11 structured bilingual vector drawing lessons
    │   ├── levels.ts                 # 3 age-based learning levels (3–5, 6–8, 9–12)
    │   └── studios.ts                # Studio mode metadata, hero image & color palette
    ├── locales/
    │   ├── en.ts                     # English translation dictionary
    │   ├── hi.ts                     # Hindi translation dictionary
    │   └── index.ts                  # Translation lookup helpers
    ├── pages/
    │   ├── CategoriesPage.tsx
    │   ├── CategoryDetailPage.tsx
    │   ├── ColoringStudioPage.tsx
    │   ├── CreativeStudioPage.tsx
    │   ├── DrawingPlayerPage.tsx
    │   ├── FreeDrawingPage.tsx
    │   ├── HomePage.tsx
    │   ├── LearningLevelsPage.tsx
    │   ├── LessonDetailsPage.tsx
    │   ├── MyArtworkPage.tsx
    │   ├── NotFoundPage.tsx
    │   ├── ParentAreaPage.tsx
    │   └── TracingStudioPage.tsx
    ├── services/
    │   ├── academyLogic.ts           # Filtering, progress helpers, parent math gate, filenames
    │   ├── academyLogic.test.ts
    │   ├── coloringEngine.ts         # Fillable region detection & unified fill/stroke history
    │   ├── coloringEngine.test.ts
    │   ├── drawingEngine.ts          # Stroke normalization, tool widths, undo/redo, rendering
    │   ├── drawingEngine.test.ts
    │   ├── rewardsEngine.ts          # Daily challenge selection, streaks, stats & 8 badges
    │   ├── rewardsEngine.test.ts
    │   └── storageService.ts         # Safe localStorage persistence for settings, drafts & gallery
    └── types/
        └── index.ts                  # Shared TypeScript interfaces and types
```

---

## Privacy & Child Safety

- All settings, drafts, lesson progress, daily challenge completions, and saved artwork remain inside local browser storage (`kda_settings_v1`, `kda_progress_v1`, `kda_artworks_v1`, `kda_daily_v1`, `kda_draft_v1_*`, `kda_studio_v1_*`).
- No ads, no trackers, no chat, no public profiles, and no external social sharing.
- Grown-up preferences and data reset controls are separated behind a simple math verification check in the **Parent Area** (`/parents`).
