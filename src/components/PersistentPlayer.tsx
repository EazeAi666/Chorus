import {
  Heart,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Track } from '../types/platform';
import { ArtworkCover } from './ArtworkCover';

interface PersistentPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  progressSec: number;
  volume: number;
  isMuted: boolean;
  isFavorite: boolean;
  onTogglePlay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSeek: (sec: number) => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onToggleFavorite: (trackId: string) => void;
  onOpenMusicPage: () => void;
}

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function PersistentPlayer({
  currentTrack,
  isPlaying,
  progressSec,
  volume,
  isMuted,
  isFavorite,
  onTogglePlay,
  onPrevious,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleFavorite,
  onOpenMusicPage,
}: PersistentPlayerProps) {
  const progressPct = Math.min(
    100,
    Math.max(0, (progressSec / Math.max(1, currentTrack.durationSec)) * 100),
  );
  const effectiveVolume = isMuted ? 0 : volume;

  return (
    <aside
      aria-label="Persistent music player"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#131424]/95 backdrop-blur-md"
    >
      {/* Thin top progress indicator visible on mobile and desktop */}
      <div className="h-[2px] w-full bg-white/10 sm:hidden">
        <div
          className="h-full bg-gradient-to-r from-[#9668FF] to-[#36C9E8] transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:gap-6 sm:px-6">
        {/* Left: Artwork + Track Metadata */}
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:max-w-[300px]">
          <button
            type="button"
            onClick={onOpenMusicPage}
            className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36C9E8]"
            aria-label={`View ${currentTrack.title} in Music`}
          >
            <ArtworkCover
              src={currentTrack.artworkUrl}
              alt={`${currentTrack.title} artwork`}
              variant={currentTrack.artworkVariant}
              size="sm"
              className="h-10 w-10 rounded-lg border border-white/10 sm:h-12 sm:w-12"
            />
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-semibold text-white">
              {currentTrack.title}
            </p>
            <p className="truncate text-xs text-[#A5A8B8]">
              {currentTrack.artistName}
              <span className="hidden md:inline"> · {currentTrack.album}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(currentTrack.id)}
            aria-label={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
            className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors sm:flex ${
              isFavorite
                ? 'text-[#36C9E8] hover:bg-white/5'
                : 'text-[#A5A8B8] hover:bg-white/5 hover:text-white'
            }`}
          >
            <Heart
              className="h-4 w-4"
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* Center: Transport Controls + Scrubber */}
        <div className="flex shrink-0 flex-col items-center gap-1.5 sm:flex-1 sm:max-w-[520px]">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={onPrevious}
              aria-label="Previous track"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A5A8B8] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#36C9E8]"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause playback' : 'Start playback'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9668FF] text-white shadow-sm transition-transform duration-150 hover:bg-[#a67eff] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36C9E8]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next track"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A5A8B8] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#36C9E8]"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          <div className="hidden w-full items-center gap-2.5 sm:flex">
            <span className="w-10 text-right font-mono text-[11px] tabular-nums text-[#A5A8B8]">
              {formatTime(progressSec)}
            </span>
            <input
              type="range"
              min={0}
              max={currentTrack.durationSec}
              value={progressSec}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Track progress"
              className="platform-slider h-4 flex-1"
              style={{
                background: `linear-gradient(to right, #36C9E8 0%, #9668FF ${progressPct}%, rgba(255,255,255,0.14) ${progressPct}%, rgba(255,255,255,0.14) 100%)`,
                height: '4px',
                borderRadius: '9999px',
              }}
            />
            <span className="w-10 font-mono text-[11px] tabular-nums text-[#A5A8B8]">
              {formatTime(currentTrack.durationSec)}
            </span>
          </div>
        </div>

        {/* Right: Volume Control */}
        <div className="hidden items-center justify-end gap-2.5 md:flex md:w-[220px]">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#A5A8B8] transition-colors hover:bg-white/5 hover:text-white"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(effectiveVolume * 100)}
            onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
            aria-label="Volume"
            className="platform-slider w-24"
            style={{
              background: `linear-gradient(to right, #9668FF 0%, #36C9E8 ${effectiveVolume * 100}%, rgba(255,255,255,0.14) ${effectiveVolume * 100}%, rgba(255,255,255,0.14) 100%)`,
              height: '4px',
              borderRadius: '9999px',
            }}
          />
          <span className="w-8 font-mono text-[11px] tabular-nums text-[#A5A8B8]">
            {Math.round(effectiveVolume * 100)}%
          </span>
        </div>
      </div>
    </aside>
  );
}
