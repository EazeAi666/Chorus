import { ArrowRight, Gamepad2, Heart, Play, Radio, Users } from 'lucide-react';
import { ArtworkCover } from '../components/ArtworkCover';
import { formatTime } from '../components/PersistentPlayer';
import { GENERATED_ASSETS } from '../data/mockData';
import type {
  ActivityItem,
  Artist,
  Community,
  LiveEvent,
  PageId,
  Track,
  UserProfile,
} from '../types/platform';

interface HomePageProps {
  user: UserProfile;
  tracks: Track[];
  artists: Artist[];
  communities: Community[];
  liveEvents: LiveEvent[];
  activity: ActivityItem[];
  currentTrackId: string;
  isPlaying: boolean;
  onPlayTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
  onToggleJoinCommunity: (communityId: string) => void;
  onToggleFollowArtist: (artistId: string) => void;
  onNavigate: (page: PageId) => void;
}

export function HomePage({
  user,
  tracks,
  artists,
  communities,
  liveEvents,
  activity,
  currentTrackId,
  isPlaying,
  onPlayTrack,
  onToggleFavorite,
  onToggleJoinCommunity,
  onToggleFollowArtist,
  onNavigate,
}: HomePageProps) {
  const featuredLive = liveEvents[0];
  const recommendedTracks = tracks.slice(0, 4);
  const trendingArtists = artists.slice(0, 3);
  const popularCommunities = communities.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Welcome & Featured Anchor */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#171828]">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#36C9E8]">
                CHORUS · ONE PLATFORM. EVERY VOICE.
              </p>
              <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                Bringing people together through music, entertainment and community.
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A5A8B8] sm:text-base">
                Welcome back, {user.name} ({user.points.toLocaleString()} pts). Explore curated soundscapes, live listening rooms, and independent creator communities.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('live')}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white transition-colors hover:bg-[#a67eff] whitespace-nowrap shrink-0"
              >
                <Radio className="h-4 w-4" />
                <span>Join Live Room</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative min-h-[220px] lg:col-span-5">
            <img
              src={GENERATED_ASSETS.heroLiveSession}
              alt="Evening modular synth listening room"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10111D]/90 via-[#10111D]/35 to-transparent lg:bg-gradient-to-r lg:from-[#171828] lg:via-[#171828]/30 lg:to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6">
              <p className="text-xs font-medium text-[#36C9E8]">
                {featuredLive.status} · {featuredLive.attendees} listening
              </p>
              <p className="mt-1 font-display text-base font-semibold text-white">
                {featuredLive.title}
              </p>
              <p className="text-xs text-[#A5A8B8]">
                Hosted by {featuredLive.hostName}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Music */}
      <section aria-labelledby="home-recommended-heading">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2
            id="home-recommended-heading"
            className="font-display text-xl font-semibold text-white"
          >
            Recommended Music
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('music')}
            className="text-sm font-medium text-[#36C9E8] transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            Open Music
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {recommendedTracks.map((track) => {
            const active = track.id === currentTrackId;
            const fav = user.favoriteTrackIds.includes(track.id);
            return (
              <div
                key={track.id}
                className={`group flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                  active
                    ? 'border-[#9668FF]/60 bg-[#29204D]/45'
                    : 'border-white/8 bg-[#161727] hover:border-white/18'
                }`}
              >
                <div>
                  <div className="relative overflow-hidden rounded-xl">
                    <ArtworkCover
                      src={track.artworkUrl}
                      alt={track.title}
                      variant={track.artworkVariant}
                      size="lg"
                      className="aspect-square w-full rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => onPlayTrack(track)}
                      aria-label={`Play ${track.title}`}
                      className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#9668FF] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#a67eff]"
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-semibold text-white">
                        {track.title}
                      </h3>
                      <p className="truncate text-sm text-[#A5A8B8]">
                        {track.artistName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(track.id)}
                      aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        fav
                          ? 'text-[#36C9E8] hover:bg-white/5'
                          : 'text-[#A5A8B8] hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Heart
                        className="h-4 w-4"
                        fill={fav ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/6 pt-3 text-xs text-[#A5A8B8]">
                  <span className="truncate">{track.genre}</span>
                  <span className="font-mono tabular-nums">
                    {active && isPlaying ? 'Playing' : formatTime(track.durationSec)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trending Artists & Popular Communities */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="lg:col-span-5" aria-labelledby="home-artists-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2
              id="home-artists-heading"
              className="font-display text-xl font-semibold text-white"
            >
              Trending Artists
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className="text-sm font-medium text-[#36C9E8] hover:text-white whitespace-nowrap shrink-0"
            >
              See All
            </button>
          </div>

          <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#161727]">
            {trendingArtists.map((artist) => {
              const following = user.followedArtistIds.includes(artist.id);
              return (
                <div
                  key={artist.id}
                  className="flex items-center justify-between gap-3 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    {artist.avatarUrl ? (
                      <img
                        src={artist.avatarUrl}
                        alt={artist.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 shrink-0 rounded-full object-cover border border-white/15"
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
                        {artist.specialty} ·{' '}
                        <span className="tabular-nums">
                          {(artist.followers / 1000).toFixed(1)}k
                        </span>{' '}
                        followers
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleFollowArtist(artist.id)}
                    className={`h-9 rounded-xl px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      following
                        ? 'border border-[#36C9E8]/50 bg-[#36C9E8]/10 text-[#36C9E8]'
                        : 'border border-white/12 bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {following ? 'Following' : 'Follow'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-7" aria-labelledby="home-communities-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2
              id="home-communities-heading"
              className="font-display text-xl font-semibold text-white"
            >
              Popular Communities
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('communities')}
              className="text-sm font-medium text-[#36C9E8] hover:text-white whitespace-nowrap shrink-0"
            >
              Browse All
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {popularCommunities.map((community) => {
              const joined = user.joinedCommunityIds.includes(community.id);
              return (
                <div
                  key={community.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#161727] p-4"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#A5A8B8]">
                      <span>{community.category}</span>
                      <span>{community.privacy}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-white">
                      {community.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A5A8B8]">
                      {community.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
                    <span className="flex items-center gap-1.5 text-xs tabular-nums text-[#A5A8B8]">
                      <Users className="h-3.5 w-3.5" />
                      {community.memberCount.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleJoinCommunity(community.id)}
                      className={`h-8 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        joined
                          ? 'bg-[#29204D] text-[#36C9E8]'
                          : 'bg-[#9668FF] text-white hover:bg-[#a67eff]'
                      }`}
                    >
                      {joined ? 'Joined' : 'Join'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Platform Activity & Featured Games / Events */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="lg:col-span-6" aria-labelledby="home-activity-heading">
          <h2
            id="home-activity-heading"
            className="mb-4 font-display text-xl font-semibold text-white"
          >
            Recent Platform Activity
          </h2>
          <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#161727]">
            {activity.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.pageTarget)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-white/[0.03]"
              >
                <div className="min-w-0">
                  <p className="text-sm text-[#A5A8B8]">
                    <span className="font-medium text-white">{item.actor}</span>{' '}
                    {item.action}{' '}
                    <span className="font-medium text-[#36C9E8]">{item.target}</span>
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-[#A5A8B8]">
                  {item.timestamp}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6" aria-labelledby="home-featured-heading">
          <h2
            id="home-featured-heading"
            className="mb-4 font-display text-xl font-semibold text-white"
          >
            Featured Games & Live Events
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#161727] p-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#9668FF]">
                  <Gamepad2 className="h-4 w-4" />
                  <span>Weekly Challenge</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  Sound & Song Quiz
                </h3>
                <p className="mt-1.5 text-sm text-[#A5A8B8]">
                  Identify synthesized stems and beatmakers trivia to climb the community leaderboard.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('games')}
                className="mt-5 h-10 w-full rounded-xl bg-[#29204D] text-sm font-medium text-white transition-colors hover:bg-[#372b66]"
              >
                Play Challenge
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#161727] p-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#36C9E8]">
                  <Radio className="h-4 w-4" />
                  <span>{liveEvents[1].scheduleLabel}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {liveEvents[1].title}
                </h3>
                <p className="mt-1.5 text-sm text-[#A5A8B8]">
                  {liveEvents[1].format} with {liveEvents[1].hostName} ·{' '}
                  <span className="tabular-nums">{liveEvents[1].attendees}</span> attending.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('live')}
                className="mt-5 h-10 w-full rounded-xl border border-white/12 bg-white/5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                View Schedule
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
