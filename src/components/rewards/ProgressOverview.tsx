import {
  Award,
  BookOpenCheck,
  Compass,
  Flame,
  Image as ImageIcon,
  Lock,
  Palette,
  PenTool,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DRAWING_CATEGORIES } from '../../data/categories';
import { DRAWING_LESSONS } from '../../data/lessons';
import { LEARNING_LEVELS } from '../../data/levels';
import { pickLocalized } from '../../locales';
import {
  computeLearningSummary,
  evaluateBadges,
  type BadgeId,
} from '../../services/rewardsEngine';
import { Card } from '../common/Card';

const badgeIcons: Record<BadgeId, typeof Star> = {
  'first-lesson': BookOpenCheck,
  'first-save': ImageIcon,
  'color-explorer': Palette,
  'tracer-pro': PenTool,
  'star-collector': Star,
  'detail-artist': Sparkles,
  'daily-hero': Flame,
  'world-explorer': Compass,
};

const accentBg = {
  marigold: 'bg-marigold-soft text-marigold',
  sky: 'bg-sky-soft text-sky-deep',
  meadow: 'bg-meadow-soft text-meadow',
  coral: 'bg-coral-soft text-coral',
  indigo: 'bg-indigo-soft text-indigo-brand',
};

const levelBarColors = {
  marigold: 'bg-marigold-bright',
  sky: 'bg-sky-brand',
  meadow: 'bg-meadow',
};

export function ProgressOverview() {
  const { language, t, progress, artworks, dailyCompletions } = useApp();

  const summary = computeLearningSummary(
    DRAWING_LESSONS,
    DRAWING_CATEGORIES,
    LEARNING_LEVELS,
    progress,
    artworks,
    dailyCompletions
  );
  const badges = evaluateBadges(DRAWING_LESSONS, summary, progress, artworks, dailyCompletions);
  const unlockedCount = badges.filter((badge) => badge.unlocked).length;

  return (
    <div className="space-y-10">
      {/* Summary Header & 4 Key Stats */}
      <section className="space-y-5">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {t.rewards.progressHeading}
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {t.rewards.progressSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-meadow-soft text-meadow flex items-center justify-center">
              <BookOpenCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
              {summary.completedLessons}
              <span className="text-base font-semibold text-ink-muted">
                {' '}
                / {summary.totalLessons}
              </span>
            </p>
            <p className="text-xs font-semibold text-ink-muted">{t.rewards.lessonsCompleted}</p>
          </Card>

          <Card className="p-5 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-marigold-soft text-marigold flex items-center justify-center">
              <Star className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
            </div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
              {summary.totalStarsEarned}
              <span className="text-base font-semibold text-ink-muted">
                {' '}
                / {summary.maxPossibleStars}
              </span>
            </p>
            <p className="text-xs font-semibold text-ink-muted">{t.rewards.totalStars}</p>
          </Card>

          <Card className="p-5 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-soft text-indigo-brand flex items-center justify-center">
              <Trophy className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
              {unlockedCount}
              <span className="text-base font-semibold text-ink-muted"> / {badges.length}</span>
            </p>
            <p className="text-xs font-semibold text-ink-muted">{t.rewards.badgesHeading}</p>
          </Card>

          <Card className="p-5 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-soft text-sky-deep flex items-center justify-center">
              <ImageIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
              {summary.savedArtworksCount}
            </p>
            <p className="text-xs font-semibold text-ink-muted">
              {t.rewards.savedArtworks}
              {summary.inProgressLessons > 0
                ? ` · ${summary.inProgressLessons} ${t.rewards.inProgress}`
                : ''}
            </p>
          </Card>
        </div>

        {/* Progress by Learning Level */}
        <Card className="p-5 sm:p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-ink">{t.rewards.byLevelHeading}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LEARNING_LEVELS.map((level) => {
              const stat = summary.levelStats[level.id];
              return (
                <div key={level.id} className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-ink truncate">
                      {pickLocalized(level.shortTitle, language)} ({level.ageRange})
                    </span>
                    <span className="text-xs font-semibold text-ink-muted tabular-nums shrink-0">
                      {stat.completed} / {stat.total}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={stat.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={pickLocalized(level.title, language)}
                    className="h-3 rounded-full bg-paper-warm border border-line overflow-hidden"
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${levelBarColors[level.accent]}`}
                      style={{ width: `${stat.percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Achievement Badges Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {t.rewards.badgesHeading}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">{t.rewards.badgesSubtitle}</p>
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-brand tabular-nums shrink-0">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>
              {unlockedCount} / {badges.length} {t.rewards.badgesUnlockedLabel}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((badge) => {
            const Icon = badgeIcons[badge.id];
            const copy = t.rewards.badgeItems[badge.id];
            return (
              <Card
                key={badge.id}
                data-testid={`badge-${badge.id}`}
                data-unlocked={badge.unlocked}
                className={`p-5 flex flex-col gap-3 transition-colors ${
                  badge.unlocked
                    ? 'bg-surface border-line'
                    : 'bg-paper-warm/70 border-line opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      badge.unlocked ? accentBg[badge.accent] : 'bg-line/60 text-ink-muted'
                    }`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      badge.unlocked ? 'text-meadow' : 'text-ink-muted'
                    }`}
                  >
                    {!badge.unlocked && <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{badge.unlocked ? t.rewards.unlocked : t.rewards.locked}</span>
                  </span>
                </div>

                <div className="space-y-1 flex-1">
                  <h3 className="font-display text-lg font-bold text-ink">{copy.title}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">{copy.description}</p>
                </div>

                {!badge.unlocked && badge.progressTarget > 1 && (
                  <p className="text-xs font-semibold text-ink-muted tabular-nums">
                    {badge.progressCurrent} / {badge.progressTarget}
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
