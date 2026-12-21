import { useEffect, useState } from "react";
import { api, apiMessage } from "../lib/index.js";

export default function PartnerApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [reasons, setReasons] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;
    api("/api/admin/partners/applications")
      .then((data) => {
        if (active) setApplications(data.applications || []);
      })
      .catch((err) => {
        if (active) setError(apiMessage(err));
      });
    return () => {
      active = false;
    };
  }, [reload]);

  async function review(profile, action) {
    const reason = (reasons[profile.id] || "").trim();
    if (!reason) {
      setError("Enter a reason for each partner decision.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await api(`/api/admin/partners/${profile.id}/review`, {
        method: "PATCH",
        headers: { "Idempotency-Key": crypto.randomUUID() },
        body: JSON.stringify({ action, reason }),
      });
      setNotice(`Partner application ${action}d.`);
      setReload((value) => value + 1);
    } catch (err) {
      setError(apiMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel" style={{ padding: 24 }}>
      <div className="finance-panel-head">
        <div>
          <h2>Partner applications</h2>
          <p>Review each application and record a decision reason.</p>
        </div>
      </div>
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
      {applications.length === 0 ? (
        <p className="finance-empty">
          No partner applications are awaiting review.
        </p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>APPLICANT</th>
                <th>PROFILE</th>
                <th>SERVICES</th>
                <th>REVIEW REASON</th>
                <th>DECISION</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((profile) => (
                <tr key={profile.id}>
                  <td>
                    <strong>{profile.name}</strong>
                    <br />
                    <small>@{profile.username}</small>
                  </td>
                  <td>{profile.bio || "No bio supplied"}</td>
                  <td>
                    {profile.services.length
                      ? profile.services
                          .map(
                            (service) =>
                              `${service.name} · ৳${(service.pricePaisa / 100).toLocaleString("en-BD")}`,
                          )
                          .join(", ")
                      : "No services supplied"}
                  </td>
                  <td>
                    <textarea
                      aria-label={`Review reason for ${profile.name}`}
                      aria-required="true"
                      maxLength={1000}
                      value={reasons[profile.id] || ""}
                      placeholder="Enter why you are approving or rejecting this application."
                      onChange={(event) =>
                        setReasons({
                          ...reasons,
                          [profile.id]: event.target.value,
                        })
                      }
                    />
                  </td>
                  <td>
                    <div className="finance-actions">
                      <button
                        className="approve"
                        disabled={busy || !(reasons[profile.id] || "").trim()}
                        onClick={() => review(profile, "approve")}
                      >
                        Approve
                      </button>
                      <button
                        className="reject"
                        disabled={busy || !(reasons[profile.id] || "").trim()}
                        onClick={() => review(profile, "reject")}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
