import type { DrawingLesson, DrawingShape } from '../../types';

export type IllustrationVariant = 'full' | 'trace' | 'outline' | 'step';

interface LessonIllustrationProps {
  lesson: DrawingLesson;
  maxStep?: number;
  highlightStep?: number;
  variant?: IllustrationVariant;
  className?: string;
  label?: string;
}

function renderShape(
  shape: DrawingShape,
  key: string,
  variant: IllustrationVariant,
  isHighlighted: boolean
) {
  let stroke = shape.stroke ?? '#1E293B';
  let strokeWidth = shape.strokeWidth ?? 4;
  let fill = shape.fill ?? 'none';
  let dasharray = shape.dasharray;

  if (variant === 'trace') {
    stroke = '#64748B';
    strokeWidth = Math.max(3, (shape.strokeWidth ?? 4) * 0.85);
    fill = 'none';
    dasharray = '8 8';
  } else if (variant === 'outline') {
    const hasVisibleStroke = shape.stroke !== 'none';
    stroke = hasVisibleStroke ? '#1E293B' : 'none';
    strokeWidth = hasVisibleStroke ? Math.max(3.5, shape.strokeWidth ?? 4) : 0;
    fill = hasVisibleStroke ? 'none' : '#1E293B';
  } else if (variant === 'step' && !isHighlighted) {
    // Earlier steps gently recede so the current step stands out clearly
    stroke = shape.stroke === 'none' ? 'none' : '#94A3B8';
    fill = shape.fill === 'none' ? 'none' : '#F1F5F9';
    strokeWidth = Math.max(3, (shape.strokeWidth ?? 4) * 0.85);
  }

  const common = {
    stroke,
    strokeWidth,
    fill,
    strokeLinecap: shape.strokeLinecap ?? 'round',
    strokeLinejoin: shape.strokeLinejoin ?? 'round',
    strokeDasharray: dasharray,
  };

  switch (shape.kind) {
    case 'circle':
      return <circle key={key} cx={shape.cx} cy={shape.cy} r={shape.r} {...common} />;
    case 'ellipse':
      return (
        <ellipse key={key} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} {...common} />
      );
    case 'rect':
      return (
        <rect
          key={key}
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          rx={4}
          {...common}
        />
      );
    case 'line':
      return (
        <line key={key} x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} {...common} />
      );
    case 'polygon':
      return <polygon key={key} points={shape.points} {...common} />;
    case 'path':
    default:
      return <path key={key} d={shape.d} {...common} />;
  }
}

export function LessonIllustration({
  lesson,
  maxStep,
  highlightStep,
  variant = 'full',
  className = '',
  label,
}: LessonIllustrationProps) {
  const limit = maxStep ?? lesson.steps.length;
  const stepsToRender = lesson.steps.slice(0, limit);

  return (
    <svg
      viewBox="0 0 400 300"
      className={`w-full h-full ${className}`}
      role="img"
      aria-label={label ?? lesson.title.en}
    >
      {stepsToRender.map((step) => {
        const isHighlighted = highlightStep === undefined || step.stepNumber === highlightStep;
        return (
          <g key={step.stepNumber}>
            {step.shapes.map((shape, idx) =>
              renderShape(shape, `${step.stepNumber}-${idx}`, variant, isHighlighted)
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Serialize the lesson SVG shapes into a standalone SVG data URL for clean canvas export */
export function buildLessonSvgDataUrl(
  lesson: DrawingLesson,
  variant: 'trace' | 'outline',
  maxStep?: number
): string {
  const limit = maxStep ?? lesson.steps.length;
  const steps = lesson.steps.slice(0, limit);
  const parts: string[] = [];

  for (const step of steps) {
    for (const shape of step.shapes) {
      let stroke = shape.stroke ?? '#1E293B';
      let strokeWidth = shape.strokeWidth ?? 4;
      let fill = shape.fill ?? 'none';
      let dash = '';

      if (variant === 'trace') {
        stroke = '#94A3B8';
        strokeWidth = Math.max(3, strokeWidth * 0.85);
        fill = 'none';
        dash = ' stroke-dasharray="8 8"';
      } else {
        const hasVisibleStroke = shape.stroke !== 'none';
        stroke = hasVisibleStroke ? '#1E293B' : 'none';
        strokeWidth = hasVisibleStroke ? Math.max(3.5, strokeWidth) : 0;
        fill = hasVisibleStroke ? 'none' : '#1E293B';
      }

      const attrs = `stroke="${stroke}" stroke-width="${strokeWidth}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash}`;
      if (shape.kind === 'circle') {
        parts.push(`<circle cx="${shape.cx}" cy="${shape.cy}" r="${shape.r}" ${attrs} />`);
      } else if (shape.kind === 'ellipse') {
        parts.push(
          `<ellipse cx="${shape.cx}" cy="${shape.cy}" rx="${shape.rx}" ry="${shape.ry}" ${attrs} />`
        );
      } else if (shape.kind === 'rect') {
        parts.push(
          `<rect x="${shape.x}" y="${shape.y}" width="${shape.width}" height="${shape.height}" rx="4" ${attrs} />`
        );
      } else if (shape.kind === 'line') {
        parts.push(
          `<line x1="${shape.x1}" y1="${shape.y1}" x2="${shape.x2}" y2="${shape.y2}" ${attrs} />`
        );
      } else if (shape.kind === 'polygon') {
        parts.push(`<polygon points="${shape.points}" ${attrs} />`);
      } else if (shape.d) {
        parts.push(`<path d="${shape.d}" ${attrs} />`);
      }
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="800" height="600">${parts.join('')}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
