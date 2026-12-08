import { AdminAvatar } from "../components/common/index.js";

export default function Topbar({ currentLabel, user }) {
  return (
    <header className="topbar">
      <div>
        <span className="breadcrumb">DateNexa /</span> <strong>{currentLabel}</strong>
      </div>
      <div className="topbar-right">
        <span className="live-dot" /> Live admin session <AdminAvatar user={user} small />
      </div>
    </header>
  );
}
