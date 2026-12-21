import { useEffect, useState } from "react";
import { api, apiMessage, formatDate } from "../lib/index.js";
import { PageHeading } from "../components/common/index.js";
import { MemberDetailsModal } from "../components/users/index.js";

export default function UsersPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [users, setUsers] = useState([]);
  const [counts, setCounts] = useState({ all: 0, verified: 0, unverified: 0 });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, pageSize: 10 });
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let active = true;
    setBusy(true);
    setError("");
    const params = new URLSearchParams({ page: String(page) });
    if (query) params.set("q", query);
    if (statusFilter !== "all") params.set("verification", statusFilter);
    api(`/api/admin/users?${params}`)
      .then((data) => {
        if (active) {
          setUsers(data.users || []);
          setCounts(data.counts || { all: 0, verified: 0, unverified: 0 });
          setPagination(data.pagination || { page: 1, pages: 1, total: 0, pageSize: 10 });
        }
      })
      .catch((e) => {
        if (active) setError(apiMessage(e));
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, [query, statusFilter, refresh, page]);

  const filterTabs = [
    { id: "unverified", label: "Unverified", count: counts.unverified },
    { id: "verified", label: "Verified", count: counts.verified },
    { id: "all", label: "All members", count: counts.all },
  ];

  return (
    <>
      <PageHeading
        eyebrow="COMMUNITY MANAGEMENT"
        title="Members"
        description="Open a member profile to review their account details and identity documents."
      />
      <section className="panel users-panel">
        <div className="list-toolbar">
          <div>
            <h2>Members</h2>
            <p>Showing 10 members per page · click a row to open the full profile</p>
          </div>
          <div className="search-box">
            <span>⌕</span>
            <input
              placeholder="Search name, username or email"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>
        <div className="member-filter-tabs" role="tablist" aria-label="Filter members by identity status">
          {filterTabs.map((tab) => (
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.id}
              className={statusFilter === tab.id ? "selected" : ""}
              key={tab.id}
              onClick={() => {
                setStatusFilter(tab.id);
                setPage(1);
              }}
            >
              {tab.label}
              <span>{Number(tab.count || 0).toLocaleString()}</span>
            </button>
          ))}
        </div>
        {error && <div className="form-message error">{error}</div>}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>MEMBER</th>
                <th>USERNAME</th>
                <th>EMAIL</th>
                <th>IDENTITY</th>
                <th>ACCOUNT EMAIL</th>
                <th>JOINED</th>
              </tr>
            </thead>
            <tbody>
              {users.map((member) => (
                <tr
                  key={member.id}
                  className="member-row"
                  tabIndex={0}
                  onClick={() => setSelectedId(member.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedId(member.id);
                    }
                  }}
                >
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
                  <td>@{member.username}</td>
                  <td>{member.email}</td>
                  <td>
                    <span className={`status-badge identity-badge ${member.identityVerified ? "verified" : "pending"}`}>
                      {member.identityVerified ? "Verified" : "Unverified"}
                    </span>
                  </td>
                  <td>
                    <span className={`email-badge ${member.emailVerified ? "email-confirmed" : ""}`}>
                      {member.emailVerified ? "Confirmed" : "Pending"}
                    </span>
                  </td>
                  <td>{formatDate(member.createdAt)}</td>
                </tr>
              ))}
              {busy && (
                <tr>
                  <td colSpan="6" className="empty-state">
                    Loading members…
                  </td>
                </tr>
              )}
              {!busy && !error && users.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No members match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="table-pagination">
          <span>
            {pagination.total
              ? `${(pagination.page - 1) * pagination.pageSize + 1}–${Math.min(pagination.page * pagination.pageSize, pagination.total)} of ${pagination.total} members`
              : "0 members"}
          </span>
          <div>
            <button type="button" disabled={page <= 1 || busy} onClick={() => setPage((value) => Math.max(1, value - 1))}>
              Previous
            </button>
            <span>
              Page {pagination.page} of {pagination.pages}
            </span>
            <button type="button" disabled={page >= pagination.pages || busy} onClick={() => setPage((value) => Math.min(pagination.pages, value + 1))}>
              Next
            </button>
          </div>
        </div>
      </section>
      {selectedId && (
        <MemberDetailsModal
          userId={selectedId}
          onClose={() => setSelectedId(null)}
          onReviewed={() => setRefresh((current) => current + 1)}
          onDeleted={() => {
            setSelectedId(null);
            setRefresh((current) => current + 1);
          }}
        />
      )}
    </>
  );
}
