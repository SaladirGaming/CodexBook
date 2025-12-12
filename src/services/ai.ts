import type { FriendProfile, GiftSuggestion } from '../types';

const catalog: Record<string, string[]> = {
  Musik: ['Vinyl-Gutschein', 'Bluetooth-Speaker', 'Konzertticket'],
  Reisen: ['Weekender Bag', 'Reiseführer', 'Flugmeilen-Gutschein'],
  Kochen: ['Kochkurs', 'Gusseiserne Pfanne', 'Gewürz-Set'],
  Gaming: ['Indie-Game-Key', 'Komfort-Controller', 'Gaming-Maus'],
  Sport: ['Fitnessband', 'Lauflicht', 'Sportmassage-Gutschein'],
  Technik: ['Smart-Home-Licht', 'Kabel-Organizer', 'Powerbank'],
  Bücher: ['Buchbox', 'E-Reader-Hülle', 'Buchhandlung-Gutschein'],
  Kunst: ['Skizzenbuch', 'Aquarell-Set', 'Museumstickets'],
  Überraschungen: ['Personalisierte Karte', 'Snacks Box', 'Charity-Spende']
};

export function generateSuggestions(friend: FriendProfile): GiftSuggestion[] {
  const interests = friend.interests.length ? friend.interests : ['Überraschungen'];
  return interests.slice(0, 2).map((interest) => {
    const ideas = catalog[interest] ?? catalog['Überraschungen'];
    return {
      id: crypto.randomUUID(),
      friendId: friend.id,
      title: ideas[0],
      description: ideas[1] ?? 'Eine liebevolle Geste passend zu den Interessen.',
      friendInterests: [interest],
      rationale: `Abgeleitet aus ${interest}`
    };
  });
}
