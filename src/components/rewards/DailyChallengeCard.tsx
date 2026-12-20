import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, CheckCircle2, Flame, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DRAWING_LESSONS } from '../../data/lessons';
import { pickLocalized } from '../../locales';
import { computeDailyStreak, getDailyChallenge } from '../../services/rewardsEngine';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { LessonIllustration } from '../common/LessonIllustration';

export function DailyChallengeCard() {
  const { language, t, dailyCompletions, markDailyChallengeComplete } = useApp();
  const challenge = getDailyChallenge(DRAWING_LESSONS, dailyCompletions);
  if (!challenge) return null;

  const streak = computeDailyStreak(dailyCompletions);
  const streakUnit = streak === 1 ? t.dailyChallenge.daySingular : t.dailyChallenge.dayPlural;

  return (
    <Card
      data-testid="daily-challenge-card"
      className="overflow-hidden border-marigold-bright/35 bg-gradient-to-br from-surface via-surface to-marigold-soft/45"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-7 items-center">
        {/* Daily Challenge Illustration */}
        <Link
          to={`/play/${challenge.lesson.id}`}
          className="md:col-span-4 aspect-[4/3] rounded-2xl p-3 flex items-center justify-center group transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: challenge.lesson.accentHex }}
        >
          <div className="w-full h-full bg-white rounded-xl p-2 shadow-2xs">
            <LessonIllustration
              lesson={challenge.lesson}
              label={pickLocalized(challenge.lesson.title, language)}
              variant="full"
              className="transition-transform duration-200 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Challenge Content */}
        <div className="md:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-marigold">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.dailyChallenge.kicker}</span>
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted tabular-nums">
              <Flame className="w-4 h-4 text-coral shrink-0" aria-hidden="true" />
              <span>
                {t.dailyChallenge.streakLabel}: {streak} {streakUnit}
              </span>
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {t.dailyChallenge.title}: {pickLocalized(challenge.lesson.title, language)}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {challenge.isCompleted
                ? t.dailyChallenge.completedNote
                : pickLocalized(challenge.prompt, language)}
            </p>
          </div>

          <p className="text-xs font-medium text-ink-muted tabular-nums">
            {challenge.lesson.steps.length} {t.common.steps} · {challenge.lesson.estimatedMinutes}{' '}
            {t.common.minutes} · {t.common.agesLabel} {challenge.lesson.ageGroup}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to={`/play/${challenge.lesson.id}`}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-2xl bg-sky-brand text-white text-sm font-semibold hover:bg-sky-deep transition-colors"
            >
              <span>{t.dailyChallenge.startCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            {challenge.isCompleted ? (
              <span
                data-testid="daily-challenge-done"
                className="inline-flex items-center gap-1.5 min-h-[48px] px-4 rounded-2xl bg-meadow-soft text-meadow text-sm font-semibold"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.dailyChallenge.doneBadge}</span>
              </span>
            ) : (
              <Button
                variant="secondary"
                size="md"
                onClick={() => markDailyChallengeComplete(challenge.dateKey)}
              >
                <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.dailyChallenge.markDoneCta}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
