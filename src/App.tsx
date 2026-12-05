/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { PersistentPlayer } from './components/PersistentPlayer';
import {
  INITIAL_USER_PROFILE,
  MOCK_ACHIEVEMENTS,
  MOCK_ACTIVITY,
  MOCK_ARTISTS,
  MOCK_COMMUNITIES,
  MOCK_CONVERSATIONS,
  MOCK_LEADERBOARD,
  MOCK_LIVE_EVENTS,
  MOCK_PLAYLISTS,
  MOCK_QUIZ_QUESTIONS,
  MOCK_TRACKS,
} from './data/mockData';
import { AfricanMusicPage } from './pages/AfricanMusicPage';
import { CatalogueArchitecturePage } from './pages/CatalogueArchitecturePage';
import { CommunitiesPage } from './pages/CommunitiesPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { GamesPage } from './pages/GamesPage';
import { GlobalMusicPage } from './pages/GlobalMusicPage';
import { HomePage } from './pages/HomePage';
import { LivePage } from './pages/LivePage';
import { MessagesPage } from './pages/MessagesPage';
import { MusicPage } from './pages/MusicPage';
import { MusicVideosPage } from './pages/MusicVideosPage';
import { ProfilePage } from './pages/ProfilePage';
import { RadioPage } from './pages/RadioPage';
import type {
  ActivityItem,
  Artist,
  Community,
  Conversation,
  LiveEvent,
  PageId,
  Track,
  UserProfile,
} from './types/platform';
import { synthAudioEngine } from './utils/audioEngine';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  // Prototype state initialized from client-side mock data
  const [user, setUser] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [artists, setArtists] = useState<Artist[]>(MOCK_ARTISTS);
  const [communities, setCommunities] = useState<Community[]>(MOCK_COMMUNITIES);
  const [conversations, setConversations] = useState<Conversation[]>(
    MOCK_CONVERSATIONS,
  );
  const [liveEvents, setLiveEvents] = useState<LiveEvent[]>(MOCK_LIVE_EVENTS);
  const [activity, setActivity] = useState<ActivityItem[]>(MOCK_ACTIVITY);

  // Discover search & genre state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Music player state
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);

  const currentTrack = MOCK_TRACKS[currentTrackIndex] ?? MOCK_TRACKS[0];

  // Sync audio volume with Web Audio synthesizer
  useEffect(() => {
    synthAudioEngine.setVolume(volume, isMuted);
  }, [volume, isMuted]);

  // Playback progress timer + auto-next
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgressSec((prev) => {
        if (prev + 1 >= currentTrack.durationSec) {
          const nextIdx = (currentTrackIndex + 1) % MOCK_TRACKS.length;
          const nextTrack = MOCK_TRACKS[nextIdx];
          setCurrentTrackIndex(nextIdx);
          synthAudioEngine.startTrack(nextTrack);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack.durationSec, currentTrackIndex]);

  // Stop audio on unmount
  useEffect(() => {
    return () => synthAudioEngine.stop();
  }, []);

  const recordActivity = (
    action: string,
    target: string,
    pageTarget: PageId,
  ) => {
    setActivity((prev) => [
      {
        id: `act-${Date.now()}`,
        actor: user.name,
        action,
        target,
        timestamp: 'Just now',
        pageTarget,
      },
      ...prev.slice(0, 9),
    ]);
  };

  const handlePlayTrack = (track: Track) => {
    const idx = MOCK_TRACKS.findIndex((t) => t.id === track.id);
    if (idx !== -1) {
      setCurrentTrackIndex(idx);
    }
    setProgressSec(0);
    setIsPlaying(true);
    synthAudioEngine.startTrack(track);

    setUser((prev) => ({
      ...prev,
      recentlyPlayedIds: [
        track.id,
        ...prev.recentlyPlayedIds.filter((id) => id !== track.id),
      ].slice(0, 8),
    }));
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      synthAudioEngine.stop();
    } else {
      setIsPlaying(true);
      synthAudioEngine.startTrack(currentTrack);
    }
  };

  const handlePreviousTrack = () => {
    const prevIdx =
      (currentTrackIndex - 1 + MOCK_TRACKS.length) % MOCK_TRACKS.length;
    const prevTrack = MOCK_TRACKS[prevIdx];
    setCurrentTrackIndex(prevIdx);
    setProgressSec(0);
    if (isPlaying) {
      synthAudioEngine.startTrack(prevTrack);
    }
  };

  const handleNextTrack = () => {
    const nextIdx = (currentTrackIndex + 1) % MOCK_TRACKS.length;
    const nextTrack = MOCK_TRACKS[nextIdx];
    setCurrentTrackIndex(nextIdx);
    setProgressSec(0);
    if (isPlaying) {
      synthAudioEngine.startTrack(nextTrack);
    }
  };

  const handleToggleFavorite = (trackId: string) => {
    const track = MOCK_TRACKS.find((t) => t.id === trackId);
    setUser((prev) => {
      const exists = prev.favoriteTrackIds.includes(trackId);
      const nextFavs = exists
        ? prev.favoriteTrackIds.filter((id) => id !== trackId)
        : [trackId, ...prev.favoriteTrackIds];
      return { ...prev, favoriteTrackIds: nextFavs };
    });
    if (track && !user.favoriteTrackIds.includes(trackId)) {
      recordActivity('saved to favorites', track.title, 'profile');
    }
  };

  const handleToggleFollowArtist = (artistId: string) => {
    const alreadyFollowing = user.followedArtistIds.includes(artistId);
    setUser((prev) => ({
      ...prev,
      following: alreadyFollowing
        ? Math.max(0, prev.following - 1)
        : prev.following + 1,
      followedArtistIds: alreadyFollowing
        ? prev.followedArtistIds.filter((id) => id !== artistId)
        : [...prev.followedArtistIds, artistId],
    }));
    setArtists((prev) =>
      prev.map((a) =>
        a.id === artistId
          ? {
              ...a,
              followers: alreadyFollowing ? a.followers - 1 : a.followers + 1,
            }
          : a,
      ),
    );
  };

  const handleToggleJoinCommunity = (communityId: string) => {
    const alreadyJoined = user.joinedCommunityIds.includes(communityId);
    const targetCommunity = communities.find((c) => c.id === communityId);
    setUser((prev) => ({
      ...prev,
      joinedCommunityIds: alreadyJoined
        ? prev.joinedCommunityIds.filter((id) => id !== communityId)
        : [...prev.joinedCommunityIds, communityId],
    }));
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === communityId
          ? {
              ...c,
              memberCount: alreadyJoined
                ? c.memberCount - 1
                : c.memberCount + 1,
            }
          : c,
      ),
    );
    if (targetCommunity && !alreadyJoined) {
      recordActivity('joined community', targetCommunity.name, 'communities');
    }
  };

  const handleAddCommunityPost = (communityId: string, content: string) => {
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === communityId
          ? {
              ...c,
              recentPosts: [
                {
                  id: `post-${Date.now()}`,
                  author: user.name,
                  authorHandle: user.username,
                  timestamp: 'Just now',
                  content,
                  likes: 0,
                },
                ...c.recentPosts,
              ],
            }
          : c,
      ),
    );
  };

  const handleSelectConversation = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, unreadCount: 0 } : c)),
    );
  };

  const handleSendMessage = (
    conversationId: string,
    text: string,
    attachedTrackId?: string,
  ) => {
    const now = new Date();
    const timestamp = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              lastActive: 'Just now',
              unreadCount: 0,
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  senderName: 'You',
                  senderHandle: user.username,
                  isSelf: true,
                  timestamp,
                  text,
                  attachedTrackId,
                },
              ],
            }
          : c,
      ),
    );
  };

  const handleAwardPoints = (delta: number) => {
    setUser((prev) => ({ ...prev, points: prev.points + delta }));
    recordActivity('earned quiz points in', 'Music Games', 'games');
  };

  const handleToggleRsvp = (eventId: string) => {
    const alreadyRsvped = user.rsvpedEventIds.includes(eventId);
    const targetEvent = liveEvents.find((e) => e.id === eventId);
    setUser((prev) => ({
      ...prev,
      rsvpedEventIds: alreadyRsvped
        ? prev.rsvpedEventIds.filter((id) => id !== eventId)
        : [...prev.rsvpedEventIds, eventId],
    }));
    setLiveEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId
          ? {
              ...ev,
              attendees: alreadyRsvped ? ev.attendees - 1 : ev.attendees + 1,
            }
          : ev,
      ),
    );
    if (targetEvent && !alreadyRsvped) {
      recordActivity('reserved a spot for', targetEvent.title, 'live');
    }
  };

  const unreadMessages = useMemo(
    () => conversations.reduce((sum, c) => sum + c.unreadCount, 0),
    [conversations],
  );

  const liveLeaderboard = useMemo(() => {
    const updated = MOCK_LEADERBOARD.map((entry) =>
      entry.isCurrentUser ? { ...entry, points: user.points } : entry,
    ).sort((a, b) => b.points - a.points);
    return updated.map((entry, idx) => ({ ...entry, rank: idx + 1 }));
  }, [user.points]);

  return (
    <>
      <AppShell
        activePage={activePage}
        onNavigate={setActivePage}
        user={user}
        unreadMessages={unreadMessages}
        onQuickSearch={(q) => setSearchQuery(q)}
      >
        {activePage === 'home' && (
          <HomePage
            user={user}
            tracks={MOCK_TRACKS}
            artists={artists}
            communities={communities}
            liveEvents={liveEvents}
            activity={activity}
            currentTrackId={currentTrack.id}
            isPlaying={isPlaying}
            onPlayTrack={handlePlayTrack}
            onToggleFavorite={handleToggleFavorite}
            onToggleJoinCommunity={handleToggleJoinCommunity}
            onToggleFollowArtist={handleToggleFollowArtist}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'african-music' && (
          <AfricanMusicPage
            tracks={MOCK_TRACKS}
            user={user}
            currentTrackId={currentTrack.id}
            isPlaying={isPlaying}
            onPlayTrack={handlePlayTrack}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activePage === 'global-music' && (
          <GlobalMusicPage
            tracks={MOCK_TRACKS}
            user={user}
            currentTrackId={currentTrack.id}
            isPlaying={isPlaying}
            onPlayTrack={handlePlayTrack}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activePage === 'radio' && <RadioPage />}

        {activePage === 'videos' && <MusicVideosPage />}

        {activePage === 'catalogue' && <CatalogueArchitecturePage />}

        {activePage === 'discover' && (
          <DiscoverPage
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            tracks={MOCK_TRACKS}
            artists={artists}
            communities={communities}
            user={user}
            currentTrackId={currentTrack.id}
            onPlayTrack={handlePlayTrack}
            onToggleFavorite={handleToggleFavorite}
            onToggleFollowArtist={handleToggleFollowArtist}
            onToggleJoinCommunity={handleToggleJoinCommunity}
          />
        )}

        {activePage === 'music' && (
          <MusicPage
            tracks={MOCK_TRACKS}
            playlists={MOCK_PLAYLISTS}
            artists={artists}
            user={user}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            progressSec={progressSec}
            onPlayTrack={handlePlayTrack}
            onTogglePlay={handleTogglePlay}
            onPrevious={handlePreviousTrack}
            onNext={handleNextTrack}
            onToggleFavorite={handleToggleFavorite}
            onToggleFollowArtist={handleToggleFollowArtist}
          />
        )}

        {activePage === 'communities' && (
          <CommunitiesPage
            communities={communities}
            user={user}
            onToggleJoinCommunity={handleToggleJoinCommunity}
            onAddCommunityPost={handleAddCommunityPost}
          />
        )}

        {activePage === 'messages' && (
          <MessagesPage
            conversations={conversations}
            tracks={MOCK_TRACKS}
            currentTrack={currentTrack}
            onSelectConversation={handleSelectConversation}
            onSendMessage={handleSendMessage}
            onPlayTrack={handlePlayTrack}
          />
        )}

        {activePage === 'games' && (
          <GamesPage
            questions={MOCK_QUIZ_QUESTIONS}
            tracks={MOCK_TRACKS}
            leaderboard={liveLeaderboard}
            achievements={MOCK_ACHIEVEMENTS}
            userPoints={user.points}
            onPausePlayer={() => {
              setIsPlaying(false);
              synthAudioEngine.stop();
            }}
            onAwardPoints={handleAwardPoints}
          />
        )}

        {activePage === 'live' && (
          <LivePage
            events={liveEvents}
            tracks={MOCK_TRACKS}
            user={user}
            onToggleRsvp={handleToggleRsvp}
            onPlayTrack={handlePlayTrack}
          />
        )}

        {activePage === 'profile' && (
          <ProfilePage
            user={user}
            tracks={MOCK_TRACKS}
            playlists={MOCK_PLAYLISTS}
            communities={communities}
            activity={activity}
            onUpdateBio={(bio) => setUser((prev) => ({ ...prev, bio }))}
            onPlayTrack={handlePlayTrack}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={setActivePage}
          />
        )}
      </AppShell>

      <PersistentPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        progressSec={progressSec}
        volume={volume}
        isMuted={isMuted}
        isFavorite={user.favoriteTrackIds.includes(currentTrack.id)}
        onTogglePlay={handleTogglePlay}
        onPrevious={handlePreviousTrack}
        onNext={handleNextTrack}
        onSeek={(sec) => setProgressSec(sec)}
        onVolumeChange={(val) => {
          setVolume(val);
          if (val > 0 && isMuted) setIsMuted(false);
        }}
        onToggleMute={() => setIsMuted((m) => !m)}
        onToggleFavorite={handleToggleFavorite}
        onOpenMusicPage={() => setActivePage('music')}
      />
    </>
  );
}
