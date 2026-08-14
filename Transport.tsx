function PrevIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M6 5a1 1 0 0 1 1 1v12a1 1 0 1 1-2 0V6a1 1 0 0 1 1-1Zm3.7 6.15 9.15-6.4A1 1 0 0 1 20.5 5.6v12.8a1 1 0 0 1-1.65.85l-9.15-6.4a1 1 0 0 1 0-1.7Z" />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M18 5a1 1 0 0 1 1 1v12a1 1 0 1 1-2 0V6a1 1 0 0 1 1-1ZM4.65 5.75 13.8 12l-9.15 6.25a1 1 0 0 1-1.65-.85V6.6a1 1 0 0 1 1.65-.85Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5a1 1 0 0 1 1.53-.85l10 6.5a1 1 0 0 1 0 1.7l-10 6.5A1 1 0 0 1 8 18.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M7 5a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-3 0v-11A1.5 1.5 0 0 1 7 5Zm10 0a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-3 0v-11A1.5 1.5 0 0 1 17 5Z" />
    </svg>
  );
}

export default function Transport({
  isPlaying,
  onPrev,
  onNext,
  onToggle,
  size = "md",
}: {
  isPlaying: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggle: () => void;
  size?: "md" | "lg";
}) {
  const playButton =
    size === "lg" ? "h-14 w-14" : "h-10 w-10";
  const sideButton = size === "lg" ? "h-11 w-11" : "h-9 w-9";

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous track"
        className={`flex ${sideButton} items-center justify-center rounded-full text-cream/75 transition-colors hover:text-gold active:scale-95`}
      >
        <PrevIcon />
      </button>
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? "Pause" : "Play"}
        className={`flex ${playButton} items-center justify-center rounded-full bg-gold text-ink shadow-[0_4px_14px_rgba(232,177,104,0.4)] transition-transform hover:scale-[1.04] active:scale-95`}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next track"
        className={`flex ${sideButton} items-center justify-center rounded-full text-cream/75 transition-colors hover:text-gold active:scale-95`}
      >
        <NextIcon />
      </button>
    </div>
  );
}
