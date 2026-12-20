import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DRAWING_CATEGORIES } from '../../data/categories';
import { pickLocalized } from '../../locales';
import type { DrawingLesson } from '../../types';
import { Card } from './Card';
import { LessonIllustration } from './LessonIllustration';

interface LessonCardProps {
  lesson: DrawingLesson;
}

export function LessonCard({ lesson }: LessonCardProps) {
  const { language, t, progress } = useApp();
  const category = DRAWING_CATEGORIES.find((item) => item.id === lesson.categoryId);
  const lessonProgress = progress[lesson.id];
  const tierLabel = lesson.tier === 'premium' ? t.common.premium : t.common.free;

  return (
    <Card
      className="overflow-hidden flex flex-col hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
    >
      <Link
        to={`/lessons/${lesson.id}`}
        className="block aspect-[4/3] p-5 relative overflow-hidden"
        style={{ backgroundColor: lesson.accentHex }}
      >
        <div className="w-full h-full rounded-2xl bg-white/95 border border-white p-3 transition-transform duration-200 group-hover:scale-[1.03]">
          <LessonIllustration
            lesson={lesson}
            variant="full"
            label={pickLocalized(lesson.title, language)}
          />
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        {/* Quiet unboxed metadata line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-ink-muted mb-2">
          {category && <span>{pickLocalized(category.title, language)}</span>}
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {t.common.agesLabel} {lesson.ageGroup}
          </span>
          <span aria-hidden="true">·</span>
          <span>{t.difficulty[lesson.difficulty]}</span>
        </div>

        <h3 className="font-display text-xl font-bold text-ink leading-snug">
          <Link to={`/lessons/${lesson.id}`} className="hover:text-sky-deep transition-colors">
            {pickLocalized(lesson.title, language)}
          </Link>
        </h3>

        <p className="text-sm text-ink-muted leading-relaxed mt-2 flex-1">
          {pickLocalized(lesson.summary, language)}
        </p>

        <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-2">
          <div className="text-xs font-semibold flex flex-wrap items-center gap-1.5">
            {lessonProgress?.completed ? (
              <span className="inline-flex items-center gap-1 text-meadow">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.completed}</span>
              </span>
            ) : (
              <span className="text-ink-muted tabular-nums inline-flex items-center gap-1">
                <span>
                  {lesson.steps.length} {t.common.steps}
                </span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    lesson.tier === 'premium'
                      ? 'text-indigo-brand inline-flex items-center gap-1'
                      : 'text-meadow'
                  }
                >
                  {lesson.tier === 'premium' && (
                    <Lock className="w-3 h-3" aria-hidden="true" />
                  )}
                  {tierLabel}
                </span>
              </span>
            )}
          </div>

          <Link
            to={`/play/${lesson.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-sky-deep hover:text-ink transition-colors whitespace-nowrap"
          >
            <span>{t.common.startDrawing}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
