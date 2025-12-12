import { generateSuggestions } from './ai';
import type { FriendProfile, GiftSuggestion, UserProfile } from '../types';

interface BootstrapData {
  user: UserProfile;
  friends: FriendProfile[];
  suggestions: GiftSuggestion[];
}

export async function loadMockData(): Promise<BootstrapData> {
  const user: UserProfile = {
    id: 'user-1',
    name: 'Lea Mustermann',
    email: 'lea@example.com',
    interests: ['Reisen', 'Musik'],
    bio: 'Reiselustige Musikliebhaberin'
  };

  const friends: FriendProfile[] = [
    {
      id: 'friend-1',
      name: 'Jan',
      interests: ['Gaming', 'Technik'],
      status: 'accepted'
    },
    {
      id: 'friend-2',
      name: 'Mara',
      interests: ['Bücher', 'Kunst'],
      status: 'pending'
    }
  ];

  const suggestions = friends.flatMap((friend) => generateSuggestions(friend));

  return Promise.resolve({ user, friends, suggestions });
}
