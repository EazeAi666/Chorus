import { useState } from 'react';
import { Calendar, Play, Radio, Send, Users } from 'lucide-react';
import { ArtworkCover } from '../components/ArtworkCover';
import type { LiveEvent, Track, UserProfile } from '../types/platform';

interface LivePageProps {
  events: LiveEvent[];
  tracks: Track[];
  user: UserProfile;
  onToggleRsvp: (eventId: string) => void;
  onPlayTrack: (track: Track) => void;
}

export function LivePage({
  events,
  tracks,
  user,
  onToggleRsvp,
  onPlayTrack,
}: LivePageProps) {
  const [formatFilter, setFormatFilter] = useState<
    'All' | 'Listening Party' | 'DJ Set' | 'Producer Session'
  >('All');
  const [activeRoomId, setActiveRoomId] = useState<string>(events[0]?.id ?? '');
  const [roomMessages, setRoomMessages] = useState<
    Array<{ id: string; sender: string; text: string }>
  >([
    {
      id: 'rm-1',
      sender: 'Maren Solberg',
      text: 'Welcome into the Oslo timber studio. Filtering the sub-bass bus in two minutes.',
    },
    {
      id: 'rm-2',
      sender: 'Rohan Mehta',
      text: 'Signal sounds crystal clear from London.',
    },
  ]);
  const [roomInput, setRoomInput] = useState('');

  const featuredLive = events[0];
  const filteredEvents = events.filter(
    (e) => formatFilter === 'All' || e.format === formatFilter,
  );
  const activeRoom = events.find((e) => e.id === activeRoomId) ?? featuredLive;
  const activeTrack =
    tracks.find((t) => t.id === activeRoom.featuredTrackId) ?? tracks[0];

  const handleSendRoomChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomInput.trim()) return;
    setRoomMessages((prev) => [
      ...prev,
      { id: `rm-${Date.now()}`, sender: user.name, text: roomInput.trim() },
    ]);
    setRoomInput('');
  };

  return (
    <div className="space-y-8">
      {/* Featured Live Session & Interactive Participation Room */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#161727] lg:col-span-7">
          <div className="relative h-64 sm:h-80">
            <img
              src={featuredLive.coverUrl}
              alt={featuredLive.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10111D] via-[#10111D]/55 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-xs font-medium text-[#36C9E8]">
                {featuredLive.status} · {featuredLive.format} ·{' '}
                <span className="tabular-nums">{featuredLive.attendees}</span> listeners
              </p>
              <h1 className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-3xl">
                {featuredLive.title}
              </h1>
              <p className="mt-1 text-sm text-[#A5A8B8]">
                Hosted by {featuredLive.hostName} ({featuredLive.hostHandle})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-6">
            <p className="max-w-lg text-sm text-[#A5A8B8]">
              {featuredLive.description}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveRoomId(featuredLive.id);
                onPlayTrack(activeTrack);
              }}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white hover:bg-[#a67eff] whitespace-nowrap shrink-0"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Listen & Sync Audio</span>
            </button>
          </div>
        </div>

        {/* Event Participation Interface */}
        <aside className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161727] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <div>
                <p className="text-xs font-medium text-[#36C9E8]">
                  Room Participation
                </p>
                <h2 className="mt-0.5 font-display text-base font-semibold text-white">
                  {activeRoom.title}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-[#A5A8B8]">
                <Users className="h-3.5 w-3.5 text-[#36C9E8]" />
                {activeRoom.attendees}/{activeRoom.capacity}
              </span>
            </div>

            <div className="mt-4 max-h-[220px] space-y-3 overflow-y-auto pr-1">
              {roomMessages.map((m) => (
                <div key={m.id} className="text-sm">
                  <span className="font-medium text-white">{m.sender}: </span>
                  <span className="text-[#A5A8B8]">{m.text}</span>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendRoomChat} className="mt-4 border-t border-white/8 pt-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={roomInput}
                onChange={(e) => setRoomInput(e.target.value)}
                placeholder="Say something to the room..."
                aria-label="Live room chat message"
                className="h-10 flex-1 rounded-xl border border-white/12 bg-[#10111D] px-3.5 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!roomInput.trim()}
                aria-label="Send live message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#36C9E8] text-[#10111D] hover:bg-[#5cd5ef] disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </aside>
      </section>

      {/* Upcoming Listening Parties & DJ Events */}
      <section aria-labelledby="live-schedule-heading">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2
            id="live-schedule-heading"
            className="font-display text-xl font-semibold text-white"
          >
            Upcoming Sessions & DJ Events
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {(
              ['All', 'Listening Party', 'DJ Set', 'Producer Session'] as const
            ).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormatFilter(fmt)}
                className={`h-9 rounded-xl px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  formatFilter === fmt
                    ? 'bg-[#9668FF] text-white'
                    : 'border border-white/10 bg-[#161727] text-[#A5A8B8] hover:text-white'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredEvents.map((event) => {
            const rsvped = user.rsvpedEventIds.includes(event.id);
            const eventTrack =
              tracks.find((t) => t.id === event.featuredTrackId) ?? tracks[0];
            return (
              <div
                key={event.id}
                className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#161727] p-5"
              >
                <div className="flex items-start gap-4">
                  <ArtworkCover
                    src={event.coverUrl}
                    alt={event.title}
                    variant={event.artworkVariant}
                    size="md"
                    className="h-16 w-16 shrink-0 rounded-xl border border-white/10"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#36C9E8]">
                      <Radio className="h-3.5 w-3.5" />
                      <span>{event.format}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.genre}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {event.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A5A8B8]">
                      {event.hostName} ·{' '}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {event.scheduleLabel}
                      </span>
                    </p>
                    <p className="mt-2 text-sm text-[#A5A8B8]">
                      {event.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                  <span className="font-mono text-xs tabular-nums text-[#A5A8B8]">
                    {event.attendees} attending
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveRoomId(event.id);
                        onPlayTrack(eventTrack);
                      }}
                      className="h-9 rounded-xl border border-white/12 bg-white/5 px-3.5 text-xs font-medium text-white hover:bg-white/10"
                    >
                      Preview Audio
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleRsvp(event.id)}
                      className={`h-9 rounded-xl px-4 text-xs font-medium transition-colors ${
                        rsvped
                          ? 'border border-[#36C9E8]/50 bg-[#36C9E8]/10 text-[#36C9E8]'
                          : 'bg-[#9668FF] text-white hover:bg-[#a67eff]'
                      }`}
                    >
                      {rsvped ? 'Attending' : 'Reserve Spot'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
