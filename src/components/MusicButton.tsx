export default function MusicButton({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={muted ? "Unmute music" : "Mute music"}
      className="fixed right-[max(0.9rem,calc(50%-215px+0.9rem))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-olive-deep/90 text-ivory shadow-lg"
    >
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
        <path d="M9 18V6l11-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM20 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        {muted && <path d="M3 3l18 18" />}
      </svg>
    </button>
  );
}
