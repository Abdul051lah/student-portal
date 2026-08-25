import { NavLink } from 'react-router-dom';

const navigationItems = [
  { label: 'Dashboard', icon: 'pi pi-home', to: '/' },
  { label: 'My Courses', icon: 'pi pi-book', to: '/courses' },
  { label: 'Assignments', icon: 'pi pi-file-edit', to: '/assignments' },
  { label: 'Attendance', icon: 'pi pi-calendar', to: '/attendance' },
  { label: 'Grades', icon: 'pi pi-chart-bar', to: '/grades' },
  { label: 'Schedule', icon: 'pi pi-clock', to: '/schedule' },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__brand-icon">
          <i className="pi pi-graduation-cap" />
        </div>

        <div>
          <strong>EduPortal</strong>
          <span>Student workspace</span>
        </div>
      </div>

      <nav className="sidebar__nav" aria-label="Main navigation">
        <p className="sidebar__label">MENU</p>

        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
          >
            <i className={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__bottom">
        <NavLink to="/profile" className="sidebar__link">
          <i className="pi pi-user" />
          <span>My Profile</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;