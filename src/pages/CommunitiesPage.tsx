import { useState } from 'react';
import { Lock, Send, Users } from 'lucide-react';
import { ArtworkCover } from '../components/ArtworkCover';
import type { Community, UserProfile } from '../types/platform';

interface CommunitiesPageProps {
  communities: Community[];
  user: UserProfile;
  onToggleJoinCommunity: (communityId: string) => void;
  onAddCommunityPost: (communityId: string, content: string) => void;
}

export function CommunitiesPage({
  communities,
  user,
  onToggleJoinCommunity,
  onAddCommunityPost,
}: CommunitiesPageProps) {
  const [filterMode, setFilterMode] = useState<'All' | 'Joined' | 'Public' | 'Private'>('All');
  const [selectedId, setSelectedId] = useState<string>(communities[0]?.id ?? '');
  const [noteInput, setNoteInput] = useState('');

  const filtered = communities.filter((c) => {
    if (filterMode === 'Joined') return user.joinedCommunityIds.includes(c.id);
    if (filterMode === 'Public') return c.privacy === 'Public';
    if (filterMode === 'Private') return c.privacy === 'Private';
    return true;
  });

  const activeCommunity =
    communities.find((c) => c.id === selectedId) ?? filtered[0] ?? communities[0];

  const isJoinedActive = activeCommunity
    ? user.joinedCommunityIds.includes(activeCommunity.id)
    : false;

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCommunity || !noteInput.trim()) return;
    onAddCommunityPost(activeCommunity.id, noteInput.trim());
    setNoteInput('');
  };

  return (
    <div className="space-y-8">
      {/* Header & Filter Controls */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-semibold text-white">
            Sound Communities
          </h1>
          <p className="mt-1 text-sm text-[#A5A8B8]">
            Join public listening circles or private stem-sharing rooms.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Joined', 'Public', 'Private'] as const).map((tab) => {
            const active = filterMode === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterMode(tab)}
                className={`h-9 rounded-xl px-4 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#9668FF] text-white'
                    : 'border border-white/10 bg-[#161727] text-[#A5A8B8] hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Community Cards + Selected Community Interaction View */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/8 bg-[#161727] p-8 text-center">
              <p className="font-display text-base font-semibold text-white">
                No communities in this view
              </p>
              <p className="mt-1 text-sm text-[#A5A8B8]">
                Switch to All to explore available circles.
              </p>
            </div>
          ) : (
            filtered.map((community) => {
              const joined = user.joinedCommunityIds.includes(community.id);
              const isSelected = activeCommunity?.id === community.id;
              return (
                <div
                  key={community.id}
                  className={`rounded-2xl border p-5 transition-colors ${
                    isSelected
                      ? 'border-[#9668FF]/60 bg-[#29204D]/35'
                      : 'border-white/8 bg-[#161727] hover:border-white/20'
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <ArtworkCover
                        alt={community.name}
                        variant={community.artworkVariant}
                        size="md"
                        className="h-14 w-14 shrink-0 rounded-xl border border-white/10"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#A5A8B8]">
                          <span>{community.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            {community.privacy === 'Private' && (
                              <Lock className="h-3 w-3 text-[#9668FF]" />
                            )}
                            {community.privacy}
                          </span>
                        </div>
                        <h2 className="mt-1 font-display text-lg font-semibold text-white">
                          {community.name}
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-[#A5A8B8]">
                          {community.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                      <button
                        type="button"
                        onClick={() => onToggleJoinCommunity(community.id)}
                        className={`h-9 rounded-xl px-4 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          joined
                            ? 'border border-[#36C9E8]/50 bg-[#36C9E8]/10 text-[#36C9E8]'
                            : 'bg-[#9668FF] text-white hover:bg-[#a67eff]'
                        }`}
                      >
                        {joined ? 'Leave' : 'Join'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedId(community.id)}
                        className="h-9 rounded-xl border border-white/10 bg-white/5 px-3.5 text-xs font-medium text-white hover:bg-white/10 whitespace-nowrap shrink-0"
                      >
                        View Feed
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-4 border-t border-white/8 pt-3 text-xs tabular-nums text-[#A5A8B8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#36C9E8]" />
                      {community.memberCount.toLocaleString()} members
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{community.activeNow} active now</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Community Feed & Note Composer */}
        {activeCommunity && (
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-white/10 bg-[#161727] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 border-b border-white/8 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#36C9E8]">
                    Community Feed · {activeCommunity.privacy}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-white">
                    {activeCommunity.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleJoinCommunity(activeCommunity.id)}
                  className={`h-8 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isJoinedActive
                      ? 'bg-[#29204D] text-[#36C9E8]'
                      : 'bg-[#9668FF] text-white hover:bg-[#a67eff]'
                  }`}
                >
                  {isJoinedActive ? 'Joined' : 'Join Circle'}
                </button>
              </div>

              <div className="mt-4 max-h-[340px] space-y-4 overflow-y-auto pr-1">
                {activeCommunity.recentPosts.map((post) => (
                  <div
                    key={post.id}
                    className="border-b border-white/6 pb-3 last:border-none"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-white">
                        {post.author}{' '}
                        <span className="font-normal text-[#A5A8B8]">
                          {post.authorHandle}
                        </span>
                      </span>
                      <span className="font-mono tabular-nums text-[#A5A8B8]">
                        {post.timestamp}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A5A8B8]">
                      {post.content}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmitNote} className="mt-5 border-t border-white/8 pt-4">
                <label htmlFor="community-note" className="sr-only">
                  Post a note to {activeCommunity.name}
                </label>
                <div className="flex gap-2">
                  <input
                    id="community-note"
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder={
                      isJoinedActive
                        ? 'Share a note with this community...'
                        : 'Join to share a sample note...'
                    }
                    className="h-10 flex-1 rounded-xl border border-white/12 bg-[#10111D] px-3.5 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!noteInput.trim()}
                    aria-label="Post community note"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9668FF] text-white transition-colors hover:bg-[#a67eff] disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
