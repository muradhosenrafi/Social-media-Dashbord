import { navItems } from "../constants/index.js";
import { Link } from "../lib/index.js";
import { AdminAvatar, LogoutIcon } from "../components/common/index.js";

export default function Sidebar({ currentPath, user, onSignOut }) {
  const adminName = user.displayName || user.name || "Admin";
  return (
    <aside className="sidebar">
      <Link to="/dashboard" className="brand">
        <span className="brand-mark">D</span>
        <span>
          DateNexa<span className="brand-dot">.</span>
        </span>
      </Link>
      <div className="side-label">WORKSPACE</div>
      <nav>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${currentPath === item.path ? "active" : ""}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            {currentPath === item.path && <span className="nav-current" />}
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="side-label">ADMINISTRATOR</div>
        <div className="admin-chip">
          <AdminAvatar user={user} />
          <div className="admin-meta">
            <strong>{adminName}</strong>
            <span>Site administrator</span>
          </div>
        </div>
        <button className="logout-button" onClick={onSignOut}>
          <LogoutIcon />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
