import { useAuth } from '../../context/AuthContext';

function Topbar() {
  const { user, signOut } = useAuth();

  const fullName = user?.user_metadata?.full_name || 'Student Account';

  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join('')
    .toUpperCase();

  async function handleSignOut() {
    await signOut();
  }

  return (
    <header className="topbar">
      <div>
        <p className="topbar__date">STUDENT PORTAL</p>
        <h1>Welcome back, {fullName}!</h1>
      </div>

      <div className="topbar__actions">
        <button className="icon-button" type="button" aria-label="Notifications">
          <i className="pi pi-bell" />
          <span className="notification-dot" />
        </button>

        <div className="profile-button">
          <span className="profile-button__avatar">{initials}</span>
          <span className="profile-button__name">{fullName}</span>
        </div>

        <button
          className="icon-button"
          type="button"
          aria-label="Sign out"
          title="Sign out"
          onClick={handleSignOut}
        >
          <i className="pi pi-sign-out" />
        </button>
      </div>
    </header>
  );
}

export default Topbar;