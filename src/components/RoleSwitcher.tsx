import type { UserRole } from '../types';

interface Props {
  currentRole: UserRole;
  onChange: (role: UserRole) => void;
}

function RoleSwitcher({ currentRole, onChange }: Props) {
  return (
    <div className="role-switcher">
      <span className="muted">Rolle:</span>
      {(['user', 'moderator', 'admin'] satisfies UserRole[]).map((option) => (
        <button
          key={option}
          className={`chip ${currentRole === option ? 'chip-active' : ''}`}
          onClick={() => onChange(option)}
          type="button"
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default RoleSwitcher;
