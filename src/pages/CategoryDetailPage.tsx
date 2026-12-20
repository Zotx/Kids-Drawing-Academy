import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { Button } from '../components/common/Button';
import { LessonCard } from '../components/common/LessonCard';
import { SafeImage } from '../components/common/SafeImage';
import { useApp } from '../context/AppContext';
import { DRAWING_CATEGORIES } from '../data/categories';
import { DRAWING_LESSONS } from '../data/lessons';
import { LEARNING_LEVELS } from '../data/levels';
import { pickLocalized } from '../locales';
import { countLessonsByCategory, filterLessons } from '../services/academyLogic';
import type { Difficulty, LessonTier, LevelId } from '../types';

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'advanced'];
const TIERS: LessonTier[] = ['free', 'premium'];

export function CategoryDetailPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { language, t } = useApp();

  const category = DRAWING_CATEGORIES.find((item) => item.id === categoryId);

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <h1 className="font-display text-3xl font-bold text-ink">
          {t.categoriesPage.categoryNotFoundTitle}
        </h1>
        <p className="text-ink-muted">{t.categoriesPage.categoryNotFoundText}</p>
        <Link
          to="/categories"
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-2xl bg-sky-brand text-white font-semibold hover:bg-sky-deep transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.categoriesPage.title}</span>
        </Link>
      </div>
    );
  }

  const rawLevel = searchParams.get('level');
  const rawDifficulty = searchParams.get('difficulty');
  const rawTier = searchParams.get('tier');
  const query = searchParams.get('q') ?? '';

  const selectedLevel: LevelId | 'all' =
    rawLevel === 'little' || rawLevel === 'young' || rawLevel === 'creative'
      ? rawLevel
      : 'all';

  const selectedDifficulty: Difficulty | 'all' =
    rawDifficulty === 'easy' || rawDifficulty === 'medium' || rawDifficulty === 'advanced'
      ? rawDifficulty
      : 'all';

  const selectedTier: LessonTier | 'all' =
    rawTier === 'free' || rawTier === 'premium' ? rawTier : 'all';

  const updateParam = (key: 'level' | 'difficulty' | 'tier' | 'q', value: string) => {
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

  const totalInCategory = countLessonsByCategory(DRAWING_LESSONS, category.id);
  const filtered = filterLessons(DRAWING_LESSONS, {
    categoryId: category.id,
    levelId: selectedLevel,
    difficulty: selectedDifficulty,
    tier: selectedTier,
    query,
  });

  const hasActiveFilters =
    selectedLevel !== 'all' ||
    selectedDifficulty !== 'all' ||
    selectedTier !== 'all' ||
    query.trim().length > 0;

  const otherCategories = DRAWING_CATEGORIES.filter((item) => item.id !== category.id);
  const lessonWord =
    totalInCategory === 1 ? t.home.categoriesLessonLabel : t.home.categoriesLessonsLabel;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <Link
        to="/categories"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>
          {t.common.back} · {t.categoriesPage.title}
        </span>
      </Link>

      {/* Category Hero Banner */}
      <section className="bg-surface border border-line rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div
          className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[280px] overflow-hidden"
          style={{ backgroundColor: category.bgHex }}
        >
          <SafeImage
            src={category.image}
            alt={`${pickLocalized(category.title, language)} ${t.aria.categoryImageSuffix}`}
            fallbackTitle={pickLocalized(category.title, language)}
            priority
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-4">
          <p className="text-sm font-semibold text-sky-deep tabular-nums">
            {totalInCategory} {lessonWord}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-tight">
            {pickLocalized(category.title, language)}
          </h1>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
            {pickLocalized(category.description, language)}
          </p>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="bg-surface border border-line rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label htmlFor="category-lesson-search" className="sr-only">
            {t.categoriesPage.searchLabel}
          </label>
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="category-lesson-search"
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder={t.categoriesPage.searchPlaceholder}
              className="w-full min-h-[46px] pl-11 pr-10 rounded-2xl bg-paper border border-line-strong text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-sky-brand"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParam('q', '')}
                aria-label={t.common.resetFilters}
                className="w-8 h-8 rounded-full flex items-center justify-center text-ink-muted hover:text-ink hover:bg-paper-warm absolute right-2 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="text-sm font-medium text-ink-muted tabular-nums whitespace-nowrap">
            {filtered.length}{' '}
            {filtered.length === 1
              ? t.categoriesPage.showingResultSingular
              : t.categoriesPage.showingResults}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-4 border-t border-line">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-ink-muted">{t.categoriesPage.levelFilter}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.categoriesPage.levelFilter}>
              <button
                type="button"
                onClick={() => updateParam('level', 'all')}
                aria-pressed={selectedLevel === 'all'}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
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
                  onClick={() => updateParam('level', level.id)}
                  aria-pressed={selectedLevel === level.id}
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedLevel === level.id
                      ? 'bg-sky-brand text-white shadow-xs'
                      : 'bg-paper-warm text-ink-muted hover:text-ink'
                  }`}
                >
                  {level.ageRange}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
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
                onClick={() => updateParam('difficulty', 'all')}
                aria-pressed={selectedDifficulty === 'all'}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  selectedDifficulty === 'all'
                    ? 'bg-ink text-white shadow-xs'
                    : 'bg-paper-warm text-ink-muted hover:text-ink'
                }`}
              >
                {t.categoriesPage.allDifficulties}
              </button>
              {DIFFICULTIES.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => updateParam('difficulty', diff)}
                  aria-pressed={selectedDifficulty === diff}
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedDifficulty === diff
                      ? 'bg-ink text-white shadow-xs'
                      : 'bg-paper-warm text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.difficulty[diff]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-ink-muted">{t.categoriesPage.tierFilter}</p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={t.categoriesPage.tierFilter}
            >
              <button
                type="button"
                onClick={() => updateParam('tier', 'all')}
                aria-pressed={selectedTier === 'all'}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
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
                  onClick={() => updateParam('tier', tier)}
                  aria-pressed={selectedTier === tier}
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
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
      </section>

      {/* Lesson Results */}
      <section>
        {filtered.length === 0 ? (
          <div className="bg-surface border border-line rounded-3xl p-12 text-center space-y-4">
            <p className="text-base text-ink-muted">{t.common.noLessonsMatch}</p>
            {hasActiveFilters && (
              <Button variant="secondary" onClick={resetFilters}>
                {t.common.resetFilters}
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        )}
      </section>

      {/* Explore Other Categories */}
      <section className="pt-8 border-t border-line space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {t.categoriesPage.otherCategories}
          </h2>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-deep hover:text-ink transition-colors whitespace-nowrap"
          >
            <span>{t.common.allCategories}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {otherCategories.map((item) => {
            const count = countLessonsByCategory(DRAWING_LESSONS, item.id);
            const word =
              count === 1 ? t.home.categoriesLessonLabel : t.home.categoriesLessonsLabel;
            return (
              <Link
                key={item.id}
                to={`/categories/${item.id}`}
                className="group bg-surface border border-line rounded-2xl overflow-hidden flex flex-col hover:shadow-md hover:-translate-y-0.5 transition-all duration-150"
              >
                <div
                  className="aspect-[4/3] overflow-hidden"
                  style={{ backgroundColor: item.bgHex }}
                >
                  <SafeImage
                    src={item.image}
                    alt={`${pickLocalized(item.title, language)} ${t.aria.categoryImageSuffix}`}
                    fallbackTitle={pickLocalized(item.title, language)}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="font-display text-sm font-bold text-ink leading-snug group-hover:text-sky-deep transition-colors">
                    {pickLocalized(item.title, language)}
                  </p>
                  <p className="text-xs text-ink-muted tabular-nums mt-0.5">
                    {count} {word}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
