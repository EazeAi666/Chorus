import { useState } from 'react';
import { ExternalLink, Play, Search, Video } from 'lucide-react';
import { MOCK_YOUTUBE_VIDEOS } from '../data/mockData';
import type { YouTubeVideoItem } from '../types/platform';

export function MusicVideosPage() {
  const [videos] = useState<YouTubeVideoItem[]>(MOCK_YOUTUBE_VIDEOS);
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideoItem>(MOCK_YOUTUBE_VIDEOS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<'All' | 'Africa' | 'Global'>('All');

  const filtered = videos.filter((v) => {
    const matchRegion = selectedRegion === 'All' || v.region === selectedRegion;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      v.title.toLowerCase().includes(q) ||
      v.channelTitle.toLowerCase().includes(q) ||
      v.genre.toLowerCase().includes(q);
    return matchRegion && matchQuery;
  });

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#29204D] via-[#161727] to-[#10111D] p-6 sm:p-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
            <Video className="h-3.5 w-3.5" />
            <span>YouTube Data API & IFrame Embed Integration</span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">
            Music Videos & Channel Discovery
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A5A8B8]">
            Explore official music videos from African and global creators through compliant embedded YouTube players. YouTube is utilized strictly for video discovery and embedded playback, retaining all original YouTube branding, controls, and advertisements.
          </p>
        </div>
      </section>

      {/* Embedded Player Section */}
      {selectedVideo && (
        <section aria-label="Official YouTube video player" className="overflow-hidden rounded-2xl border border-white/10 bg-[#161727]">
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${selectedVideo.videoId}?enablejsapi=1&origin=${window.location.origin}`}
              title={selectedVideo.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#36C9E8]">
                <span>{selectedVideo.channelTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedVideo.genre}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[#A5A8B8]">{selectedVideo.viewsLabel}</span>
              </div>
              <h2 className="mt-1.5 font-display text-lg font-semibold text-white">
                {selectedVideo.title}
              </h2>
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${selectedVideo.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 text-xs font-medium text-white hover:bg-white/10"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      )}

      {/* Search & Grid */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-[#A5A8B8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search music videos, channels, or genres..."
              aria-label="Search music videos"
              className="h-11 w-full rounded-xl border border-white/12 bg-[#161727] pl-11 pr-4 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            {(['All', 'Africa', 'Global'] as const).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setSelectedRegion(reg)}
                className={`h-11 rounded-xl px-4 text-xs font-medium transition-colors ${
                  selectedRegion === reg
                    ? 'bg-[#9668FF] text-white'
                    : 'border border-white/10 bg-[#161727] text-[#A5A8B8] hover:text-white'
                }`}
              >
                {reg} Videos
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((vid) => {
            const isSelected = selectedVideo.id === vid.id;
            return (
              <div
                key={vid.id}
                onClick={() => setSelectedVideo(vid)}
                className={`group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border bg-[#161727] transition-all hover:border-[#36C9E8]/60 ${
                  isSelected ? 'border-[#36C9E8] ring-1 ring-[#36C9E8]' : 'border-white/8'
                }`}
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-black/40">
                    <img
                      src={vid.thumbnailUrl}
                      alt={vid.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
                    <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#9668FF] text-white shadow-md">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-medium text-[#36C9E8]">
                      {vid.channelTitle} · {vid.region}
                    </p>
                    <h3 className="mt-1 line-clamp-2 font-display text-sm font-semibold text-white">
                      {vid.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/6 px-4 py-3 text-xs text-[#A5A8B8]">
                  <span>{vid.publishedAt}</span>
                  <span className="font-mono tabular-nums">{vid.viewsLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
