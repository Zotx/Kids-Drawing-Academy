import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Paintbrush,
  Palette,
  PenTool,
  ShieldCheck,
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { LessonCard } from '../components/common/LessonCard';
import { SafeImage } from '../components/common/SafeImage';
import { DailyChallengeCard } from '../components/rewards/DailyChallengeCard';
import { useApp } from '../context/AppContext';
import { DRAWING_CATEGORIES } from '../data/categories';
import { DRAWING_LESSONS } from '../data/lessons';
import { LEARNING_LEVELS } from '../data/levels';
import { HERO_IMAGE, STUDIO_MODES } from '../data/studios';
import { pickLocalized } from '../locales';
import { countLessonsByCategory, countLessonsByLevel } from '../services/academyLogic';

const studioIcons = {
  Paintbrush,
  PenTool,
  Palette,
};

const studioAccents = {
  sky: 'bg-sky-soft text-sky-deep',
  marigold: 'bg-marigold-soft text-marigold',
  coral: 'bg-coral-soft text-coral',
};

const stepColorClasses = [
  'bg-marigold-soft text-marigold',
  'bg-sky-soft text-sky-deep',
  'bg-coral-soft text-coral',
  'bg-meadow-soft text-meadow',
];

export function HomePage() {
  const { language, t } = useApp();

  // Feature a balanced variety across levels and categories
  const featuredIds = ['friendly-cat', 'happy-bird', 'sky-rocket', 'shiny-apple', 'cozy-house', 'blooming-flower'];
  const featuredLessons = featuredIds
    .map((id) => DRAWING_LESSONS.find((l) => l.id === id))
    .filter((lesson): lesson is NonNullable<typeof lesson> => Boolean(lesson));

  return (
    <div className="space-y-20 lg:space-y-24 pb-8">
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm font-semibold text-sky-deep">
              {t.brand.name} · {t.brand.ages}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.06] tracking-tight text-ink">
              {t.home.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/play/smiling-sun"
                className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-2xl bg-sky-brand text-white text-base font-semibold hover:bg-sky-deep hover:-translate-y-0.5 transition-all duration-150 shadow-sm"
              >
                <Paintbrush className="w-5 h-5" aria-hidden="true" />
                <span>{t.home.heroPrimaryCta}</span>
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-2xl bg-surface text-ink border border-line-strong text-base font-semibold hover:bg-paper-warm hover:-translate-y-0.5 transition-all duration-150"
              >
                <span>{t.home.heroSecondaryCta}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[380px] rounded-[2rem] overflow-hidden border border-line bg-surface shadow-sm">
              <SafeImage
                src={HERO_IMAGE}
                alt={t.aria.heroImageAlt}
                fallbackTitle={t.brand.name}
                priority
                className="w-full h-full object-cover scale-[1.36]"
              />
            </div>
          </div>
        </div>

        {/* Clean full-width 4-column highlights strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-line py-5">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold text-ink">{t.home.heroHighlights.levels}</p>
            <p className="text-xs text-ink-muted mt-0.5">{t.brand.ages}</p>
          </div>
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold text-ink">{t.home.heroHighlights.bilingual}</p>
            <p className="text-xs text-ink-muted mt-0.5">{t.home.heroHighlights.bilingualSub}</p>
          </div>
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold text-ink">{t.home.heroHighlights.guided}</p>
            <p className="text-xs text-ink-muted mt-0.5">{t.home.heroHighlights.guidedSub}</p>
          </div>
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold text-ink">{t.home.heroHighlights.safe}</p>
            <p className="text-xs text-ink-muted mt-0.5">{t.common.free}</p>
          </div>
        </div>
      </section>

      {/* 2. Illustrated Drawing Category Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              {t.home.categoriesHeading}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              {t.home.categoriesSubheading}
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-deep hover:text-ink transition-colors whitespace-nowrap"
          >
            <span>{t.home.allCategoriesLink}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DRAWING_CATEGORIES.map((category, idx) => {
            const count = countLessonsByCategory(DRAWING_LESSONS, category.id);
            const lessonWord =
              count === 1 ? t.home.categoriesLessonLabel : t.home.categoriesLessonsLabel;
            const isWideFeature = idx === DRAWING_CATEGORIES.length - 1;
            return (
              <Link
                key={category.id}
                to={`/categories/${category.id}`}
                className={`group bg-surface border border-line rounded-3xl overflow-hidden flex hover:shadow-md hover:-translate-y-1 transition-all duration-200 ${
                  isWideFeature
                    ? 'sm:col-span-2 lg:col-span-3 flex-col sm:flex-row'
                    : 'flex-col'
                }`}
              >
                <div
                  className={`overflow-hidden shrink-0 ${
                    isWideFeature
                      ? 'aspect-[4/3] sm:aspect-auto sm:w-5/12 lg:w-4/12 sm:min-h-[220px]'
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
                <div
                  className={`flex-1 flex flex-col ${
                    isWideFeature ? 'p-6 sm:p-8 justify-center' : 'p-5'
                  }`}
                >
                  <p className="text-xs font-semibold text-sky-deep tabular-nums mb-1">
                    {count} {lessonWord}
                  </p>
                  <h3
                    className={`font-display font-bold text-ink group-hover:text-sky-deep transition-colors ${
                      isWideFeature ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    {pickLocalized(category.title, language)}
                  </h3>
                  <p
                    className={`text-ink-muted leading-relaxed mt-1.5 ${
                      isWideFeature ? 'text-base max-w-xl' : 'text-sm flex-1'
                    }`}
                  >
                    {pickLocalized(category.description, language)}
                  </p>
                  {isWideFeature && (
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-deep group-hover:translate-x-0.5 transition-transform">
                      <span>{t.categoriesPage.openCategory}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Three Learning Levels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {t.home.levelsHeading}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {t.home.levelsSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {LEARNING_LEVELS.map((level) => {
            const count = countLessonsByLevel(DRAWING_LESSONS, level.id);
            return (
              <Card
                key={level.id}
                className="overflow-hidden flex flex-col hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
              >
                <Link
                  to={`/categories?level=${level.id}`}
                  className="block aspect-[4/3] overflow-hidden bg-paper-warm"
                >
                  <SafeImage
                    src={level.image}
                    alt={`${pickLocalized(level.title, language)} ${t.aria.levelImageSuffix}`}
                    fallbackTitle={pickLocalized(level.title, language)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold text-sky-deep tabular-nums mb-1.5">
                    {t.common.agesLabel} {level.ageRange} · {count} {t.levelsPage.lessonCount}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {pickLocalized(level.title, language)}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mt-2 flex-1">
                    {pickLocalized(level.description, language)}
                  </p>
                  <Link
                    to={`/categories?level=${level.id}`}
                    className="mt-5 pt-4 border-t border-line inline-flex items-center justify-between text-sm font-semibold text-ink hover:text-sky-deep transition-colors"
                  >
                    <span>{t.common.viewLessons}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Daily Drawing Challenge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DailyChallengeCard />
      </section>

      {/* 4. Featured Drawing Lessons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              {t.home.featuredHeading}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              {t.home.featuredSubheading}
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-deep hover:text-ink transition-colors whitespace-nowrap"
          >
            <span>{t.home.allCategoriesLink}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      {/* 5. Creative Studio Modes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-paper-warm border border-line rounded-[2rem] p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                {t.home.studioHeading}
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                {t.home.studioSubheading}
              </p>
            </div>
            <Link
              to="/studio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-deep hover:text-ink transition-colors whitespace-nowrap"
            >
              <span>{t.common.openStudio}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STUDIO_MODES.map((mode) => {
              const Icon = studioIcons[mode.iconName];
              const copy = t.studioPage.modes[mode.id];
              return (
                <Link
                  key={mode.id}
                  to={mode.path}
                  className="bg-surface border border-line rounded-3xl p-6 flex flex-col hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${studioAccents[mode.accent]}`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-medium text-ink-muted mb-1">
                    {pickLocalized(mode.badge, language)}
                  </p>
                  <h3 className="font-display text-xl font-bold text-ink">{copy.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed mt-2 flex-1">
                    {copy.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-deep group-hover:translate-x-0.5 transition-transform">
                    <span>{copy.cta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. How Step-by-Step Drawing Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {t.home.howItWorksHeading}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {t.home.howItWorksSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.home.howItWorksSteps.map((step, idx) => (
            <Card key={step.number} className="p-6 flex flex-col space-y-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display text-lg font-bold tabular-nums ${
                  stepColorClasses[idx % stepColorClasses.length]
                }`}
              >
                {step.number}
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-bold text-ink">{step.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{step.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 7. Parent Information Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface border border-line rounded-[2rem] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex items-start gap-4 max-w-2xl">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-meadow-soft text-meadow flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                {t.home.parentBannerTitle}
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {t.home.parentBannerText}
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                {t.home.parentHighlights.map((item, idx) => (
                  <li key={idx} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                    <Check className="w-4 h-4 text-meadow shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            to="/parents"
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-2xl bg-indigo-brand text-white text-sm sm:text-base font-semibold hover:bg-sky-deep hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 shadow-xs"
          >
            <span>{t.home.parentBannerCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
