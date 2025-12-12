import type { FriendProfile } from '../types';

interface Props {
  friends: FriendProfile[];
}

function ModeratorPanel({ friends }: Props) {
  const flagged = friends.filter((friend) => friend.status === 'blocked');
  return (
    <div className="stack">
      <p className="muted">Moderation von blockierten oder gemeldeten Kontakten.</p>
      <div className="list">
        {flagged.map((friend) => (
          <div key={friend.id} className="list-item">
            <div>
              <p className="label">{friend.name}</p>
              <p className="muted">Interessen: {friend.interests.join(', ')}</p>
            </div>
            <span className="badge badge-blocked">Blockiert</span>
          </div>
        ))}
        {!flagged.length && <p className="muted">Keine Einträge zum Moderieren.</p>}
      </div>
    </div>
  );
}

export default ModeratorPanel;
