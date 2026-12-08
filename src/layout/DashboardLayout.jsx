import { navItems } from "../constants/index.js";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

export default function DashboardLayout({ path, user, onSignOut, children }) {
  const current = navItems.find((item) => item.path === path) || navItems[0];
  return (
    <div className="dashboard-shell">
      <Sidebar currentPath={current.path} user={user} onSignOut={onSignOut} />
      <main className="main-area">
        <Topbar currentLabel={current.label} user={user} />
        <section className="page-content">{children}</section>
      </main>
    </div>
  );
}
