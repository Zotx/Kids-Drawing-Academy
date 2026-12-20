import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { Button } from '../components/common/Button';
import { LessonCard } from '../components/common/LessonCard';
import { PageHeader } from '../components/common/PageHeader';
import { SafeImage } from '../components/common/SafeImage';
import { useApp } from '../context/AppContext';
import { DRAWING_CATEGORIES } from '../data/categories';
import { DRAWING_LESSONS } from '../data/lessons';
import { LEARNING_LEVELS } from '../data/levels';
import { pickLocalized } from '../locales';
import {
  countLessonsByCategory,
  filterLessons,
  getFeaturedLessons,
  getPopularLessons,
} from '../services/academyLogic';
import type { CategoryId, Difficulty, LessonTier, LevelId } from '../types';

type LibraryView = 'all' | 'featured' | 'popular';

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'advanced'];
const TIERS: LessonTier[] = ['free', 'premium'];

export function CategoriesPage() {
  const { language, t } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawView = searchParams.get('view');
  const rawLevel = searchParams.get('level');
  const rawCategory = searchParams.get('category');
  const rawDifficulty = searchParams.get('difficulty');
  const rawTier = searchParams.get('tier');
  const query = searchParams.get('q') ?? '';

  const selectedView: LibraryView =
    rawView === 'featured' || rawView === 'popular' ? rawView : 'all';

  const selectedLevel: LevelId | 'all' =
    rawLevel === 'little' || rawLevel === 'young' || rawLevel === 'creative'
      ? rawLevel
      : 'all';

  const validCategoryIds = new Set<CategoryId>(DRAWING_CATEGORIES.map((c) => c.id));
  const selectedCategory: CategoryId | 'all' =
    rawCategory && validCategoryIds.has(rawCategory as CategoryId)
      ? (rawCategory as CategoryId)
      : 'all';

  const selectedDifficulty: Difficulty | 'all' =
    rawDifficulty === 'easy' || rawDifficulty === 'medium' || rawDifficulty === 'advanced'
      ? rawDifficulty
      : 'all';

  const selectedTier: LessonTier | 'all' =
    rawTier === 'free' || rawTier === 'premium' ? rawTier : 'all';

  const updateFilter = (
    key: 'view' | 'level' | 'category' | 'difficulty' | 'tier' | 'q',
    value: string
  ) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const baseLessons =
    selectedView === 'featured'
      ? getFeaturedLessons(DRAWING_LESSONS)
      : selectedView === 'popular'
        ? getPopularLessons(DRAWING_LESSONS)
        : DRAWING_LESSONS;

  const filtered = filterLessons(baseLessons, {
    levelId: selectedLevel,
    categoryId: selectedCategory,
    difficulty: selectedDifficulty,
    tier: selectedTier,
    query,
  });

  const hasActiveFilters =
    selectedView !== 'all' ||
    selectedLevel !== 'all' ||
    selectedCategory !== 'all' ||
    selectedDifficulty !== 'all' ||
    selectedTier !== 'all' ||
    query.trim().length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <PageHeader
        kicker={t.brand.name}
        title={t.categoriesPage.title}
        subtitle={t.categoriesPage.subtitle}
      />

      {/* Browse by Category (All 7 Illustrated Categories) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {t.categoriesPage.browseByCategory}
          </h2>
          <p className="text-sm font-medium text-ink-muted tabular-nums">
            {DRAWING_CATEGORIES.length} {t.nav.categories} · {DRAWING_LESSONS.length}{' '}
            {t.home.categoriesLessonsLabel}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DRAWING_CATEGORIES.map((category, idx) => {
            const count = countLessonsByCategory(DRAWING_LESSONS, category.id);
            const lessonWord =
              count === 1 ? t.home.categoriesLessonLabel : t.home.categoriesLessonsLabel;
            const isLastFeaturedWide = idx === DRAWING_CATEGORIES.length - 1;
            return (
              <Link
                key={category.id}
                to={`/categories/${category.id}`}
                className={`group bg-surface border border-line rounded-3xl overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex ${
                  isLastFeaturedWide ? 'sm:col-span-2 lg:col-span-2 flex-col sm:flex-row' : 'flex-col'
                }`}
              >
                <div
                  className={`overflow-hidden shrink-0 ${
                    isLastFeaturedWide
                      ? 'aspect-[4/3] sm:aspect-auto sm:w-5/12 sm:min-h-[190px]'
                      : 'aspect-[4/3]'
                  }`}
                  style={{ backgroundColor: category.bgHex }}
                >
                  <SafeImage
                    src={category.image}
                    alt={`${pickLocalized(category.title, language)} ${t.aria.categoryImageSuffix}`}
                    fallbackTitle={pickLocalized(category.title, language)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-center">
                  <p className="text-xs font-semibold text-sky-deep tabular-nums mb-1">
                    {count} {lessonWord}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug group-hover:text-sky-deep transition-colors">
                    {pickLocalized(category.title, language)}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mt-1.5 flex-1">
                    {pickLocalized(category.description, language)}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-ink group-hover:text-sky-deep transition-colors">
                    <span>{t.categoriesPage.openCategory}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Interactive Search, Tabs & Multi-Filter Controls */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="inline-flex items-center gap-1 p-1 rounded-2xl bg-paper-warm border border-line self-start"
            role="tablist"
            aria-label={t.categoriesPage.allLessonsHeading}
          >
            {(
              [
                { id: 'all', label: t.categoriesPage.allLessonsHeading },
                { id: 'featured', label: t.categoriesPage.featuredTab },
                { id: 'popular', label: t.categoriesPage.popularTab },
              ] as const
            ).map((tab) => {
              const active = selectedView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => updateFilter('view', tab.id)}
                  className={`min-h-[42px] px-4 sm:px-5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-surface text-ink shadow-xs border border-line'
                      : 'text-ink-muted hover:text-ink border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-sm font-medium text-ink-muted tabular-nums">
            {filtered.length}{' '}
            {filtered.length === 1
              ? t.categoriesPage.showingResultSingular
              : t.categoriesPage.showingResults}
          </p>
        </div>

        <div className="bg-surface border border-line rounded-3xl p-5 sm:p-6 space-y-5">
          {/* Search Input */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label htmlFor="library-search" className="sr-only">
              {t.categoriesPage.searchLabel}
            </label>
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="library-search"
                type="search"
                value={query}
                onChange={(e) => updateFilter('q', e.target.value)}
                placeholder={t.categoriesPage.searchPlaceholder}
                className="w-full min-h-[48px] pl-11 pr-10 rounded-2xl bg-paper border border-line-strong text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-sky-brand"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateFilter('q', '')}
                  aria-label={t.common.resetFilters}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-ink-muted hover:text-ink hover:bg-paper-warm absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
            {hasActiveFilters && (
              <Button variant="secondary" onClick={resetFilters} className="whitespace-nowrap">
                {t.common.resetFilters}
              </Button>
            )}
          </div>

          {/* Age Level Filter */}
          <div className="pt-4 border-t border-line space-y-2.5">
            <p className="text-xs font-semibold text-ink-muted">{t.categoriesPage.levelFilter}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.categoriesPage.levelFilter}>
              <button
                type="button"
                onClick={() => updateFilter('level', 'all')}
                aria-pressed={selectedLevel === 'all'}
                className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                  selectedLevel === 'all'
                    ? 'bg-sky-brand text-white shadow-xs'
                    : 'bg-paper-warm text-ink-muted hover:text-ink'
                }`}
              >
                {t.common.allLevels}
              </button>
              {LEARNING_LEVELS.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => updateFilter('level', level.id)}
                  aria-pressed={selectedLevel === level.id}
                  className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedLevel === level.id
                      ? 'bg-sky-brand text-white shadow-xs'
                      : 'bg-paper-warm text-ink-muted hover:text-ink'
                  }`}
                >
                  {pickLocalized(level.shortTitle, language)} ({level.ageRange})
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="pt-4 border-t border-line space-y-2.5">
            <p className="text-xs font-semibold text-ink-muted">
              {t.categoriesPage.categoryFilter}
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={t.categoriesPage.categoryFilter}
            >
              <button
                type="button"
                onClick={() => updateFilter('category', 'all')}
                aria-pressed={selectedCategory === 'all'}
                className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === 'all'
                    ? 'bg-ink text-white shadow-xs'
                    : 'bg-paper-warm text-ink-muted hover:text-ink'
                }`}
              >
                {t.common.allCategories}
              </button>
              {DRAWING_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => updateFilter('category', category.id)}
                  aria-pressed={selectedCategory === category.id}
                  className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-ink text-white shadow-xs'
                      : 'bg-paper-warm text-ink-muted hover:text-ink'
                  }`}
                >
                  {pickLocalized(category.title, language)}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty & Access Filters */}
          <div className="pt-4 border-t border-line grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-ink-muted">
                {t.categoriesPage.difficultyFilter}
              </p>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.categoriesPage.difficultyFilter}
              >
                <button
                  type="button"
                  onClick={() => updateFilter('difficulty', 'all')}
                  aria-pressed={selectedDifficulty === 'all'}
                  className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedDifficulty === 'all'
                      ? 'bg-meadow text-white shadow-xs'
                      : 'bg-paper-warm text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.categoriesPage.allDifficulties}
                </button>
                {DIFFICULTIES.map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => updateFilter('difficulty', diff)}
                    aria-pressed={selectedDifficulty === diff}
                    className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                      selectedDifficulty === diff
                        ? 'bg-meadow text-white shadow-xs'
                        : 'bg-paper-warm text-ink-muted hover:text-ink'
                    }`}
                  >
                    {t.difficulty[diff]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-ink-muted">{t.categoriesPage.tierFilter}</p>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.categoriesPage.tierFilter}
              >
                <button
                  type="button"
                  onClick={() => updateFilter('tier', 'all')}
                  aria-pressed={selectedTier === 'all'}
                  className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedTier === 'all'
                      ? 'bg-indigo-brand text-white shadow-xs'
                      : 'bg-paper-warm text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.categoriesPage.allTiers}
                </button>
                {TIERS.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => updateFilter('tier', tier)}
                    aria-pressed={selectedTier === tier}
                    className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                      selectedTier === tier
                        ? 'bg-indigo-brand text-white shadow-xs'
                        : 'bg-paper-warm text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tier === 'free' ? t.common.free : t.common.premium}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filtered.length === 0 ? (
          <div className="bg-surface border border-line rounded-3xl p-12 text-center space-y-4">
            <p className="text-base text-ink-muted">{t.common.noLessonsMatch}</p>
            <Button variant="secondary" onClick={resetFilters}>
              {t.common.resetFilters}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
