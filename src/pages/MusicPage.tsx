import { Heart, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { ArtworkCover } from '../components/ArtworkCover';
import { formatTime } from '../components/PersistentPlayer';
import type { Artist, PlaylistItem, Track, UserProfile } from '../types/platform';

interface MusicPageProps {
  tracks: Track[];
  playlists: PlaylistItem[];
  artists: Artist[];
  user: UserProfile;
  currentTrack: Track;
  isPlaying: boolean;
  progressSec: number;
  onPlayTrack: (track: Track) => void;
  onTogglePlay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onToggleFavorite: (trackId: string) => void;
  onToggleFollowArtist: (artistId: string) => void;
}

export function MusicPage({
  tracks,
  playlists,
  artists,
  user,
  currentTrack,
  isPlaying,
  progressSec,
  onPlayTrack,
  onTogglePlay,
  onPrevious,
  onNext,
  onToggleFavorite,
  onToggleFollowArtist,
}: MusicPageProps) {
  const recentlyPlayedTracks = user.recentlyPlayedIds
    .map((id) => tracks.find((t) => t.id === id))
    .filter((t): t is Track => Boolean(t));

  const isCurrentFav = user.favoriteTrackIds.includes(currentTrack.id);

  return (
    <div className="space-y-10">
      {/* Featured Track & Dedicated Studio Player Card */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-[#29204D] via-[#1B1836] to-[#141524] p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#36C9E8]">
              Featured Track · {currentTrack.genre}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-white">
              {currentTrack.title}
            </h1>
            <p className="mt-1 text-sm text-[#A5A8B8]">
              {currentTrack.artistName} · Album: {currentTrack.album} ·{' '}
              <span className="font-mono tabular-nums">{currentTrack.bpm} BPM</span>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white transition-colors hover:bg-[#a67eff]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 fill-current" />
                  <span>Pause Track</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>Play Now</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(currentTrack.id)}
              className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors ${
                isCurrentFav
                  ? 'border-[#36C9E8]/50 bg-[#36C9E8]/10 text-[#36C9E8]'
                  : 'border-white/12 bg-white/5 text-white hover:bg-white/10'
              }`}
            >
              <Heart
                className="h-4 w-4"
                fill={isCurrentFav ? 'currentColor' : 'none'}
              />
              <span>{isCurrentFav ? 'Favorited' : 'Save to Favorites'}</span>
            </button>
          </div>
        </div>

        {/* Dedicated Player Interface Card */}
        <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#161727] p-6 lg:col-span-5">
          <ArtworkCover
            src={currentTrack.artworkUrl}
            alt={currentTrack.title}
            variant={currentTrack.artworkVariant}
            size="lg"
            className="h-28 w-28 shrink-0 rounded-xl border border-white/10 sm:h-32 sm:w-32"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#A5A8B8]">Now Loaded</p>
            <h2 className="mt-1 truncate font-display text-lg font-semibold text-white">
              {currentTrack.title}
            </h2>
            <p className="truncate text-sm text-[#A5A8B8]">
              {currentTrack.artistName}
            </p>
            <p className="mt-2 font-mono text-xs tabular-nums text-[#36C9E8]">
              {formatTime(progressSec)} / {formatTime(currentTrack.durationSec)}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={onPrevious}
                aria-label="Previous track"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#10111D] text-[#A5A8B8] hover:text-white"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#9668FF] text-white hover:bg-[#a67eff]"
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
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#10111D] text-[#A5A8B8] hover:text-white"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Albums & Playlists */}
      <section aria-labelledby="music-playlists-heading">
        <h2
          id="music-playlists-heading"
          className="mb-4 font-display text-xl font-semibold text-white"
        >
          Albums & Playlists
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {playlists.map((playlist) => {
            const leadTrack =
              tracks.find((t) => t.id === playlist.trackIds[0]) ?? tracks[0];
            return (
              <div
                key={playlist.id}
                className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#161727] p-4 transition-colors hover:border-white/20"
              >
                <div>
                  <div className="relative overflow-hidden rounded-xl">
                    <ArtworkCover
                      src={playlist.artworkUrl}
                      alt={playlist.title}
                      variant={playlist.artworkVariant}
                      size="lg"
                      className="aspect-square w-full rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => onPlayTrack(leadTrack)}
                      aria-label={`Play ${playlist.title}`}
                      className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#36C9E8] text-[#10111D] shadow-md transition-transform hover:scale-105"
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </button>
                  </div>
                  <h3 className="mt-4 truncate font-display text-base font-semibold text-white">
                    {playlist.title}
                  </h3>
                  <p className="mt-1 truncate text-xs text-[#A5A8B8]">
                    {playlist.curator} · {playlist.category}
                  </p>
                </div>
                <p className="mt-3 border-t border-white/8 pt-3 font-mono text-xs tabular-nums text-[#A5A8B8]">
                  {playlist.trackCount} tracks · {playlist.durationLabel}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recently Played & Artist Cards */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="music-recent-heading">
          <h2
            id="music-recent-heading"
            className="mb-4 font-display text-xl font-semibold text-white"
          >
            Recently Played
          </h2>
          <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#161727]">
            {recentlyPlayedTracks.map((track) => {
              const active = track.id === currentTrack.id;
              const fav = user.favoriteTrackIds.includes(track.id);
              return (
                <div
                  key={track.id}
                  className={`flex items-center justify-between gap-4 p-4 ${
                    active ? 'bg-[#29204D]/45' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onPlayTrack(track)}
                    className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                  >
                    <ArtworkCover
                      src={track.artworkUrl}
                      alt={track.title}
                      variant={track.artworkVariant}
                      size="sm"
                      className="h-11 w-11 shrink-0 rounded-lg border border-white/10"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {track.title}
                      </p>
                      <p className="truncate text-xs text-[#A5A8B8]">
                        {track.artistName} · {track.album}
                      </p>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#A5A8B8]">
                      {formatTime(track.durationSec)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(track.id)}
                      aria-label={fav ? 'Remove favorite' : 'Add favorite'}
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
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5" aria-labelledby="music-artists-heading">
          <h2
            id="music-artists-heading"
            className="mb-4 font-display text-xl font-semibold text-white"
          >
            Featured Artists
          </h2>
          <div className="space-y-3">
            {artists.slice(0, 4).map((artist) => {
              const following = user.followedArtistIds.includes(artist.id);
              return (
                <div
                  key={artist.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-[#161727] p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {artist.avatarUrl ? (
                      <img
                        src={artist.avatarUrl}
                        alt={artist.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#29204D] font-display text-sm font-semibold text-white">
                        {artist.avatarInitials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {artist.name}
                      </p>
                      <p className="truncate text-xs text-[#A5A8B8]">
                        {artist.specialty}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleFollowArtist(artist.id)}
                    className={`h-8 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      following
                        ? 'border border-[#36C9E8]/50 bg-[#36C9E8]/10 text-[#36C9E8]'
                        : 'bg-[#29204D] text-white hover:bg-[#3a2d6b]'
                    }`}
                  >
                    {following ? 'Following' : 'Follow'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
