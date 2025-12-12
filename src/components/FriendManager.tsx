import { useState } from 'react';
import type { FriendProfile } from '../types';

interface Props {
  friends: FriendProfile[];
  onAdd: (friend: FriendProfile) => void;
  onStatusChange: (id: string, status: FriendProfile['status']) => void;
}

function FriendManager({ friends, onAdd, onStatusChange }: Props) {
  const [name, setName] = useState('');
  const [interests, setInterests] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name) return;

    const interestList = interests
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    onAdd({
      id: crypto.randomUUID(),
      name,
      interests: interestList.length ? interestList : ['Überraschungen'],
      status: 'pending'
    });

    setName('');
    setInterests('');
  };

  return (
    <div className="stack">
      <form className="card" onSubmit={handleSubmit}>
        <div className="input-grid">
          <label className="input">
            <span>Freund:in</span>
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Name"
            />
          </label>
          <label className="input">
            <span>Interessen (Kommagetrennt)</span>
            <input
              value={interests}
              onChange={(event) => setInterests(event.target.value)}
              placeholder="Kochen, Reisen, ..."
            />
          </label>
        </div>
        <div className="actions">
          <button className="primary" type="submit">
            Anfrage senden
          </button>
        </div>
      </form>

      <div className="list">
        {friends.map((friend) => (
          <div key={friend.id} className="list-item">
            <div>
              <p className="label">{friend.name}</p>
              <p className="muted">Interessen: {friend.interests.join(', ')}</p>
            </div>
            <div className="badge-group">
              <span className={`badge badge-${friend.status}`}>{friend.status}</span>
              {friend.status === 'pending' && (
                <>
                  <button className="ghost" onClick={() => onStatusChange(friend.id, 'accepted')}>
                    Annehmen
                  </button>
                  <button className="ghost" onClick={() => onStatusChange(friend.id, 'blocked')}>
                    Ablehnen
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FriendManager;
