import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { pickLocalized } from '../../locales';
import type { DrawingLesson } from '../../types';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { LessonIllustration } from '../common/LessonIllustration';

interface ReferenceStepCardProps {
  lesson: DrawingLesson;
  stepIndex: number;
  isLastStep: boolean;
  showHints: boolean;
  onSelectStep: (idx: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function ReferenceStepCard({
  lesson,
  stepIndex,
  isLastStep,
  showHints,
  onSelectStep,
  onPrevious,
  onNext,
}: ReferenceStepCardProps) {
  const { language, t } = useApp();
  const totalSteps = lesson.steps.length;
  const currentStep = lesson.steps[stepIndex] ?? lesson.steps[0];

  return (
    <Card className="p-5 sm:p-6 space-y-5">
      {/* Reference Step Preview — completely separate from user canvas strokes */}
      <div
        className="aspect-[4/3] rounded-2xl p-4"
        style={{ backgroundColor: lesson.accentHex }}
      >
        <div className="w-full h-full bg-white rounded-xl border border-white p-2.5 shadow-2xs">
          <LessonIllustration
            lesson={lesson}
            maxStep={stepIndex + 1}
            highlightStep={currentStep.stepNumber}
            variant="step"
            label={pickLocalized(lesson.title, language)}
          />
        </div>
      </div>

      {/* Step Metadata & Instruction */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-sky-deep tabular-nums">
          {t.player.referenceLabel} · {t.player.stepOf} {stepIndex + 1} {t.player.of} {totalSteps}
        </p>
        <h2 className="font-display text-2xl font-bold text-ink leading-snug">
          {currentStep.stepNumber}. {pickLocalized(currentStep.title, language)}
        </h2>
        <p className="text-base text-ink-muted leading-relaxed">
          {pickLocalized(currentStep.instruction, language)}
        </p>
      </div>

      {showHints && (
        <div className="bg-marigold-soft/75 border border-marigold-bright/30 rounded-2xl p-4 flex items-start gap-2.5">
          <Lightbulb className="w-5 h-5 text-marigold shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-ink leading-relaxed">
            <span className="font-semibold">{t.player.tipLabel}: </span>
            <span>{pickLocalized(currentStep.tip, language)}</span>
          </div>
        </div>
      )}

      {/* Interactive Step Selector (supports any step count cleanly, including 8+) */}
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.aria.lessonSteps}>
        {lesson.steps.map((s, idx) => {
          const isCurrent = idx === stepIndex;
          const isVisited = idx < stepIndex;
          return (
            <button
              key={s.stepNumber}
              type="button"
              onClick={() => onSelectStep(idx)}
              aria-label={`${t.player.stepOf} ${s.stepNumber}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`min-w-[42px] min-h-[42px] rounded-xl font-bold text-sm tabular-nums transition-colors ${
                isCurrent
                  ? 'bg-sky-brand text-white shadow-xs'
                  : isVisited
                    ? 'bg-meadow-soft text-meadow hover:bg-meadow-soft/80'
                    : 'bg-paper-warm text-ink-muted hover:text-ink'
              }`}
            >
              {s.stepNumber}
            </button>
          );
        })}
      </div>

      {/* Previous & Next / Complete Buttons */}
      <div className="flex items-center justify-between gap-3 pt-4 border-t border-line">
        <Button variant="secondary" onClick={onPrevious} disabled={stepIndex === 0}>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.common.previous}</span>
        </Button>

        <Button variant={isLastStep ? 'accent' : 'primary'} onClick={onNext}>
          <span>{isLastStep ? t.common.finish : t.common.next}</span>
          {isLastStep ? (
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          )}
        </Button>
      </div>
    </Card>
  );
}
