import { useState } from 'react';
import { Globe2, Heart, Play, Search, SlidersHorizontal } from 'lucide-react';
import { ArtworkCover } from '../components/ArtworkCover';
import { formatTime } from '../components/PersistentPlayer';
import { GLOBAL_REGIONS } from '../data/mockData';
import type { Track, UserProfile } from '../types/platform';

interface GlobalMusicPageProps {
  tracks: Track[];
  user: UserProfile;
  currentTrackId: string;
  isPlaying: boolean;
  onPlayTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
}

export function GlobalMusicPage({
  tracks,
  user,
  currentTrackId,
  onPlayTrack,
  onToggleFavorite,
}: GlobalMusicPageProps) {
  const [selectedRegion, setSelectedRegion] = useState('All Global');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popularity' | 'newest'>('popularity');

  const globalTracks = tracks.filter((t) => t.marketType === 'Global');

  const filtered = globalTracks.filter((t) => {
    const matchRegion =
      selectedRegion === 'All Global' || t.subRegion === selectedRegion;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.artistName.toLowerCase().includes(q) ||
      t.country.toLowerCase().includes(q) ||
      t.genre.toLowerCase().includes(q);
    return matchRegion && matchQuery;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'popularity') return b.plays - a.plays;
    return b.releaseYear - a.releaseYear;
  });

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#141A33] via-[#161727] to-[#10111D] p-6 sm:p-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#9668FF]/15 px-3 py-1 text-xs font-semibold text-[#9668FF]">
            <Globe2 className="h-3.5 w-3.5" />
            <span>CHORUS · International Reach</span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">
            Global Music Discovery
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A5A8B8] sm:text-base">
            Discover trending sounds from North America, Europe, Latin America, Asia, The Caribbean, and beyond, existing side-by-side with our African catalog.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#A5A8B8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search global tracks, artists, regions, or genres..."
              aria-label="Search global music"
              className="h-11 w-full rounded-xl border border-white/12 bg-[#10111D] pl-11 pr-4 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#A5A8B8]">Region:</span>
            {GLOBAL_REGIONS.map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setSelectedRegion(reg)}
                className={`h-8 rounded-lg px-3 text-xs font-medium transition-colors ${
                  selectedRegion === reg
                    ? 'bg-[#9668FF] text-white'
                    : 'bg-[#10111D] text-[#A5A8B8] border border-white/10 hover:text-white'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-white">
          International Catalog ({sorted.length} tracks)
        </h2>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#A5A8B8]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'popularity' | 'newest')}
            aria-label="Sort global tracks"
            className="h-9 rounded-xl border border-white/10 bg-[#161727] px-3 text-xs font-medium text-white focus:outline-none"
          >
            <option value="popularity">Most Popular</option>
            <option value="newest">Newest Releases</option>
          </select>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-2xl border border-white/8 bg-[#161727] p-10 text-center">
          <p className="font-display text-base font-semibold text-white">
            No international tracks found
          </p>
          <p className="mt-1 text-sm text-[#A5A8B8]">
            Try clearing your search or selecting 'All Global'.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedRegion('All Global');
              setSearchQuery('');
            }}
            className="mt-4 h-10 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white hover:bg-[#a67eff]"
          >
            Reset Region Filter
          </button>
        </div>
      ) : (
        <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#161727]">
          {sorted.map((track, idx) => {
            const active = track.id === currentTrackId;
            const fav = user.favoriteTrackIds.includes(track.id);
            return (
              <div
                key={track.id}
                className={`flex items-center justify-between gap-4 p-4 transition-colors ${
                  active ? 'bg-[#29204D]/45' : 'hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <span className="hidden w-5 font-mono text-xs tabular-nums text-[#A5A8B8] sm:inline">
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>
                  <ArtworkCover
                    src={track.artworkUrl}
                    alt={track.title}
                    variant={track.artworkVariant}
                    size="sm"
                    className="h-12 w-12 shrink-0 rounded-xl border border-white/10"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-white">
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-[#A5A8B8]">
                      {track.artistName} · <span className="text-[#9668FF]">{track.country}</span> · {track.genre}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="hidden font-mono text-xs tabular-nums text-[#A5A8B8] md:inline">
                    {formatTime(track.durationSec)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(track.id)}
                    aria-label={fav ? 'Unfavorite track' : 'Favorite track'}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      fav ? 'text-[#36C9E8]' : 'text-[#A5A8B8] hover:text-white'
                    }`}
                  >
                    <Heart className="h-4 w-4" fill={fav ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onPlayTrack(track)}
                    aria-label={`Play ${track.title}`}
                    className="flex h-9 items-center gap-1.5 rounded-xl bg-[#9668FF] px-3.5 text-xs font-medium text-white hover:bg-[#a67eff]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Play</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
