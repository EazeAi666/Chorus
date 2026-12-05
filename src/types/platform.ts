export type PageId =
  | 'home'
  | 'discover'
  | 'music'
  | 'communities'
  | 'messages'
  | 'games'
  | 'live'
  | 'profile';

export interface Track {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  album: string;
  genre: string;
  durationSec: number;
  plays: number;
  bpm: number;
  rootHz: number;
  scaleIntervals: number[];
  artworkUrl?: string;
  artworkVariant: 'obsidian' | 'cobalt' | 'violet' | 'cyan' | 'slate' | 'amber';
  releaseYear: number;
  isFeatured?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  handle: string;
  specialty: string;
  city: string;
  followers: number;
  monthlyListeners: number;
  verified: boolean;
  avatarUrl?: string;
  avatarInitials: string;
  accentColor: string;
  bio: string;
}

export interface PlaylistItem {
  id: string;
  title: string;
  curator: string;
  trackCount: number;
  durationLabel: string;
  category: string;
  artworkUrl?: string;
  artworkVariant: 'obsidian' | 'cobalt' | 'violet' | 'cyan' | 'slate' | 'amber';
  trackIds: string[];
}

export interface CommunityPost {
  id: string;
  author: string;
  authorHandle: string;
  timestamp: string;
  content: string;
  likes: number;
}

export interface Community {
  id: string;
  name: string;
  category: string;
  description: string;
  memberCount: number;
  activeNow: number;
  privacy: 'Public' | 'Private';
  artworkVariant: 'obsidian' | 'cobalt' | 'violet' | 'cyan' | 'slate' | 'amber';
  recentPosts: CommunityPost[];
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderHandle: string;
  isSelf: boolean;
  timestamp: string;
  text: string;
  attachedTrackId?: string;
}

export interface Conversation {
  id: string;
  title: string;
  type: 'direct' | 'group';
  participantsLabel: string;
  unreadCount: number;
  lastActive: string;
  messages: ChatMessage[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  category: 'Music Trivia' | 'Guess the Song' | 'Production';
  audioTrackId?: string;
  options: string[];
  correctIndex: number;
  points: number;
  explanation: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  handle: string;
  points: number;
  streak: number;
  winRate: string;
  isCurrentUser?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  unlocked: boolean;
}

export interface LiveEvent {
  id: string;
  title: string;
  hostName: string;
  hostHandle: string;
  format: 'Listening Party' | 'DJ Set' | 'Producer Session';
  genre: string;
  status: 'Live Now' | 'Upcoming';
  scheduleLabel: string;
  attendees: number;
  capacity: number;
  coverUrl?: string;
  artworkVariant: 'obsidian' | 'cobalt' | 'violet' | 'cyan' | 'slate' | 'amber';
  featuredTrackId: string;
  description: string;
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  pageTarget: PageId;
}

export interface UserProfile {
  name: string;
  username: string;
  location: string;
  bio: string;
  avatarUrl: string;
  followers: number;
  following: number;
  points: number;
  favoriteTrackIds: string[];
  joinedCommunityIds: string[];
  rsvpedEventIds: string[];
  followedArtistIds: string[];
  recentlyPlayedIds: string[];
}
