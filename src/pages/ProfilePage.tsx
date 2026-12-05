import { useState } from 'react';
import { ArrowLeft, Check, Edit3, Heart, Play } from 'lucide-react';
import { ArtworkCover } from '../components/ArtworkCover';
import { formatTime } from '../components/PersistentPlayer';
import type {
  ActivityItem,
  Community,
  PageId,
  PlaylistItem,
  Track,
  UserProfile,
} from '../types/platform';

interface ProfilePageProps {
  user: UserProfile;
  tracks: Track[];
  playlists: PlaylistItem[];
  communities: Community[];
  activity: ActivityItem[];
  onUpdateBio: (bio: string) => void;
  onPlayTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ProfilePage({
  user,
  tracks,
  playlists,
  communities,
  activity,
  onUpdateBio,
  onPlayTrack,
  onToggleFavorite,
  onNavigate,
}: ProfilePageProps) {
  const [editingBio, setEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState(user.bio);

  const favoriteTracks = tracks.filter((t) =>
    user.favoriteTrackIds.includes(t.id),
  );
  const joinedCommunities = communities.filter((c) =>
    user.joinedCommunityIds.includes(c.id),
  );

  const handleSaveBio = () => {
    if (bioDraft.trim()) {
      onUpdateBio(bioDraft.trim());
    }
    setEditingBio(false);
  };

  return (
    <div className="space-y-8">
      {/* Quick Switch Back to Dashboard */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A5A8B8] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home Dashboard</span>
        </button>
      </div>

      {/* Profile Header */}
      <section className="rounded-2xl border border-white/10 bg-[#161727] p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <img
              src={user.avatarUrl}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="h-24 w-24 shrink-0 rounded-2xl object-cover border border-white/15"
            />
            <div>
              <p className="text-xs font-medium text-[#36C9E8]">
                {user.username} · {user.location}
              </p>
              <h1 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                {user.name}
              </h1>

              {editingBio ? (
                <div className="mt-3 flex max-w-xl flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={bioDraft}
                    onChange={(e) => setBioDraft(e.target.value)}
                    aria-label="Edit biography"
                    className="h-10 flex-1 rounded-xl border border-[#9668FF] bg-[#10111D] px-3 text-sm text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveBio}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#9668FF] px-4 text-xs font-medium text-white hover:bg-[#a67eff]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Save Bio</span>
                  </button>
                </div>
              ) : (
                <div className="mt-2 flex items-start gap-2">
                  <p className="max-w-xl text-sm leading-relaxed text-[#A5A8B8]">
                    {user.bio}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBioDraft(user.bio);
                      setEditingBio(true);
                    }}
                    aria-label="Edit biography"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#A5A8B8] hover:bg-white/5 hover:text-white"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Followers / Following / Points */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/8 pt-4 sm:border-t-0 sm:pt-0">
            <div>
              <p className="font-mono text-xl font-semibold tabular-nums text-white">
                {user.followers.toLocaleString()}
              </p>
              <p className="text-xs text-[#A5A8B8]">Followers</p>
            </div>
            <div>
              <p className="font-mono text-xl font-semibold tabular-nums text-white">
                {user.following.toLocaleString()}
              </p>
              <p className="text-xs text-[#A5A8B8]">Following</p>
            </div>
            <div>
              <p className="font-mono text-xl font-semibold tabular-nums text-[#36C9E8]">
                {user.points.toLocaleString()}
              </p>
              <p className="text-xs text-[#A5A8B8]">Points</p>
            </div>
          </div>
        </div>
      </section>

      {/* Favourite Music & Playlists */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="profile-favorites-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2
              id="profile-favorites-heading"
              className="font-display text-xl font-semibold text-white"
            >
              Favourite Music
            </h2>
            <span className="font-mono text-xs tabular-nums text-[#A5A8B8]">
              {favoriteTracks.length} saved
            </span>
          </div>

          {favoriteTracks.length === 0 ? (
            <div className="rounded-2xl border border-white/8 bg-[#161727] p-8 text-center">
              <p className="text-sm text-[#A5A8B8]">
                No favorite tracks saved yet. Click the heart icon on any track to add it here.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="mt-4 h-10 rounded-xl bg-[#9668FF] px-4 text-xs font-medium text-white hover:bg-[#a67eff]"
              >
                Discover Music
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#161727]">
              {favoriteTracks.map((track) => (
                <div
                  key={track.id}
                  className="flex items-center justify-between gap-4 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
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
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden font-mono text-xs tabular-nums text-[#A5A8B8] sm:inline">
                      {formatTime(track.durationSec)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(track.id)}
                      aria-label="Remove from favorites"
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-[#36C9E8] hover:bg-white/5"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onPlayTrack(track)}
                      aria-label={`Play ${track.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#29204D] text-white hover:bg-[#3a2d6b]"
                    >
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-5" aria-labelledby="profile-playlists-heading">
          <h2
            id="profile-playlists-heading"
            className="mb-4 font-display text-xl font-semibold text-white"
          >
            Playlists
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {playlists.slice(0, 3).map((pl) => {
              const leadTrack =
                tracks.find((t) => t.id === pl.trackIds[0]) ?? tracks[0];
              return (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => onPlayTrack(leadTrack)}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-[#161727] p-3.5 text-left transition-colors hover:border-white/20"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <ArtworkCover
                      src={pl.artworkUrl}
                      alt={pl.title}
                      variant={pl.artworkVariant}
                      size="sm"
                      className="h-12 w-12 shrink-0 rounded-xl border border-white/10"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {pl.title}
                      </p>
                      <p className="truncate text-xs text-[#A5A8B8]">
                        {pl.trackCount} tracks · {pl.durationLabel}
                      </p>
                    </div>
                  </div>
                  <Play className="h-4 w-4 shrink-0 text-[#36C9E8]" />
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Communities & Activity History */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="lg:col-span-5">
          <h2 className="mb-4 font-display text-xl font-semibold text-white">
            Joined Communities
          </h2>
          <div className="space-y-3">
            {joinedCommunities.length === 0 ? (
              <p className="rounded-2xl border border-white/8 bg-[#161727] p-5 text-sm text-[#A5A8B8]">
                You have not joined any communities yet.
              </p>
            ) : (
              joinedCommunities.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onNavigate('communities')}
                  className="flex w-full items-center justify-between rounded-2xl border border-white/8 bg-[#161727] p-4 text-left hover:border-white/20"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {c.name}
                    </p>
                    <p className="text-xs text-[#A5A8B8]">
                      {c.category} · {c.memberCount.toLocaleString()} members
                    </p>
                  </div>
                  <span className="text-xs text-[#36C9E8]">Open</span>
                </button>
              ))
            )}
          </div>
        </section>

        <section className="lg:col-span-7">
          <h2 className="mb-4 font-display text-xl font-semibold text-white">
            Activity History
          </h2>
          <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#161727]">
            {activity.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 p-4 text-sm"
              >
                <p className="text-[#A5A8B8]">
                  <span className="font-medium text-white">{item.actor}</span>{' '}
                  {item.action}{' '}
                  <span className="text-[#36C9E8]">{item.target}</span>
                </p>
                <span className="shrink-0 font-mono text-xs tabular-nums text-[#A5A8B8]">
                  {item.timestamp}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
