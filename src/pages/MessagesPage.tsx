import { useState } from 'react';
import { ArrowLeft, Disc3, Play, Send, Users } from 'lucide-react';
import type { Conversation, Track } from '../types/platform';

interface MessagesPageProps {
  conversations: Conversation[];
  tracks: Track[];
  currentTrack: Track;
  onSelectConversation: (conversationId: string) => void;
  onSendMessage: (
    conversationId: string,
    text: string,
    attachedTrackId?: string,
  ) => void;
  onPlayTrack: (track: Track) => void;
}

export function MessagesPage({
  conversations,
  tracks,
  currentTrack,
  onSelectConversation,
  onSendMessage,
  onPlayTrack,
}: MessagesPageProps) {
  const [activeId, setActiveId] = useState<string>(conversations[0]?.id ?? '');
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'direct' | 'group'>('all');
  const [composerText, setComposerText] = useState('');
  const [attachCurrentTrack, setAttachCurrentTrack] = useState(false);

  const visibleConversations = conversations.filter((c) =>
    filterType === 'all' ? true : c.type === filterType,
  );

  const activeConversation =
    visibleConversations.find((c) => c.id === activeId) ??
    visibleConversations[0] ??
    conversations[0];

  const handleFilterChange = (type: 'all' | 'direct' | 'group') => {
    setFilterType(type);
    const filtered = conversations.filter((c) =>
      type === 'all' ? true : c.type === type,
    );
    if (filtered.length > 0 && !filtered.some((c) => c.id === activeId)) {
      setActiveId(filtered[0].id);
    }
  };

  const handleOpenThread = (id: string) => {
    setActiveId(id);
    setMobileShowThread(true);
    onSelectConversation(id);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !composerText.trim()) return;
    onSendMessage(
      activeConversation.id,
      composerText.trim(),
      attachCurrentTrack ? currentTrack.id : undefined,
    );
    setComposerText('');
    setAttachCurrentTrack(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-white">
          Messages & Group Chats
        </h1>
        <p className="mt-1 text-sm text-[#A5A8B8]">
          Direct artist threads and shared listening circle conversations.
        </p>
      </div>

      <div className="grid min-h-[540px] grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#161727] lg:grid-cols-12">
        {/* Conversation List */}
        <section
          aria-label="Conversations"
          className={`border-b border-white/8 lg:col-span-4 lg:border-b-0 lg:border-r ${
            mobileShowThread ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="flex items-center gap-1.5 border-b border-white/8 p-3">
            {([
              { id: 'all', label: 'All' },
              { id: 'direct', label: 'Direct' },
              { id: 'group', label: 'Groups' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`h-8 flex-1 rounded-lg text-xs font-medium transition-colors ${
                  filterType === tab.id
                    ? 'bg-[#29204D] text-white'
                    : 'text-[#A5A8B8] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="divide-y divide-white/6">
            {visibleConversations.map((conv) => {
              const isSelected = activeConversation?.id === conv.id;
              const lastMsg = conv.messages[conv.messages.length - 1];
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => handleOpenThread(conv.id)}
                  className={`flex w-full items-start justify-between gap-3 p-4 text-left transition-colors ${
                    isSelected ? 'bg-[#29204D]/50' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#29204D] text-xs font-semibold text-[#36C9E8]">
                      {conv.type === 'group' ? (
                        <Users className="h-4 w-4" />
                      ) : (
                        conv.title
                          .split(' ')
                          .map((p) => p[0])
                          .join('')
                          .slice(0, 2)
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {conv.title}
                      </p>
                      <p className="truncate text-xs text-[#A5A8B8]">
                        {lastMsg ? lastMsg.text : conv.participantsLabel}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="font-mono text-[11px] tabular-nums text-[#A5A8B8]">
                      {conv.lastActive}
                    </span>
                    {conv.unreadCount > 0 && (
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-[#36C9E8]">
                        {conv.unreadCount} new
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Chat Window */}
        {activeConversation && (
          <section
            aria-label={`Conversation with ${activeConversation.title}`}
            className={`flex flex-col justify-between lg:col-span-8 ${
              mobileShowThread ? 'flex' : 'hidden lg:flex'
            }`}
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-white/8 px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileShowThread(false)}
                  aria-label="Back to conversation list"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[#A5A8B8] hover:bg-white/5 hover:text-white lg:hidden"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div>
                  <h2 className="font-display text-base font-semibold text-white">
                    {activeConversation.title}
                  </h2>
                  <p className="text-xs text-[#A5A8B8]">
                    {activeConversation.participantsLabel}
                  </p>
                </div>
              </div>
              <span className="text-xs text-[#36C9E8]">
                {activeConversation.type === 'group' ? 'Group Channel' : 'Direct Thread'}
              </span>
            </div>

            {/* Message History */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
              {activeConversation.messages.map((msg) => {
                const attachedTrack = msg.attachedTrackId
                  ? tracks.find((t) => t.id === msg.attachedTrackId)
                  : undefined;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.isSelf ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-2 text-[11px] text-[#A5A8B8]">
                      <span className="font-medium text-white">
                        {msg.senderName}
                      </span>
                      <span className="font-mono tabular-nums">{msg.timestamp}</span>
                    </div>
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
                        msg.isSelf
                          ? 'bg-[#29204D] text-white border border-[#9668FF]/40'
                          : 'bg-[#10111D] text-white border border-white/8'
                      }`}
                    >
                      <p>{msg.text}</p>
                      {attachedTrack && (
                        <button
                          type="button"
                          onClick={() => onPlayTrack(attachedTrack)}
                          className="mt-3 flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#161727] p-2.5 text-left transition-colors hover:border-[#36C9E8]/50"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <Disc3 className="h-4 w-4 shrink-0 text-[#36C9E8]" />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-white">
                                {attachedTrack.title}
                              </p>
                              <p className="truncate text-[11px] text-[#A5A8B8]">
                                {attachedTrack.artistName}
                              </p>
                            </div>
                          </div>
                          <Play className="h-3.5 w-3.5 shrink-0 text-[#36C9E8]" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSend}
              className="border-t border-white/8 bg-[#131424] p-4"
            >
              <div className="mb-2.5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setAttachCurrentTrack((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    attachCurrentTrack
                      ? 'bg-[#36C9E8]/15 text-[#36C9E8]'
                      : 'text-[#A5A8B8] hover:text-white'
                  }`}
                >
                  <Disc3 className="h-3.5 w-3.5" />
                  <span>
                    {attachCurrentTrack
                      ? `Attached: ${currentTrack.title}`
                      : `Attach "${currentTrack.title}"`}
                  </span>
                </button>
              </div>
              <div className="flex gap-2.5">
                <input
                  type="text"
                  value={composerText}
                  onChange={(e) => setComposerText(e.target.value)}
                  placeholder={`Message ${activeConversation.title}...`}
                  aria-label="Message composer"
                  className="h-11 flex-1 rounded-xl border border-white/12 bg-[#10111D] px-4 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!composerText.trim()}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white transition-colors hover:bg-[#a67eff] disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>
            </form>
          </section>
        )}
      </div>
    </div>
  );
}
