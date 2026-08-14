"use client";

import { useEffect, useRef, useState } from "react";
import { tracks } from "@/app/data/tracks";
import VinylDisc from "./VinylDisc";
import SeekBar from "./SeekBar";
import Transport from "./Transport";

const GLASS =
  "border border-white/10 bg-gradient-to-b from-white/15 to-white/[0.055] backdrop-blur-3xl backdrop-saturate-[1.7] shadow-[0_16px_48px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)]";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function Player() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(tracks[0].duration);

  const audioRef = useRef<HTMLAudioElement>(null);
  const fallbackTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioFailed = useRef(false);

  const track = tracks[index];

  const clearFallback = () => {
    if (fallbackTimer.current) {
      clearInterval(fallbackTimer.current);
      fallbackTimer.current = null;
    }
  };

  const goTo = (nextIndex: number, autoplay: boolean) => {
    const wrapped = (nextIndex + tracks.length) % tracks.length;
    setIndex(wrapped);
    setCurrentTime(0);
    setDuration(tracks[wrapped].duration);
    audioFailed.current = false;
    clearFallback();
    setIsPlaying(autoplay);
  };

  const handlePrev = () => goTo(index - 1, isPlaying);
  const handleNext = () => goTo(index + 1, isPlaying);

  const handleToggle = () => setIsPlaying((p) => !p);

  const handleScrub = (fraction: number) => {
    const next = fraction * duration;
    setCurrentTime(next);
    const audio = audioRef.current;
    if (audio && !audioFailed.current) {
      audio.currentTime = next;
    }
  };

  // Drive real playback when the audio file loads; fall back to a simulated
  // clock (so the demo still feels alive before real audio files exist).
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && !audioFailed.current) {
      const playPromise = audio.play();
      if (playPromise) playPromise.catch(() => {});
    } else if (!audioFailed.current) {
      audio.pause();
    }

    if (isPlaying && audioFailed.current) {
      clearFallback();
      fallbackTimer.current = setInterval(() => {
        setCurrentTime((t) => {
          if (t + 0.5 >= duration) {
            goTo(index + 1, true);
            return 0;
          }
          return t + 0.5;
        });
      }, 500);
    } else {
      clearFallback();
    }

    return clearFallback;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, index]);

  useEffect(() => clearFallback, []);

  return (
    <div className="pointer-events-auto w-full max-w-xl px-4">
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onTimeUpdate={(e) => {
          audioFailed.current = false;
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onEnded={() => goTo(index + 1, true)}
        onError={() => {
          audioFailed.current = true;
        }}
      />

      {/* Desktop: single horizontal glass pill */}
      <div
        className={`hidden items-center gap-4 rounded-full p-3 pr-5 sm:flex ${GLASS}`}
      >
        <VinylDisc
          cover={track.cover}
          alt={`${track.title} album art`}
          isPlaying={isPlaying}
          size={80}
        />

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex min-w-0 items-baseline gap-2">
            <p className="truncate text-[15px] font-semibold text-cream">
              {track.title}
            </p>
            <p className="truncate text-[12.5px] text-white/78">
              {track.artist}
            </p>
          </div>
          <SeekBar progress={duration ? currentTime / duration : 0} onScrub={handleScrub} />
        </div>

        <div className="tnum shrink-0 whitespace-nowrap text-[10.5px] text-white/70">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>

        <Transport
          isPlaying={isPlaying}
          onPrev={handlePrev}
          onNext={handleNext}
          onToggle={handleToggle}
          size="md"
        />
      </div>

      {/* Mobile: stacked card */}
      <div className={`flex flex-col items-center gap-3 rounded-3xl p-5 sm:hidden ${GLASS}`}>
        <VinylDisc
          cover={track.cover}
          alt={`${track.title} album art`}
          isPlaying={isPlaying}
          size={96}
        />

        <div className="w-full min-w-0 text-center">
          <p className="truncate text-[16px] font-semibold text-cream">
            {track.title}
          </p>
          <p className="truncate text-[13px] text-white/78">{track.artist}</p>
        </div>

        <div className="w-full">
          <SeekBar progress={duration ? currentTime / duration : 0} onScrub={handleScrub} />
          <div className="tnum -mt-1 flex justify-between text-[10.5px] text-white/70">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <Transport
          isPlaying={isPlaying}
          onPrev={handlePrev}
          onNext={handleNext}
          onToggle={handleToggle}
          size="lg"
        />
      </div>
    </div>
  );
}
