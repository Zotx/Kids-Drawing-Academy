import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Card } from '../components/common/Card';
import { PageHeader } from '../components/common/PageHeader';
import { SafeImage } from '../components/common/SafeImage';
import { useApp } from '../context/AppContext';
import { DRAWING_LESSONS } from '../data/lessons';
import { LEARNING_LEVELS } from '../data/levels';
import { pickLocalized } from '../locales';
import { countLessonsByLevel } from '../services/academyLogic';

export function LearningLevelsPage() {
  const { language, t } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <PageHeader
        kicker={t.brand.name}
        title={t.levelsPage.title}
        subtitle={t.levelsPage.subtitle}
      />

      <div className="space-y-8">
        {LEARNING_LEVELS.map((level, index) => {
          const lessonCount = countLessonsByLevel(DRAWING_LESSONS, level.id);
          const isReversed = index % 2 === 1;

          return (
            <Card key={level.id} className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div
                  className={`lg:col-span-5 bg-paper-warm min-h-[240px] ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={level.image}
                    alt={`${pickLocalized(level.title, language)} ${t.aria.levelImageSuffix}`}
                    fallbackTitle={pickLocalized(level.title, language)}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="text-sm font-semibold text-sky-deep tabular-nums mb-2">
                    0{index + 1}. {t.common.agesLabel} {level.ageRange} · {lessonCount}{' '}
                    {t.levelsPage.lessonCount}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                    {pickLocalized(level.title, language)}
                  </h2>
                  <p className="text-base text-ink-muted leading-relaxed mt-3 max-w-xl">
                    {pickLocalized(level.description, language)}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-ink mb-3">
                      {t.levelsPage.skillsTitle}
                    </h3>
                    <ul className="space-y-2">
                      {level.focusSkills.map((skill, sIdx) => (
                        <li
                          key={sIdx}
                          className="flex items-start gap-2.5 text-sm text-ink-muted"
                        >
                          <Check
                            className="w-4 h-4 text-meadow shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{pickLocalized(skill, language)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      to={`/categories?level=${level.id}`}
                      className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-2xl bg-sky-brand text-white text-sm sm:text-base font-semibold hover:bg-sky-deep transition-colors"
                    >
                      <span>{t.common.viewLessons}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
