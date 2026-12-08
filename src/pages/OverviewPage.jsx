import { useEffect, useState } from "react";
import { api, apiMessage, formatDate, Link } from "../lib/index.js";
import { PageHeading } from "../components/common/index.js";

export default function OverviewPage({ user }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/api/admin/overview")
      .then(setData)
      .catch((e) => setError(apiMessage(e)));
  }, []);

  const stats = [
    { label: "Total members", value: data?.stats?.users, icon: "♙", tone: "rose", note: "Registered accounts" },
    { label: "Client accounts", value: data?.stats?.clients, icon: "◉", tone: "green", note: "Client dashboard access" },
    { label: "Partner accounts", value: data?.stats?.partners, icon: "♡", tone: "violet", note: "Partner account type" },
    { label: "Pending partners", value: data?.stats?.pendingPartners, icon: "◷", tone: "rose", note: "Awaiting Admin review" },
    { label: "Verified members", value: data?.stats?.verifiedUsers, icon: "✓", tone: "green", note: "Email verified" },
    { label: "Joined this month", value: data?.stats?.newUsers, icon: "↗", tone: "violet", note: "Last 30 days" },
  ];

  return (
    <>
      <PageHeading
        eyebrow="YOUR PLATFORM AT A GLANCE"
        title={`Good to see you, ${(user.displayName || user.name || "Admin").split(" ")[0]}.`}
        description="Here is what is happening across your DateNexa community."
      />
      {error && <div className="form-message error">{error}</div>}
      <div className="stat-grid">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <div className="stat-top">
              <span>{stat.label}</span>
              <span className={`stat-icon ${stat.tone}`}>{stat.icon}</span>
            </div>
            <strong className="stat-value">
              {data ? Number(stat.value || 0).toLocaleString() : "—"}
            </strong>
            <span className="stat-note">{stat.note}</span>
          </article>
        ))}
      </div>
      <div className="content-grid">
        <section className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <h2>Recently joined</h2>
              <p>The latest 10 members in your community</p>
            </div>
            <Link to="/dashboard/users" className="text-link">
              View all members <span>→</span>
            </Link>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>MEMBER</th>
                  <th>EMAIL</th>
                  <th>STATUS</th>
                  <th>JOINED</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentUsers?.length ? (
                  data.recentUsers.map((member) => (
                    <tr key={member.id}>
                      <td>
                        <div className="member-cell">
                          {member.avatar ? (
                            <img className="member-avatar photo" src={member.avatar} alt="" />
                          ) : (
                            <span className="member-avatar">
                              {member.name.slice(0, 1).toUpperCase()}
                            </span>
                          )}
                          <strong>{member.name}</strong>
                        </div>
                      </td>
                      <td>{member.email}</td>
                      <td>
                        <span className={`status-badge ${member.verified ? "verified" : "pending"}`}>
                          {member.verified ? "Verified" : "Pending"}
                        </span>
                      </td>
                      <td>{formatDate(member.createdAt)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      {data ? "No members yet." : "Loading members…"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel quick-panel">
          <div className="panel-heading">
            <div>
              <h2>Quick access</h2>
              <p>Common admin tasks</p>
            </div>
          </div>
          <Link to="/dashboard/users" className="quick-link">
            <span className="quick-icon rose">♙</span>
            <span>
              <strong>Browse members</strong>
              <small>Search registered accounts</small>
            </span>
            <b>→</b>
          </Link>
          <Link to="/dashboard/settings" className="quick-link">
            <span className="quick-icon violet">⚙</span>
            <span>
              <strong>Website settings</strong>
              <small>Manage site notice and status</small>
            </span>
            <b>→</b>
          </Link>
          <div className="security-callout">
            <span>✦</span>
            <div>
              <strong>Your admin area is private</strong>
              <p>Every dashboard request is checked by the server.</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
