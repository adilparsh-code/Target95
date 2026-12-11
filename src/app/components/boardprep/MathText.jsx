import { Fragment } from 'react';
import { splitMathText } from '@/lib/mathText.mjs';

// Render mathematical text safely.
//
// Caret notation becomes a real superscript. All other text is rendered as
// React text, so the component cannot inject HTML from content files.
export default function MathText({ children, className }) {
  if (typeof children !== 'string') return children ?? null;

  const segments = splitMathText(children);
  if (segments.length === 0) return null;
  if (segments.length === 1 && segments[0].type === 'text') return segments[0].value;

  return (
    <span className={className}>
      {segments.map((segment, index) =>
        segment.type === 'sup' ? (
          <sup key={index} className="ml-0.5 align-super text-[0.75em] font-semibold">
            {segment.value}
          </sup>
        ) : (
          <Fragment key={index}>{segment.value}</Fragment>
        ),
      )}
    </span>
  );
}
