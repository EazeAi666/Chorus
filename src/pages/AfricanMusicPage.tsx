import { useState } from 'react';
import { Heart, Globe, Play, Search, SlidersHorizontal } from 'lucide-react';
import { ArtworkCover } from '../components/ArtworkCover';
import { formatTime } from '../components/PersistentPlayer';
import { AFRICAN_COUNTRIES, AFRICAN_GENRES } from '../data/mockData';
import type { Track, UserProfile } from '../types/platform';

interface AfricanMusicPageProps {
  tracks: Track[];
  user: UserProfile;
  currentTrackId: string;
  isPlaying: boolean;
  onPlayTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
}

export function AfricanMusicPage({
  tracks,
  user,
  currentTrackId,
  isPlaying,
  onPlayTrack,
  onToggleFavorite,
}: AfricanMusicPageProps) {
  const [selectedCountry, setSelectedCountry] = useState('All African');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popularity' | 'newest' | 'title'>('popularity');

  const africanTracks = tracks.filter((t) => t.marketType === 'African');

  const filtered = africanTracks.filter((t) => {
    const matchCountry =
      selectedCountry === 'All African' || t.country === selectedCountry;
    const matchGenre = selectedGenre === 'All' || t.genre === selectedGenre;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.artistName.toLowerCase().includes(q) ||
      t.country.toLowerCase().includes(q) ||
      (t.language && t.language.toLowerCase().includes(q));
    return matchCountry && matchGenre && matchQuery;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'popularity') return b.plays - a.plays;
    if (sortBy === 'newest') return b.releaseYear - a.releaseYear;
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#29204D] via-[#161727] to-[#10111D] p-6 sm:p-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#36C9E8]/15 px-3 py-1 text-xs font-semibold text-[#36C9E8]">
            <Globe className="h-3.5 w-3.5" />
            <span>CHORUS · Africa-First Foundation</span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">
            African Music Discovery
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A5A8B8] sm:text-base">
            Explore authentic sounds from across the continent — Afrobeats, Amapiano, Highlife, Bongo Flava, Gqom, Afro-House, and regional traditions.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#A5A8B8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search African tracks, artists, countries, or languages..."
              aria-label="Search African music"
              className="h-11 w-full rounded-xl border border-white/12 bg-[#10111D] pl-11 pr-4 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#A5A8B8]">Country:</span>
            {AFRICAN_COUNTRIES.slice(0, 7).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCountry(c)}
                className={`h-8 rounded-lg px-3 text-xs font-medium transition-colors ${
                  selectedCountry === c
                    ? 'bg-[#9668FF] text-white'
                    : 'bg-[#10111D] text-[#A5A8B8] border border-white/10 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#A5A8B8]">Genre:</span>
            {AFRICAN_GENRES.slice(0, 8).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGenre(g)}
                className={`h-8 rounded-lg px-3 text-xs font-medium transition-colors ${
                  selectedGenre === g
                    ? 'bg-[#36C9E8] text-[#10111D]'
                    : 'bg-[#10111D] text-[#A5A8B8] border border-white/10 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-white">
          Catalog ({sorted.length} tracks)
        </h2>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#A5A8B8]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'popularity' | 'newest' | 'title')}
            aria-label="Sort tracks"
            className="h-9 rounded-xl border border-white/10 bg-[#161727] px-3 text-xs font-medium text-white focus:outline-none"
          >
            <option value="popularity">Most Popular</option>
            <option value="newest">Newest Releases</option>
            <option value="title">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Track List */}
      {sorted.length === 0 ? (
        <div className="rounded-2xl border border-white/8 bg-[#161727] p-10 text-center">
          <p className="font-display text-base font-semibold text-white">
            No African tracks found matching these filters
          </p>
          <p className="mt-1 text-sm text-[#A5A8B8]">
            Try clearing your search query or selecting 'All' countries and genres.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCountry('All African');
              setSelectedGenre('All');
              setSearchQuery('');
            }}
            className="mt-4 h-10 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white hover:bg-[#a67eff]"
          >
            Reset Filters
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
                      {track.artistName} · <span className="text-[#36C9E8]">{track.country}</span> · {track.genre}
                      {track.language ? ` · ${track.language}` : ''}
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
