import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Palette, PenTool } from 'lucide-react';
import { Card } from '../components/common/Card';
import { LessonCard } from '../components/common/LessonCard';
import { LessonIllustration } from '../components/common/LessonIllustration';
import { useApp } from '../context/AppContext';
import { DRAWING_CATEGORIES } from '../data/categories';
import { DRAWING_LESSONS } from '../data/lessons';
import { pickLocalized } from '../locales';

export function LessonDetailsPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { language, t, progress } = useApp();

  const lesson = DRAWING_LESSONS.find((item) => item.id === lessonId);

  if (!lesson) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <h1 className="font-display text-3xl font-bold text-ink">
          {t.lessonDetails.notFoundTitle}
        </h1>
        <p className="text-ink-muted">{t.lessonDetails.notFoundText}</p>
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

  const category = DRAWING_CATEGORIES.find((c) => c.id === lesson.categoryId);
  const lessonProgress = progress[lesson.id];

  const sameCategoryLessons = DRAWING_LESSONS.filter(
    (item) => item.categoryId === lesson.categoryId && item.id !== lesson.id
  );
  const sameLevelLessons = DRAWING_LESSONS.filter(
    (item) =>
      item.levelId === lesson.levelId &&
      item.id !== lesson.id &&
      !sameCategoryLessons.some((c) => c.id === item.id)
  );
  const relatedLessons = [...sameCategoryLessons, ...sameLevelLessons].slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <Link
        to={category ? `/categories/${category.id}` : '/categories'}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>
          {t.common.back} · {category ? pickLocalized(category.title, language) : t.categoriesPage.title}
        </span>
      </Link>

      {/* Main Split Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-6">
          <div
            className="rounded-[2rem] border border-line p-6 sm:p-8"
            style={{ backgroundColor: lesson.accentHex }}
          >
            <div className="aspect-[4/3] bg-white rounded-3xl border border-white p-4 shadow-sm">
              <LessonIllustration
                lesson={lesson}
                variant="full"
                label={pickLocalized(lesson.title, language)}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-ink-muted">
            {category && (
              <Link
                to={`/categories/${category.id}`}
                className="font-semibold text-sky-deep hover:text-ink transition-colors whitespace-nowrap"
              >
                {pickLocalized(category.title, language)}
              </Link>
            )}
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span aria-hidden="true">·</span>
              <span>
                {t.common.agesLabel} {lesson.ageGroup}
              </span>
            </span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span aria-hidden="true">·</span>
              <span>{t.difficulty[lesson.difficulty]}</span>
            </span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap tabular-nums">
              <span aria-hidden="true">·</span>
              <span>
                {lesson.steps.length} {t.common.steps}
              </span>
            </span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap tabular-nums">
              <span aria-hidden="true">·</span>
              <span>
                {lesson.estimatedMinutes} {t.common.minutes}
              </span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 whitespace-nowrap font-semibold ${
                lesson.tier === 'premium' ? 'text-indigo-brand' : 'text-meadow'
              }`}
            >
              <span className="text-ink-muted font-medium" aria-hidden="true">
                ·
              </span>
              {lesson.tier === 'premium' && <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
              <span>{lesson.tier === 'premium' ? t.common.premium : t.common.free}</span>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-tight">
            {pickLocalized(lesson.title, language)}
          </h1>

          {lessonProgress?.completed && (
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-meadow">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.completed}</span>
            </p>
          )}

          <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
            {pickLocalized(lesson.summary, language)}
          </p>

          {lesson.tier === 'premium' && (
            <p className="text-sm text-indigo-brand bg-paper-warm border border-line rounded-2xl px-4 py-3">
              {t.lessonDetails.premiumPreviewNote}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={`/play/${lesson.id}`}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-2xl bg-sky-brand text-white text-base font-semibold hover:bg-sky-deep transition-colors shadow-sm"
            >
              <span>{t.lessonDetails.beginButton}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link
              to={`/studio/tracing?lesson=${lesson.id}`}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-2xl bg-surface border border-line-strong text-ink text-sm font-semibold hover:bg-paper-warm transition-colors"
            >
              <PenTool className="w-4 h-4" aria-hidden="true" />
              <span>{t.lessonDetails.traceButton}</span>
            </Link>
            <Link
              to={`/studio/coloring?lesson=${lesson.id}`}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-2xl bg-surface border border-line-strong text-ink text-sm font-semibold hover:bg-paper-warm transition-colors"
            >
              <Palette className="w-4 h-4" aria-hidden="true" />
              <span>{t.lessonDetails.colorButton}</span>
            </Link>
          </div>

          {/* Supplies & Suggested Colors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-line">
            <div className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-ink">
                {t.lessonDetails.suppliesHeading}
              </h2>
              <ul className="space-y-1.5 text-sm text-ink-muted">
                {lesson.supplies.map((item, idx) => (
                  <li key={idx}>• {pickLocalized(item, language)}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-ink">
                {t.lessonDetails.paletteHeading}
              </h2>
              <div className="flex flex-wrap items-center gap-2.5">
                {lesson.palette.map((hex) => (
                  <span
                    key={hex}
                    className="w-9 h-9 rounded-full border border-black/15"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step-by-Step Preview */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          {t.lessonDetails.stepsPreviewHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {lesson.steps.map((step) => (
            <Card key={step.stepNumber} className="p-4 space-y-3">
              <div className="aspect-[4/3] bg-paper rounded-2xl border border-line p-2">
                <LessonIllustration
                  lesson={lesson}
                  maxStep={step.stepNumber}
                  highlightStep={step.stepNumber}
                  variant="step"
                  label={`${pickLocalized(lesson.title, language)} — ${t.player.stepOf} ${step.stepNumber}`}
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-sky-deep tabular-nums">
                  {t.player.stepOf} {step.stepNumber} {t.player.of} {lesson.steps.length}
                </p>
                <h3 className="font-display text-lg font-bold text-ink">
                  {pickLocalized(step.title, language)}
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {pickLocalized(step.instruction, language)}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Related Lessons */}
      {relatedLessons.length > 0 && (
        <section className="pt-8 border-t border-line space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {t.lessonDetails.relatedHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {relatedLessons.map((item) => (
              <LessonCard key={item.id} lesson={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
