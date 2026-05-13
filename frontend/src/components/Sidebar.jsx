import { NavLink } from 'react-router-dom';
import { FiHome, FiAlertCircle, FiFileText, FiCalendar, FiBarChart2, FiLogOut } from 'react-icons/fi';

const navItems = [
  { to: '/', icon: <FiHome />, label: 'Dashboard' },
  { to: '/report', icon: <FiAlertCircle />, label: 'Report Waste' },
  { to: '/my-reports', icon: <FiFileText />, label: 'My Reports' },
  { to: '/schedule', icon: <FiCalendar />, label: 'Schedule Pickup' },
  { to: '/analytics', icon: <FiBarChart2 />, label: 'Analytics' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">♻️</div>
        <div>
          <h1>EcoWaste</h1>
          <span>Smart Management</span>
        </div>
      </div>

      <nav>
        <div className="nav-section">
          <div className="nav-section-title">Menu</div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span className="icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">U</div>
          <div>
            <div className="user-name">User</div>
            <div className="user-role">Resident</div>
          </div>
          <NavLink to="/login" style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>
            <FiLogOut />
          </NavLink>
        </div>
      </div>
    </aside>
  );
}
