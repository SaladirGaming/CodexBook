import type { FriendProfile } from '../types';

interface Props {
  friends: FriendProfile[];
}

function AdminPanel({ friends }: Props) {
  const totals = friends.reduce(
    (acc, friend) => {
      acc[friend.status] += 1;
      return acc;
    },
    { pending: 0, accepted: 0, blocked: 0 }
  );

  return (
    <div className="grid stats">
      <div className="stat">
        <p className="eyebrow">Anfragen offen</p>
        <p className="label">{totals.pending}</p>
      </div>
      <div className="stat">
        <p className="eyebrow">Freunde</p>
        <p className="label">{totals.accepted}</p>
      </div>
      <div className="stat">
        <p className="eyebrow">Blockiert</p>
        <p className="label">{totals.blocked}</p>
      </div>
    </div>
  );
}

export default AdminPanel;
