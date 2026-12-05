import { Heart, Play, Search, Users, X } from 'lucide-react';
import { ArtworkCover } from '../components/ArtworkCover';
import { formatTime } from '../components/PersistentPlayer';
import { DISCOVER_CATEGORIES } from '../data/mockData';
import type { Artist, Community, Track, UserProfile } from '../types/platform';

interface DiscoverPageProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  tracks: Track[];
  artists: Artist[];
  communities: Community[];
  user: UserProfile;
  currentTrackId: string;
  onPlayTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
  onToggleFollowArtist: (artistId: string) => void;
  onToggleJoinCommunity: (communityId: string) => void;
}

export function DiscoverPage({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  tracks,
  artists,
  communities,
  user,
  currentTrackId,
  onPlayTrack,
  onToggleFavorite,
  onToggleFollowArtist,
  onToggleJoinCommunity,
}: DiscoverPageProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredTracks = tracks.filter((t) => {
    const matchesCat =
      selectedCategory === 'All' || t.genre === selectedCategory;
    const matchesQuery =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.artistName.toLowerCase().includes(q) ||
      t.genre.toLowerCase().includes(q) ||
      t.album.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const filteredArtists = artists.filter((a) => {
    const matchesQuery =
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.specialty.toLowerCase().includes(q) ||
      a.city.toLowerCase().includes(q);
    return matchesQuery;
  });

  const filteredCommunities = communities.filter((c) => {
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q);
    return matchesQuery;
  });

  const hasNoResults =
    filteredTracks.length === 0 &&
    filteredArtists.length === 0 &&
    filteredCommunities.length === 0;

  return (
    <div className="space-y-8">
      {/* Search & Category Controls */}
      <section className="rounded-2xl border border-white/10 bg-[#161727] p-5 sm:p-6">
        <h1 className="font-display text-2xl font-semibold text-white">
          Discover Sounds & Creators
        </h1>
        <p className="mt-1 text-sm text-[#A5A8B8]">
          Filter sample tracks, independent artists, and listening communities in real time.
        </p>

        <div className="mt-5 flex flex-col gap-4">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#A5A8B8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by track, artist, genre, or community..."
              aria-label="Search platform catalog"
              className="h-12 w-full rounded-xl border border-white/12 bg-[#10111D] pl-11 pr-10 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 flex h-8 w-8 items-center justify-center rounded-lg text-[#A5A8B8] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Music categories"
          >
            {DISCOVER_CATEGORIES.map((category: string) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(category)}
                  className={`h-9 rounded-xl px-4 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#9668FF] text-white'
                      : 'border border-white/10 bg-[#10111D] text-[#A5A8B8] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {hasNoResults ? (
        <div className="rounded-2xl border border-white/8 bg-[#161727] p-10 text-center">
          <p className="font-display text-lg font-semibold text-white">
            No matching results
          </p>
          <p className="mt-1 text-sm text-[#A5A8B8]">
            Try another keyword or reset the selected genre filter.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('All');
            }}
            className="mt-4 h-10 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white hover:bg-[#a67eff]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {/* Trending Content / Filtered Tracks */}
          <section aria-labelledby="discover-trending-heading">
            <div className="mb-4 flex items-center justify-between">
              <h2
                id="discover-trending-heading"
                className="font-display text-xl font-semibold text-white"
              >
                Trending Content
              </h2>
              <span className="font-mono text-xs tabular-nums text-[#A5A8B8]">
                {filteredTracks.length} tracks
              </span>
            </div>

            {filteredTracks.length === 0 ? (
              <p className="rounded-xl border border-white/8 bg-[#161727] p-6 text-sm text-[#A5A8B8]">
                No tracks match this filter combination.
              </p>
            ) : (
              <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#161727]">
                {filteredTracks.map((track, idx) => {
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
                            {track.artistName} · {track.genre} ·{' '}
                            <span className="tabular-nums">
                              {track.plays.toLocaleString()} plays
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <span className="hidden font-mono text-xs tabular-nums text-[#A5A8B8] md:inline">
                          {formatTime(track.durationSec)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(track.id)}
                          aria-label={fav ? 'Unfavorite track' : 'Favorite track'}
                          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                            fav
                              ? 'text-[#36C9E8]'
                              : 'text-[#A5A8B8] hover:text-white'
                          }`}
                        >
                          <Heart
                            className="h-4 w-4"
                            fill={fav ? 'currentColor' : 'none'}
                          />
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
          </section>

          {/* Artist Recommendations */}
          {filteredArtists.length > 0 && (
            <section aria-labelledby="discover-artists-heading">
              <h2
                id="discover-artists-heading"
                className="mb-4 font-display text-xl font-semibold text-white"
              >
                Artist Recommendations
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredArtists.map((artist) => {
                  const following = user.followedArtistIds.includes(artist.id);
                  return (
                    <div
                      key={artist.id}
                      className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#161727] p-5"
                    >
                      <div className="flex items-start gap-3.5">
                        {artist.avatarUrl ? (
                          <img
                            src={artist.avatarUrl}
                            alt={artist.name}
                            referrerPolicy="no-referrer"
                            className="h-12 w-12 shrink-0 rounded-full object-cover border border-white/15"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#29204D] font-display text-sm font-semibold text-white">
                            {artist.avatarInitials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-base font-semibold text-white">
                            {artist.name}
                          </h3>
                          <p className="text-xs text-[#36C9E8]">
                            {artist.specialty} · {artist.city}
                          </p>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A5A8B8]">
                            {artist.bio}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
                        <span className="font-mono text-xs tabular-nums text-[#A5A8B8]">
                          {artist.monthlyListeners.toLocaleString()} monthly
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFollowArtist(artist.id)}
                          className={`h-8 rounded-lg px-3.5 text-xs font-medium transition-colors ${
                            following
                              ? 'border border-[#36C9E8]/50 bg-[#36C9E8]/10 text-[#36C9E8]'
                              : 'bg-[#29204D] text-white hover:bg-[#3a2d6b]'
                          }`}
                        >
                          {following ? 'Following' : 'Follow'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Community Recommendations */}
          {filteredCommunities.length > 0 && (
            <section aria-labelledby="discover-communities-heading">
              <h2
                id="discover-communities-heading"
                className="mb-4 font-display text-xl font-semibold text-white"
              >
                Community Recommendations
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredCommunities.map((community) => {
                  const joined = user.joinedCommunityIds.includes(community.id);
                  return (
                    <div
                      key={community.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-[#161727] p-5"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-[#A5A8B8]">
                          {community.category} · {community.privacy}
                        </p>
                        <h3 className="mt-1 truncate font-display text-base font-semibold text-white">
                          {community.name}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs tabular-nums text-[#A5A8B8]">
                          <Users className="h-3.5 w-3.5" />
                          {community.memberCount.toLocaleString()} members ·{' '}
                          {community.activeNow} active now
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleJoinCommunity(community.id)}
                        className={`h-9 shrink-0 rounded-xl px-4 text-xs font-medium transition-colors ${
                          joined
                            ? 'border border-[#36C9E8]/50 bg-[#36C9E8]/10 text-[#36C9E8]'
                            : 'bg-[#9668FF] text-white hover:bg-[#a67eff]'
                        }`}
                      >
                        {joined ? 'Joined' : 'Join'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
