export interface Artist {
  id: string;
  name: string;
  slug: string;
  bio: string;
  imageUrl: string;
  genre: string;
}

export interface Track {
  id: string;
  title: string;
  duration: string;
}

export interface Session {
  id: string;
  sessionNumber: number;
  title: string;
  artistId: string;
  date: string;
  coverUrl: string;
  duration: string;
  tracks: Track[];
  isNew?: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverUrl: string;
  sessionIds: string[];
}

export interface User {
  id: string;
  name: string;
  initials: string;
  email: string;
  membershipTier: 'listener' | 'founding';
  memberSince: string;
  avatarUrl?: string;
  favoriteSessionIds: string[];
  downloadedSessionIds: string[];
  playlistIds: string[];
}
