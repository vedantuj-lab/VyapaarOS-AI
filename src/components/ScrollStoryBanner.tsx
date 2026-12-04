import React from 'react';

interface ScrollStoryBannerProps {
  chapterNumber: string;
  chapterTitle: string;
  phase: 'COLLECT' | 'UNDERSTAND' | 'DECIDE' | 'ACT';
  summary: string;
  accent?: string;
}

export const ScrollStoryBanner: React.FC<ScrollStoryBannerProps> = ({
  chapterNumber,
  chapterTitle,
  phase,
  summary,
  accent = '#00D4FF',
}) => {
  return (
    <div className="border-b border-white/[0.07] bg-[#060D1A]/90">
      <div className="mx-auto max-w-[1320px] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="font-mono text-xs font-semibold tabular-nums"
            style={{ color: accent }}
          >
            {chapterNumber}. {chapterTitle}
          </span>
          <span className="text-[#64748B]" aria-hidden="true">
            ·
          </span>
          <span className="text-sm text-[#CBD5E1]">{summary}</span>
        </div>

        <span
          className="font-mono text-[11px] font-semibold tracking-wider shrink-0"
          style={{ color: accent }}
        >
          PHASE: {phase}
        </span>
      </div>
    </div>
  );
};
