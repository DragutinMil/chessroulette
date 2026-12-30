import React from 'react';

// Same icon as AI Coach in the app footer (Outpostchess2022: SideBarNew/ai-coach.svg)
export const AiCoachIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M3.5 6a2.5 2.5 0 0 1 2.5-2.5h12A2.5 2.5 0 0 1 20.5 6v9a2.5 2.5 0 0 1-2.5 2.5h-7l-4 3.5v-3.5H6A2.5 2.5 0 0 1 3.5 15z" />
    <g fill="currentColor" strokeWidth={1}>
      <path d="M10.5 6.9Q10.5 10.5 14.1 10.5Q10.5 10.5 10.5 14.1Q10.5 10.5 6.9 10.5Q10.5 10.5 10.5 6.9Z" />
      <path d="M15.6 6Q15.6 7.6 17.2 7.6Q15.6 7.6 15.6 9.2Q15.6 7.6 14 7.6Q15.6 7.6 15.6 6Z" />
      <path d="M15.4 12.4Q15.4 13.4 16.4 13.4Q15.4 13.4 15.4 14.4Q15.4 13.4 14.4 13.4Q15.4 13.4 15.4 12.4Z" />
    </g>
  </svg>
);
