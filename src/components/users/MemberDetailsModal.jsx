import { useEffect, useState } from "react";
import { api, apiMessage, formatDate } from "../../lib/index.js";
import { DetailField } from "../common/index.js";

export default function MemberDetailsModal({ userId, onClose, onReviewed, onDeleted }) {
  const [data, setData] = useState(null);
  const [documents, setDocuments] = useState(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [reviewNote, setReviewNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [nidNumber, setNidNumber] = useState("");
  const [savingNid, setSavingNid] = useState(false);
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState(false);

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
        member: { ...current.member, identityVerified: response.identityVerified },
        verification: response.verification || current.verification,
      }));
      setDocuments((current) =>
        current
          ? {
              ...current,
              status,
              reviewNote,
              reviewedAt: response.verification?.reviewedAt || new Date().toISOString(),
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
        setMessage("Duplicate NID detected. This member was marked unverified.");
      } else {
        setMessage(response.message || "NID fingerprint registered for duplicate checks.");
      }
      setNidNumber("");
      onReviewed();
    } catch (requestError) {
      setError(apiMessage(requestError));
    } finally {
      setSavingNid(false);
    }
  };

  const deleteMember = async () => {
    if (!member || deleting) return;
    const confirmation = window.prompt(
      `This permanently deletes @${member.username} and all linked profile, identity, social, and settled payment data. Active bookings, unresolved payments, or wallet balances must be cleared first. Type DELETE to continue.`,
    );
    if (confirmation !== "DELETE") return;
    setDeleting(true);
    setError("");
    setMessage("");
    try {
      await api(`/api/admin/users/${encodeURIComponent(userId)}`, { method: "DELETE" });
      onDeleted?.();
    } catch (requestError) {
      setError(apiMessage(requestError));
      setDeleting(false);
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
      <section className="member-detail" role="dialog" aria-modal="true" aria-label="Member details">
        <header className="member-detail-header">
          <div>
            <span className="eyebrow">MEMBER PROFILE</span>
            <h2>{busy ? "Loading member…" : member?.name || "Member details"}</h2>
          </div>
          <button className="detail-close" onClick={onClose} aria-label="Close member details">
            ×
          </button>
        </header>
        {error && <div className="form-message error detail-feedback">{error}</div>}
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
                  {member.identityVerified ? "Identity verified" : "Identity unverified"}
                </span>
              </div>
            </div>
            {member.coverPhoto && (
              <img className="member-cover" src={member.coverPhoto} alt="Profile cover" />
            )}
            <div className="detail-section">
              <h3>Account details</h3>
              <div className="detail-grid">
                <DetailField label="Email" value={member.email} />
                <DetailField label="Phone" value={member.phone} />
                <DetailField label="Date of birth" value={formatDate(member.dob)} />
                <DetailField label="Gender" value={member.gender} />
                <DetailField label="Relationship" value={member.relationship} />
                <DetailField label="Joined" value={formatDate(member.createdAt)} />
                <DetailField label="Email account" value={member.isVerified ? "Verified" : "Unverified"} />
                <DetailField label="Location" value={location} />
                <DetailField label="Location source" value={member.location?.source} />
                <DetailField label="Last profile update" value={formatDate(member.updatedAt)} />
              </div>
            </div>
            <div className="detail-section">
              <h3>Identity documents</h3>
              {documents ? (
                <>
                  <div className="identity-image-grid">
                    <figure>
                      <img src={documents.nidImage.dataUrl} alt="Member submitted identity document" />
                      <figcaption>NID · {documents.nidImage.fileName}</figcaption>
                    </figure>
                    <figure>
                      <img src={documents.faceImage.dataUrl} alt="Member submitted selfie" />
                      <figcaption>Selfie · {documents.faceImage.fileName}</figcaption>
                    </figure>
                  </div>
                  <p className="submitted-meta">
                    Submitted name: <strong>{documents.submittedName}</strong> · DOB:{" "}
                    {documents.submittedBirthday} · Gender: {documents.submittedGender} ·{" "}
                    {formatDate(documents.submittedAt)}
                  </p>
                  {documents.hasNidFingerprint ? (
                    <p className="detail-muted">
                      NID fingerprint registered. Duplicate numbers will be detected.
                    </p>
                  ) : (
                    <form className="nid-fingerprint-form" onSubmit={registerNid}>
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
                            setNidNumber(event.target.value.replace(/[^0-9০-৯\s-]/g, ""))
                          }
                          placeholder="Enter the number printed on the NID"
                        />
                        <span>
                          The raw number is not saved; only a protected fingerprint is stored for
                          duplicate checks.
                        </span>
                      </label>
                      <button className="primary-button compact" disabled={savingNid || !nidNumber.trim()}>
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
                <select value={decision} onChange={updateDecision} disabled={saving}>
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
            <div className="detail-section account-delete-section">
              <h3>Permanently delete account</h3>
              <p>This removes the member, identity documents, profile media, posts, friendships, notifications, and settled account records. Active financial activity must be resolved first.</p>
              <button type="button" className="account-delete-button" onClick={deleteMember} disabled={deleting || saving || savingNid}>
                {deleting ? "Deleting account…" : "Delete member and all linked data"}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
