export type UserRole = 'admin' | 'moderator' | 'user';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  interests: string[];
  bio?: string;
}

export interface FriendProfile {
  id: string;
  name: string;
  interests: string[];
  status: 'pending' | 'accepted' | 'blocked';
}

export interface GiftSuggestion {
  id: string;
  friendId: string;
  title: string;
  description: string;
  friendInterests: string[];
  rationale: string;
}
