import { AiChatIcon } from './AiChatIcon';

// Plutajuce dugme za AI chat (telefon): zeleno sa crnom ikonicom, bez senke spolja; unutra blag reljef
export const AiChatFab = ({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="ai-fab fixed bottom-4 right-4 z-30 h-14 w-14 rounded-full flex items-center justify-center active:scale-95 transition-transform"
  >
    <AiChatIcon className="ai-fab-icon h-7 w-7" />
    <style>{`
      .ai-fab { background: radial-gradient(circle at 32% 25%, #4ff59a, #07DA63 52%, #04a84b);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.35), inset 0 -6px 12px rgba(0,60,25,.35); }
      .ai-fab-icon { color: #000000; transition: transform .2s; }
      .ai-fab:hover .ai-fab-icon { transform: scale(1.08); }
    `}</style>
  </button>
);
