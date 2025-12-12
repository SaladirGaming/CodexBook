interface Props {
  notifications: string[];
}

function NotificationList({ notifications }: Props) {
  if (!notifications.length) {
    return <p className="muted">Keine Benachrichtigungen.</p>;
  }

  return (
    <ul className="list vertical">
      {notifications.map((note, index) => (
        <li key={index} className="list-item">
          <span>{note}</span>
        </li>
      ))}
    </ul>
  );
}

export default NotificationList;
