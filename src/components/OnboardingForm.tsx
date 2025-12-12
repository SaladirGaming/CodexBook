import { useState } from 'react';
import type { UserProfile } from '../types';

interface Props {
  initialProfile: UserProfile | null;
  onComplete: (profile: UserProfile) => void;
}

const interestOptions = ['Reisen', 'Kochen', 'Musik', 'Gaming', 'Kunst', 'Sport', 'Bücher', 'Technik'];

function OnboardingForm({ initialProfile, onComplete }: Props) {
  const [name, setName] = useState(initialProfile?.name ?? '');
  const [email, setEmail] = useState(initialProfile?.email ?? '');
  const [bio, setBio] = useState(initialProfile?.bio ?? '');
  const [interests, setInterests] = useState<string[]>(initialProfile?.interests ?? ['Musik']);

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onComplete({
      id: initialProfile?.id ?? crypto.randomUUID(),
      name,
      email,
      bio,
      interests
    });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="input-grid">
        <label className="input">
          <span>Name</span>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Dein Name"
          />
        </label>
        <label className="input">
          <span>E-Mail</span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="du@example.com"
          />
        </label>
      </div>

      <label className="input">
        <span>Bio / Notizen</span>
        <textarea value={bio} onChange={(event) => setBio(event.target.value)} placeholder="Kurze Beschreibung" />
      </label>

      <div className="chips">
        {interestOptions.map((interest) => (
          <button
            type="button"
            key={interest}
            className={`chip ${interests.includes(interest) ? 'chip-active' : ''}`}
            onClick={() => toggleInterest(interest)}
          >
            {interest}
          </button>
        ))}
      </div>

      <div className="actions">
        <button className="primary" type="submit">
          Profil speichern
        </button>
      </div>
    </form>
  );
}

export default OnboardingForm;
