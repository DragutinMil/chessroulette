import React, { useEffect, useState } from 'react';

const RATING_COUNT_DELAY_MS = 250;
const RATING_COUNT_MS = 900;

// Rejting "odbrojava" od starog do novog, pa iskoci bedz sa razlikom
type Props = {
  newRating: number;
  diff: number | null;
  label?: string;
};

export const RatingChange: React.FC<Props> = ({
  newRating,
  diff,
  label = 'Rating',
}) => {
  const oldRating = diff === null ? newRating : newRating - diff;
  const [shownRating, setShownRating] = useState(oldRating);
  const [countDone, setCountDone] = useState(false);

  useEffect(() => {
    if (!diff) {
      setShownRating(newRating);
      setCountDone(true);
      return;
    }
    let raf = 0;
    const timeout = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / RATING_COUNT_MS, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setShownRating(Math.round(oldRating + diff * eased));
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setCountDone(true);
        }
      };
      raf = requestAnimationFrame(tick);
    }, RATING_COUNT_DELAY_MS);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [newRating, diff]);

  const badgeColor =
    diff === null || diff === 0
      ? 'bg-slate-500/20 text-slate-300'
      : diff > 0
      ? 'bg-[#07da63]/15 text-[#07da63]'
      : 'bg-red-500/15 text-red-400';
  const badgeText =
    diff === null
      ? ''
      : diff === 0
      ? '±0'
      : `${diff > 0 ? '▲' : '▼'} ${Math.abs(diff)}`;

  return (
    <div className="flex items-center gap-3 animate-fadeIn">
      <span className="text-slate-400 text-xs whitespace-nowrap font-bold uppercase tracking-widest">
        {label}
      </span>
      <span className="text-white font-bold text-2xl tabular-nums">
        {shownRating}
      </span>
      {diff !== null && (
        <span
          className={`rounded-full px-2.5 py-0.5 text-sm font-bold tabular-nums ${badgeColor}`}
          style={{
            transition: 'opacity 0.35s ease, transform 0.35s',
            transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            opacity: countDone ? 1 : 0,
            transform: countDone ? 'scale(1)' : 'scale(0.4)',
          }}
        >
          {badgeText}
        </span>
      )}
    </div>
  );
};
