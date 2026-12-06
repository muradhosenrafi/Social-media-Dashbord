import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearAdmin,
  setAdmin,
  setChecking,
  updateAdminProfile,
  withSavedAdminPreferences,
} from "./store/index.js";
import { api, apiMessage } from "./lib/index.js";
import PaymentManagementPage from "./pages/PaymentManagementPage.jsx";
import PartnerApplicationsPage from "./pages/PartnerApplicationsPage.jsx";
import TopUpReviewPage from "./pages/TopUpReviewPage.jsx";

function navigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  return path;
}

function Link({ to, children, className = "" }) {
  return (
    <a
      className={className}
      href={to}
      onClick={(event) => {
        event.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const { user, status } = useSelector((state) => state.auth);
  const path = usePath();

  useEffect(() => {
    let active = true;
    dispatch(setChecking());
    api("/api/admin/auth/me")
      .then((data) => {
        if (active && data.success)
          dispatch(setAdmin(withSavedAdminPreferences(data.user)));
        else if (active) dispatch(clearAdmin());
      })
      .catch(() => {
        if (active) dispatch(clearAdmin());
      });
    return () => {
      active = false;
    };
  }, [dispatch]);

  useEffect(() => {
    if (
      status !== "checking" &&
      path.startsWith("/dashboard") &&
      (!user || user.role !== "admin")
    )
      navigate("/login");
    if (
      status !== "checking" &&
      user?.role === "admin" &&
      ["/login", "/register", "/"].includes(path)
    )
      navigate("/dashboard");
  }, [path, status, user]);

  const signOut = async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } catch {
      /* local session is cleared either way */
    }
    dispatch(clearAdmin());
    navigate("/login");
  };

  if (path.startsWith("/dashboard")) {
    if (status === "checking" || !user || user.role !== "admin")
      return <Loading />;
    return <Dashboard path={path} user={user} onSignOut={signOut} />;
  }

  if (
    status === "checking" ||
    (user?.role === "admin" && ["/login", "/register", "/"].includes(path))
  )
    return <Loading />;

  if (path === "/register")
    return (
      <AuthPage
        title="Create your admin account"
        subtitle="Private setup for the DateNexa administrator."
        onSubmit={async (form) => {
          const data = await api("/api/admin/auth/register", {
            method: "POST",
            body: JSON.stringify(form),
          });
          dispatch(setAdmin(withSavedAdminPreferences(data.user)));
          navigate("/dashboard");
        }}
        fields={["name", "email", "password", "setupKey"]}
        submitLabel="Create admin account"
        footer={
          <p>
            Already set up? <Link to="/login">Sign in</Link>
          </p>
        }
      />
    );
  if (path === "/forgot-password")
    return (
      <AuthPage
        title="Reset your password"
        subtitle="We will email you a secure, one time reset link."
        onSubmit={async (form) => {
          const data = await api("/api/admin/auth/forgot-password", {
            method: "POST",
            body: JSON.stringify(form),
          });
          return data.message;
        }}
        fields={["email"]}
        submitLabel="Send reset link"
        footer={
          <p>
            <Link to="/login">Back to sign in</Link>
          </p>
        }
      />
    );
  if (path === "/reset-password")
    return (
      <AuthPage
        title="Choose a new password"
        subtitle="Reset links expire after a short time and can only be used once."
        onSubmit={async (form) => {
          const token =
            new URLSearchParams(window.location.hash.slice(1)).get("token") ||
            "";
          const data = await api("/api/auth/reset-password", {
            method: "POST",
            body: JSON.stringify({
              ...form,
              token,
              confirmPassword: form.confirmPassword,
            }),
          });
          window.history.replaceState({}, "", "/login");
          return data.message;
        }}
        fields={["password", "confirmPassword"]}
        submitLabel="Update password"
        footer={
          <p>
            <Link to="/login">Back to sign in</Link>
          </p>
        }
      />
    );

  return (
    <AuthPage
      title="Welcome back"
      subtitle="Sign in to manage your DateNexa website."
      onSubmit={async (form) => {
        const data = await api("/api/admin/auth/login", {
          method: "POST",
          body: JSON.stringify(form),
        });
        dispatch(setAdmin(withSavedAdminPreferences(data.user)));
        navigate("/dashboard");
      }}
      fields={["email", "password"]}
      submitLabel="Sign in to dashboard"
      footer={
        <div className="auth-links">
          <Link to="/forgot-password">Forgot password?</Link>
          <span>
            First time? <Link to="/register">Set up admin</Link>
          </span>
        </div>
      }
    />
  );
}

function Loading() {
  return (
    <div className="loading-screen">
      <span className="spinner" />
      Checking administrator access
    </div>
  );
}

function AuthPage({ title, subtitle, fields, submitLabel, onSubmit, footer }) {
  const [form, setForm] = useState({});
  const [visibleSecrets, setVisibleSecrets] = useState({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const labels = {
    name: "Full name",
    email: "Admin email",
    password: "Password",
    confirmPassword: "Confirm password",
    setupKey: "Admin setup key",
  };
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const message = await onSubmit(form);
      if (message) setNotice(message);
    } catch (requestError) {
      setError(apiMessage(requestError));
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="auth-screen">
      <section className="auth-art">
        <div className="brand brand-light">
          <span className="brand-mark">D</span>
          <span>
            DateNexa<span className="brand-dot">.</span>
          </span>
        </div>
        <div className="art-copy">
          <span className="eyebrow">ADMIN CONTROL CENTER</span>
          <h1>
            Your platform,
            <br />
            <em>in good hands.</em>
          </h1>
          <p>One secure place to manage your DateNexa community and website.</p>
        </div>
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-foot">
          PRIVATE ADMIN ACCESS <span>•</span> DATENEXA
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <div className="mobile-brand brand">
            <span className="brand-mark">D</span>
            <span>
              DateNexa<span className="brand-dot">.</span>
            </span>
          </div>
          <span className="eyebrow">ADMIN PORTAL</span>
          <h2>{title}</h2>
          <p className="auth-subtitle">{subtitle}</p>
          <form onSubmit={submit} className="auth-form">
            {fields.map((field) => {
              const isSecret =
                field.toLowerCase().includes("password") ||
                field === "setupKey";
              return (
                <label key={field}>
                  {labels[field]}
                  <div className={isSecret ? "secret-input-wrap" : undefined}>
                    <input
                      required
                      type={
                        isSecret
                          ? visibleSecrets[field]
                            ? "text"
                            : "password"
                          : field === "email"
                            ? "email"
                            : "text"
                      }
                      autoComplete={
                        field === "password"
                          ? "current-password"
                          : field === "confirmPassword"
                            ? "new-password"
                            : field === "setupKey"
                              ? "off"
                              : field === "email"
                                ? "email"
                                : "name"
                      }
                      minLength={field === "password" ? 10 : undefined}
                      value={form[field] || ""}
                      onChange={(event) =>
                        setForm({ ...form, [field]: event.target.value })
                      }
                      placeholder={
                        field === "setupKey"
                          ? "Enter the key supplied by your server admin"
                          : `Enter your ${labels[field].toLowerCase()}`
                      }
                    />
                    {isSecret && (
                      <button
                        type="button"
                        className="password-toggle"
                        aria-label={
                          visibleSecrets[field]
                            ? `Hide ${labels[field].toLowerCase()}`
                            : `Show ${labels[field].toLowerCase()}`
                        }
                        title={visibleSecrets[field] ? "Hide" : "Show"}
                        onClick={() =>
                          setVisibleSecrets({
                            ...visibleSecrets,
                            [field]: !visibleSecrets[field],
                          })
                        }
                      >
                        <EyeIcon hidden={Boolean(visibleSecrets[field])} />
                      </button>
                    )}
                  </div>
                </label>
              );
            })}
            {error && (
              <div className="form-message error" role="alert">
                {error}
              </div>
            )}
            {notice && (
              <div className="form-message success" role="status">
                {notice}
              </div>
            )}
            <button className="primary-button" disabled={busy}>
              {busy ? "Please wait…" : submitLabel}
              <span>↗</span>
            </button>
          </form>
          <div className="auth-footer">{footer}</div>
          <p className="secure-note">
            <span>◈</span> Protected with secure server sessions
          </p>
        </div>
      </section>
    </main>
  );
}

const navItems = [
  { path: "/dashboard", label: "Overview", icon: "◫" },
  { path: "/dashboard/users", label: "Members", icon: "♙" },
  { path: "/dashboard/partners", label: "Partner applications", icon: "♡" },
  { path: "/dashboard/topups", label: "Wallet top-ups", icon: "৳" },
  { path: "/dashboard/payments", label: "Payments", icon: "▣" },
  { path: "/dashboard/withdrawals", label: "Withdrawals", icon: "↗" },
  { path: "/dashboard/refunds", label: "Refunds", icon: "↶" },
  { path: "/dashboard/disputes", label: "Disputes", icon: "◉" },
  { path: "/dashboard/reports", label: "Reports", icon: "▥" },
  { path: "/dashboard/attention", label: "Attention", icon: "✦" },
  { path: "/dashboard/settings", label: "Website settings", icon: "⚙" },
];

function Dashboard({ path, user, onSignOut }) {
  const current = navItems.find((item) => item.path === path) || navItems[0];
  const adminName = user.displayName || user.name || "Admin";
  return (
    <div className="dashboard-shell">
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
              className={`nav-link ${current.path === item.path ? "active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {current.path === item.path && <span className="nav-current" />}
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
      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">DateNexa /</span>{" "}
            <strong>{current.label}</strong>
          </div>
          <div className="topbar-right">
            <span className="live-dot" /> Live admin session{" "}
            <AdminAvatar user={user} small />
          </div>
        </header>
        <section className="page-content">
          {path === "/dashboard/users" ? (
            <UsersPage />
          ) : path === "/dashboard/partners" ? (
            <PartnerApplicationsPage />
          ) : path === "/dashboard/topups" ? (
            <TopUpReviewPage />
          ) : path === "/dashboard/settings" ? (
            <SettingsPage user={user} />
          ) : path === "/dashboard/attention" ? (
            <AttentionPage />
          ) : path.startsWith("/dashboard/payments") ||
            [
              "/dashboard/withdrawals",
              "/dashboard/refunds",
              "/dashboard/disputes",
              "/dashboard/reports",
            ].includes(path) ? (
            <PaymentManagementPage section={path.split("/").pop()} />
          ) : (
            <OverviewPage user={user} />
          )}
        </section>
      </main>
    </div>
  );
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <span className="date-pill">◷ &nbsp; All time</span>
    </div>
  );
}

function OverviewPage({ user }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/api/admin/overview")
      .then(setData)
      .catch((e) => setError(apiMessage(e)));
  }, []);
  return (
    <>
      <PageHeading
        eyebrow="YOUR PLATFORM AT A GLANCE"
        title={`Good to see you, ${(user.displayName || user.name || "Admin").split(" ")[0]}.`}
        description="Here is what is happening across your DateNexa community."
      />
      {error && <div className="form-message error">{error}</div>}
      <div className="stat-grid">
        {[
          {
            label: "Total members",
            value: data?.stats?.users,
            icon: "♙",
            tone: "rose",
            note: "Registered accounts",
          },
          {
            label: "Client accounts",
            value: data?.stats?.clients,
            icon: "◉",
            tone: "green",
            note: "Client dashboard access",
          },
          {
            label: "Partner accounts",
            value: data?.stats?.partners,
            icon: "♡",
            tone: "violet",
            note: "Partner account type",
          },
          {
            label: "Pending partners",
            value: data?.stats?.pendingPartners,
            icon: "◷",
            tone: "rose",
            note: "Awaiting Admin review",
          },
          {
            label: "Verified members",
            value: data?.stats?.verifiedUsers,
            icon: "✓",
            tone: "green",
            note: "Email verified",
          },
          {
            label: "Joined this month",
            value: data?.stats?.newUsers,
            icon: "↗",
            tone: "violet",
            note: "Last 30 days",
          },
        ].map((stat) => (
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
                            <img
                              className="member-avatar photo"
                              src={member.avatar}
                              alt=""
                            />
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
                        <span
                          className={`status-badge ${member.verified ? "verified" : "pending"}`}
                        >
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

function UsersPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [users, setUsers] = useState([]);
  const [counts, setCounts] = useState({ all: 0, verified: 0, unverified: 0 });
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
    pageSize: 10,
  });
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
          setCounts(data.counts || counts);
          setPagination(data.pagination || pagination);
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
            <p>
              Showing 10 members per page · click a row to open the full profile
            </p>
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
        <div
          className="member-filter-tabs"
          role="tablist"
          aria-label="Filter members by identity status"
        >
          {[
            { id: "unverified", label: "Unverified", count: counts.unverified },
            { id: "verified", label: "Verified", count: counts.verified },
            { id: "all", label: "All members", count: counts.all },
          ].map((tab) => (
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
                        <img
                          className="member-avatar photo"
                          src={member.avatar}
                          alt=""
                        />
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
                    <span
                      className={`status-badge identity-badge ${member.identityVerified ? "verified" : "pending"}`}
                    >
                      {member.identityVerified ? "Verified" : "Unverified"}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`email-badge ${member.emailVerified ? "email-confirmed" : ""}`}
                    >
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
            <button
              type="button"
              disabled={page <= 1 || busy}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
            >
              Previous
            </button>
            <span>
              Page {pagination.page} of {pagination.pages}
            </span>
            <button
              type="button"
              disabled={page >= pagination.pages || busy}
              onClick={() =>
                setPage((value) => Math.min(pagination.pages, value + 1))
              }
            >
              Next
            </button>
          </div>
        </div>
      </section>
      {selectedId && (
        <MemberDetails
          userId={selectedId}
          onClose={() => setSelectedId(null)}
          onReviewed={() => setRefresh((current) => current + 1)}
        />
      )}
    </>
  );
}

function MemberDetails({ userId, onClose, onReviewed }) {
  const [data, setData] = useState(null);
  const [documents, setDocuments] = useState(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [reviewNote, setReviewNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [nidNumber, setNidNumber] = useState("");
  const [savingNid, setSavingNid] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    setBusy(true);
    setData(null);
    setDocuments(null);
    setError("");
    setReviewNote("");
    api(`/api/admin/users/${encodeURIComponent(userId)}`)
      .then(async (memberData) => {
        if (!active) return;
        setData(memberData);
        if (memberData.verification) {
          try {
            const privateData = await api(
              `/api/admin/users/${encodeURIComponent(userId)}/verification`,
            );
            if (active) {
              setDocuments(privateData.verification);
              setReviewNote(privateData.verification.reviewNote || "");
            }
          } catch (requestError) {
            if (active) setError(apiMessage(requestError));
          }
        }
      })
      .catch((requestError) => {
        if (active) setError(apiMessage(requestError));
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, [userId]);

  const member = data?.member;
  const decision = member?.identityVerified ? "verified" : "unverified";
  const updateDecision = async (event) => {
    const status = event.target.value;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const response = await api(
        `/api/admin/users/${encodeURIComponent(userId)}/verification`,
        { method: "PATCH", body: JSON.stringify({ status, reviewNote }) },
      );
      setData((current) => ({
        ...current,
        member: {
          ...current.member,
          identityVerified: response.identityVerified,
        },
        verification: response.verification || current.verification,
      }));
      setDocuments((current) =>
        current
          ? {
              ...current,
              status,
              reviewNote,
              reviewedAt:
                response.verification?.reviewedAt || new Date().toISOString(),
            }
          : current,
      );
      setMessage(
        status === "verified"
          ? "Identity verified and updated in the database."
          : "Identity status updated to unverified.",
      );
      onReviewed();
    } catch (requestError) {
      setError(apiMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const registerNid = async (event) => {
    event.preventDefault();
    setSavingNid(true);
    setError("");
    setMessage("");
    try {
      const response = await api(
        `/api/admin/users/${encodeURIComponent(userId)}/verification/nid-fingerprint`,
        { method: "PUT", body: JSON.stringify({ nidNumber }) },
      );
      setDocuments((current) =>
        current
          ? {
              ...current,
              hasNidFingerprint: response.hasNidFingerprint,
              status: response.status,
              reviewNote: response.reviewNote || current.reviewNote,
            }
          : current,
      );
      if (response.duplicateNid) {
        setReviewNote(response.reviewNote);
        setData((current) => ({
          ...current,
          member: { ...current.member, identityVerified: false },
        }));
        setMessage(
          "Duplicate NID detected. This member was marked unverified.",
        );
      } else {
        setMessage(
          response.message ||
            "NID fingerprint registered for duplicate checks.",
        );
      }
      setNidNumber("");
      onReviewed();
    } catch (requestError) {
      setError(apiMessage(requestError));
    } finally {
      setSavingNid(false);
    }
  };

  const location = member?.location
    ? [
        member.location.thana,
        member.location.city,
        member.location.district,
        member.location.division,
        member.location.country,
      ]
        .filter(Boolean)
        .join(", ")
    : "";
  return (
    <div
      className="member-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="member-detail"
        role="dialog"
        aria-modal="true"
        aria-label="Member details"
      >
        <header className="member-detail-header">
          <div>
            <span className="eyebrow">MEMBER PROFILE</span>
            <h2>
              {busy ? "Loading member…" : member?.name || "Member details"}
            </h2>
          </div>
          <button
            className="detail-close"
            onClick={onClose}
            aria-label="Close member details"
          >
            ×
          </button>
        </header>
        {error && (
          <div className="form-message error detail-feedback">{error}</div>
        )}
        {busy && <div className="detail-loading">Loading member data…</div>}
        {member && (
          <div className="member-detail-body">
            <div className="member-profile-hero">
              {member.profilePhoto ? (
                <img src={member.profilePhoto} alt={`${member.name} profile`} />
              ) : (
                <div className="member-detail-avatar">
                  {member.name.slice(0, 1).toUpperCase()}
                </div>
              )}
              <div>
                <h3>{member.name}</h3>
                <p>@{member.username}</p>
                <span
                  className={`status-badge identity-badge ${member.identityVerified ? "verified" : "pending"}`}
                >
                  {member.identityVerified
                    ? "Identity verified"
                    : "Identity unverified"}
                </span>
              </div>
            </div>
            {member.coverPhoto && (
              <img
                className="member-cover"
                src={member.coverPhoto}
                alt="Profile cover"
              />
            )}
            <div className="detail-section">
              <h3>Account details</h3>
              <div className="detail-grid">
                <DetailField label="Email" value={member.email} />
                <DetailField label="Phone" value={member.phone} />
                <DetailField
                  label="Date of birth"
                  value={formatDate(member.dob)}
                />
                <DetailField label="Gender" value={member.gender} />
                <DetailField label="Relationship" value={member.relationship} />
                <DetailField
                  label="Joined"
                  value={formatDate(member.createdAt)}
                />
                <DetailField
                  label="Email account"
                  value={member.isVerified ? "Verified" : "Unverified"}
                />
                <DetailField label="Location" value={location} />
                <DetailField
                  label="Location source"
                  value={member.location?.source}
                />
                <DetailField
                  label="Last profile update"
                  value={formatDate(member.updatedAt)}
                />
              </div>
            </div>
            <div className="detail-section">
              <h3>Identity documents</h3>
              {documents ? (
                <>
                  <div className="identity-image-grid">
                    <figure>
                      <img
                        src={documents.nidImage.dataUrl}
                        alt="Member submitted identity document"
                      />
                      <figcaption>
                        NID · {documents.nidImage.fileName}
                      </figcaption>
                    </figure>
                    <figure>
                      <img
                        src={documents.faceImage.dataUrl}
                        alt="Member submitted selfie"
                      />
                      <figcaption>
                        Selfie · {documents.faceImage.fileName}
                      </figcaption>
                    </figure>
                  </div>
                  <p className="submitted-meta">
                    Submitted name: <strong>{documents.submittedName}</strong> ·
                    DOB: {documents.submittedBirthday} · Gender:{" "}
                    {documents.submittedGender} ·{" "}
                    {formatDate(documents.submittedAt)}
                  </p>
                  {documents.hasNidFingerprint ? (
                    <p className="detail-muted">
                      NID fingerprint registered. Duplicate numbers will be
                      detected.
                    </p>
                  ) : (
                    <form
                      className="nid-fingerprint-form"
                      onSubmit={registerNid}
                    >
                      <label className="review-label">
                        Legacy NID number
                        <input
                          type="text"
                          inputMode="numeric"
                          autoComplete="off"
                          maxLength={24}
                          required
                          value={nidNumber}
                          onChange={(event) =>
                            setNidNumber(
                              event.target.value.replace(/[^0-9০-৯\s-]/g, ""),
                            )
                          }
                          placeholder="Enter the number printed on the NID"
                        />
                        <span>
                          The raw number is not saved; only a protected
                          fingerprint is stored for duplicate checks.
                        </span>
                      </label>
                      <button
                        className="primary-button compact"
                        disabled={savingNid || !nidNumber.trim()}
                      >
                        {savingNid ? "Checking…" : "Check and register NID"}
                      </button>
                    </form>
                  )}
                </>
              ) : (
                <p className="detail-muted">
                  {data.verification
                    ? "Loading private documents…"
                    : "This member has not submitted an ID and selfie yet."}
                </p>
              )}
            </div>
            <div className="detail-section review-section">
              <h3>Verification review</h3>
              <label className="review-label">
                Identity status
                <select
                  value={decision}
                  onChange={updateDecision}
                  disabled={saving}
                >
                  <option value="unverified">Unverified</option>
                  <option value="verified">Verified</option>
                </select>
                <span>Select a status to save it to the member database.</span>
              </label>
              <label className="review-label">
                Review note
                <textarea
                  rows="2"
                  maxLength="500"
                  value={reviewNote}
                  onChange={(event) => setReviewNote(event.target.value)}
                  placeholder="Optional review note"
                />
              </label>
              {message && <div className="form-message success">{message}</div>}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function DetailField({ label, value }) {
  return (
    <div className="detail-field">
      <span>{label}</span>
      <strong>{value || "—"}</strong>
    </div>
  );
}

function AttentionPage() {
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    api("/api/attention/admin")
      .then((data) => setMessages(data.messages || []))
      .catch((e) => setError(apiMessage(e)))
      .finally(() => setBusy(false));
  }, []);
  const changeMessage = (index, changes) =>
    setMessages((current) =>
      current.map((message, i) =>
        i === index ? { ...message, ...changes } : message,
      ),
    );
  const moveMessage = (index, direction) =>
    setMessages((current) => {
      const next = [...current];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  const addMessage = () => {
    setMessages((current) => [
      ...current,
      { id: `new-${Date.now()}`, text: "", enabled: true },
    ]);
    setNotice("");
    setError("");
  };
  const removeMessage = (index) =>
    setMessages((current) => current.filter((_, i) => i !== index));
  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setNotice("");
    setError("");
    try {
      const data = await api("/api/attention/admin", {
        method: "PUT",
        body: JSON.stringify({
          messages: messages.map(({ text, enabled }) => ({ text, enabled })),
        }),
      });
      setMessages(data.messages || []);
      setNotice(
        "Attention messages saved. The website ticker will update on its next load.",
      );
    } catch (e) {
      setError(apiMessage(e));
    } finally {
      setSaving(false);
    }
  };
  const activeMessages = messages.filter(
    (message) => message.enabled && message.text.trim(),
  );
  return (
    <>
      <PageHeading
        eyebrow="PUBLIC WEBSITE MESSAGES"
        title="Attention"
        description="Control the scrolling notice bar shown across DateNexa."
      />
      <div className="attention-preview-panel">
        <div className="attention-preview-label">
          <span className="live-dot" /> LIVE PREVIEW
        </div>
        <div className="attention-preview">
          {activeMessages.length ? (
            <div className="attention-preview-track">
              {[...activeMessages, ...activeMessages].map((message, index) => (
                <span key={`${message.id}-${index}`}>
                  {message.text}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ) : (
            <p>The ticker is hidden while all messages are disabled.</p>
          )}
        </div>
      </div>
      <form className="panel attention-panel" onSubmit={save}>
        <div className="panel-heading">
          <div>
            <h2>Attention messages</h2>
            <p>Add the notices your visitors should see in the ticker.</p>
          </div>
          <span className="saved-lock">{messages.length} / 20</span>
        </div>
        {busy ? (
          <p className="empty-state">Loading attention messages…</p>
        ) : (
          <>
            <div className="attention-list">
              {messages.map((message, index) => (
                <article
                  className={`attention-item ${message.enabled ? "" : "disabled"}`}
                  key={message.id}
                >
                  <div className="attention-item-top">
                    <span className="attention-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="attention-item-actions">
                      <button
                        type="button"
                        className="order-button"
                        aria-label="Move message up"
                        title="Move up"
                        disabled={index === 0}
                        onClick={() => moveMessage(index, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="order-button"
                        aria-label="Move message down"
                        title="Move down"
                        disabled={index === messages.length - 1}
                        onClick={() => moveMessage(index, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className={`message-state ${message.enabled ? "enabled" : ""}`}
                        role="switch"
                        aria-checked={message.enabled}
                        onClick={() =>
                          changeMessage(index, { enabled: !message.enabled })
                        }
                      >
                        <span />
                        {message.enabled ? "Visible" : "Hidden"}
                      </button>
                      <button
                        type="button"
                        className="delete-message"
                        aria-label="Delete message"
                        title="Delete message"
                        onClick={() => removeMessage(index)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  <textarea
                    required
                    rows="2"
                    maxLength="240"
                    value={message.text}
                    onChange={(event) =>
                      changeMessage(index, { text: event.target.value })
                    }
                    placeholder="Write an important message for your visitors…"
                  />
                  <span className="attention-count">
                    {message.text.length} / 240
                  </span>
                </article>
              ))}
            </div>
            {messages.length < 20 && (
              <button
                type="button"
                className="add-attention"
                onClick={addMessage}
              >
                <span>＋</span> Add attention message
              </button>
            )}
            {error && (
              <div className="form-message error attention-feedback">
                {error}
              </div>
            )}
            {notice && (
              <div className="form-message success attention-feedback">
                {notice}
              </div>
            )}
            <div className="settings-actions attention-save">
              <span>
                Changes are saved to MongoDB and appear in the public ticker.
              </span>
              <button className="primary-button compact" disabled={saving}>
                {saving ? "Saving…" : "Save messages"} <span>→</span>
              </button>
            </div>
          </>
        )}
      </form>
    </>
  );
}

function SettingsPage({ user }) {
  const dispatch = useDispatch();
  const [profile, setProfile] = useState({
    displayName: user.displayName || user.name || "",
    avatar: user.avatar || "",
  });
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [form, setForm] = useState({
    siteName: "DateNexa",
    maintenanceMode: false,
    maintenanceMessage: "",
    announcement: "",
  });
  const [busy, setBusy] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    api("/api/admin/settings")
      .then((data) =>
        setForm({
          siteName: data.settings.siteName || "DateNexa",
          maintenanceMode: Boolean(data.settings.maintenanceMode),
          maintenanceMessage: data.settings.maintenanceMessage || "",
          announcement: data.settings.announcement || "",
        }),
      )
      .catch((e) => setError(apiMessage(e)))
      .finally(() => setBusy(false));
  }, []);
  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const data = await api("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setForm({ ...form, ...data.settings });
      setMessage("Website settings saved to MongoDB.");
    } catch (e) {
      setError(apiMessage(e));
    } finally {
      setSaving(false);
    }
  };
  const saveProfile = (event) => {
    event.preventDefault();
    setProfileError("");
    setProfileMessage("");
    const displayName = profile.displayName.trim();
    if (displayName.length < 2 || displayName.length > 60) {
      setProfileError("Name must be between 2 and 60 characters.");
      return;
    }
    dispatch(updateAdminProfile({ displayName, avatar: profile.avatar }));
    setProfileMessage("Your profile is saved on this device.");
  };
  const uploadAvatar = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setProfileError("");
    setProfileMessage("");
    if (!file.type.startsWith("image/")) {
      setProfileError("Choose an image file.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setProfileError("Choose an image smaller than 8 MB.");
      return;
    }
    try {
      const image = await createImageBitmap(file);
      const side = 256;
      const scale = Math.max(side / image.width, side / image.height);
      const canvas = document.createElement("canvas");
      canvas.width = side;
      canvas.height = side;
      const context = canvas.getContext("2d");
      context.drawImage(
        image,
        (side - image.width * scale) / 2,
        (side - image.height * scale) / 2,
        image.width * scale,
        image.height * scale,
      );
      image.close();
      setProfile({ ...profile, avatar: canvas.toDataURL("image/jpeg", 0.78) });
    } catch {
      setProfileError("That image could not be opened. Try another file.");
    }
  };
  return (
    <>
      <PageHeading
        eyebrow="DATENEXA CONFIGURATION"
        title="Website settings"
        description="Manage your profile and the DateNexa site controls."
      />
      <form className="panel profile-panel" onSubmit={saveProfile}>
        <div className="panel-heading">
          <div>
            <h2>Admin profile</h2>
            <p>Update the name and photo shown in your dashboard.</p>
          </div>
          <span className="saved-lock">◈ &nbsp; Private to your browser</span>
        </div>
        <div className="profile-editor">
          <AdminAvatar
            user={{
              ...user,
              displayName: profile.displayName,
              avatar: profile.avatar,
            }}
            large
          />
          <div className="profile-fields">
            <label className="settings-field profile-name-field">
              Display name
              <input
                maxLength="60"
                required
                value={profile.displayName}
                onChange={(e) =>
                  setProfile({ ...profile, displayName: e.target.value })
                }
              />
            </label>
            <div className="profile-buttons">
              <label className="upload-button">
                Upload photo
                <input type="file" accept="image/*" onChange={uploadAvatar} />
              </label>
              {profile.avatar && (
                <button
                  type="button"
                  className="remove-photo"
                  onClick={() => setProfile({ ...profile, avatar: "" })}
                >
                  Remove photo
                </button>
              )}
              <span>Square crop · up to 8 MB</span>
            </div>
          </div>
        </div>
        {profileError && (
          <div className="form-message error profile-message">
            {profileError}
          </div>
        )}
        {profileMessage && (
          <div className="form-message success profile-message">
            {profileMessage}
          </div>
        )}
        <div className="settings-actions">
          <span>Profile name and photo are saved locally on this device.</span>
          <button className="primary-button compact">
            Save profile <span>→</span>
          </button>
        </div>
      </form>
      <form className="panel settings-panel" onSubmit={save}>
        <div className="panel-heading">
          <div>
            <h2>Site controls</h2>
            <p>Changes are saved in your MongoDB adminDashboard record.</p>
          </div>
          <span className="saved-lock">◈ &nbsp; Admin only</span>
        </div>
        {busy ? (
          <p className="empty-state">Loading settings…</p>
        ) : (
          <>
            <label className="settings-field">
              Website name
              <input
                maxLength="80"
                required
                value={form.siteName}
                onChange={(e) => setForm({ ...form, siteName: e.target.value })}
              />
            </label>
            <label className="settings-field">
              Announcement{" "}
              <span className="field-hint">
                Shown wherever website announcements are connected
              </span>
              <textarea
                rows="3"
                maxLength="500"
                value={form.announcement}
                onChange={(e) =>
                  setForm({ ...form, announcement: e.target.value })
                }
                placeholder="Share an update with your members"
              />
            </label>
            <label className="settings-field">
              Maintenance message
              <textarea
                rows="3"
                maxLength="500"
                value={form.maintenanceMessage}
                onChange={(e) =>
                  setForm({ ...form, maintenanceMessage: e.target.value })
                }
              />
            </label>
            <div className="maintenance-row">
              <div>
                <strong>Maintenance mode</strong>
                <p>Mark the website as temporarily under maintenance.</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={form.maintenanceMode}
                className={`toggle ${form.maintenanceMode ? "on" : ""}`}
                onClick={() =>
                  setForm({ ...form, maintenanceMode: !form.maintenanceMode })
                }
              >
                <span />
              </button>
            </div>
            {error && <div className="form-message error">{error}</div>}
            {message && <div className="form-message success">{message}</div>}
            <div className="settings-actions">
              <span>Only the administrator can update these settings.</span>
              <button className="primary-button compact" disabled={saving}>
                {saving ? "Saving…" : "Save changes"} <span>→</span>
              </button>
            </div>
          </>
        )}
      </form>
    </>
  );
}

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function EyeIcon({ hidden }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.6" />
      {hidden && <path d="m4 4 16 16" />}
    </svg>
  );
}

function AdminAvatar({ user, small = false, large = false }) {
  const name = user.displayName || user.name || user.email || "A";
  return (
    <div className={`avatar${small ? " small" : ""}${large ? " large" : ""}`}>
      {user.avatar ? (
        <img src={user.avatar} alt={`${name} profile`} />
      ) : (
        name.slice(0, 1).toUpperCase()
      )}
    </div>
  );
}

function LogoutIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 17l5-5-5-5M15 12H3" />
      <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
    </svg>
  );
}
