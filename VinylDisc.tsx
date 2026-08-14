export default function VinylDisc({
  cover,
  alt,
  isPlaying,
  size = 80,
}: {
  cover: string;
  alt: string;
  isPlaying: boolean;
  size?: number;
}) {
  return (
    <div
      className="relative shrink-0 animate-vinyl-spin overflow-hidden rounded-full bg-black/70 shadow-[0_4px_16px_rgba(0,0,0,0.55)]"
      style={{
        width: size,
        height: size,
        animationPlayState: isPlaying ? "running" : "paused",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cover} alt={alt} className="h-full w-full object-cover" />
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 ring-2 ring-white/40"
      />
    </div>
  );
}
