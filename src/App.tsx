import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import OnboardingForm from './components/OnboardingForm';
import FriendManager from './components/FriendManager';
import SuggestionsPanel from './components/SuggestionsPanel';
import NotificationList from './components/NotificationList';
import RoleSwitcher from './components/RoleSwitcher';
import AdminPanel from './components/AdminPanel';
import ModeratorPanel from './components/ModeratorPanel';
import { generateSuggestions } from './services/ai';
import { loadMockData } from './services/mockData';
import type { FriendProfile, GiftSuggestion, UserProfile, UserRole } from './types';

const DEFAULT_ROLE: UserRole = 'user';

function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [friends, setFriends] = useState<FriendProfile[]>([]);
  const [suggestions, setSuggestions] = useState<GiftSuggestion[]>([]);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [role, setRole] = useState<UserRole>(DEFAULT_ROLE);

  useEffect(() => {
    const bootstrap = async () => {
      const initial = await loadMockData();
      setProfile(initial.user);
      setFriends(initial.friends);
      setSuggestions(initial.suggestions);
    };

    bootstrap();
  }, []);

  const handleOnboard = (data: UserProfile) => {
    setProfile(data);
    setNotifications((prev) => [
      'Profil gespeichert. Wir nutzen deine Interessen, um passende Geschenke zu finden.',
      ...prev
    ]);
  };

  const handleAddFriend = (friend: FriendProfile) => {
    setFriends((prev) => [...prev, friend]);
    setNotifications((prev) => [`${friend.name} hinzugefügt.`, ...prev]);
    const newSuggestions = generateSuggestions(friend);
    setSuggestions((prev) => [...newSuggestions, ...prev]);
  };

  const handleFriendStatus = (id: string, status: FriendProfile['status']) => {
    setFriends((prev) => prev.map((f) => (f.id === id ? { ...f, status } : f)));
    const friend = friends.find((f) => f.id === id);
    if (friend) {
      const message = status === 'accepted'
        ? `${friend.name} hat deine Anfrage akzeptiert.`
        : `${friend.name} hat deine Anfrage abgelehnt.`;
      setNotifications((prev) => [message, ...prev]);
    }
  };

  const activeSuggestions = useMemo(() => {
    if (!profile) return suggestions;
    return suggestions.filter((s) => s.friendInterests.some((interest) => profile.interests.includes(interest)));
  }, [profile, suggestions]);

  return (
    <div className="app-shell">
      <Header />
      <main className="page">
        <section className="panel">
          <RoleSwitcher currentRole={role} onChange={setRole} />
          <h2>Onboarding & Profil</h2>
          <OnboardingForm initialProfile={profile} onComplete={handleOnboard} />
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Freunde & Anfragen</h2>
          </div>
          <FriendManager friends={friends} onAdd={handleAddFriend} onStatusChange={handleFriendStatus} />
        </section>

        <section className="panel">
          <h2>Geschenkvorschläge</h2>
          <SuggestionsPanel suggestions={activeSuggestions} />
        </section>

        <section className="panel">
          <h2>Benachrichtigungen</h2>
          <NotificationList notifications={notifications} />
        </section>

        {role === 'admin' && (
          <section className="panel">
            <h2>Admin-Panel</h2>
            <AdminPanel friends={friends} />
          </section>
        )}

        {role === 'moderator' && (
          <section className="panel">
            <h2>Moderator-Ansicht</h2>
            <ModeratorPanel friends={friends} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
