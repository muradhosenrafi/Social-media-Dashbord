import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { api, apiMessage } from "../lib/index.js";
import { updateAdminProfile } from "../store/index.js";
import { AdminAvatar, PageHeading } from "../components/common/index.js";

export default function SettingsPage({ user }) {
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
            user={{ ...user, displayName: profile.displayName, avatar: profile.avatar }}
            large
          />
          <div className="profile-fields">
            <label className="settings-field profile-name-field">
              Display name
              <input
                maxLength="60"
                required
                value={profile.displayName}
                onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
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
        {profileError && <div className="form-message error profile-message">{profileError}</div>}
        {profileMessage && <div className="form-message success profile-message">{profileMessage}</div>}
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
                onChange={(e) => setForm({ ...form, announcement: e.target.value })}
                placeholder="Share an update with your members"
              />
            </label>
            <label className="settings-field">
              Maintenance message
              <textarea
                rows="3"
                maxLength="500"
                value={form.maintenanceMessage}
                onChange={(e) => setForm({ ...form, maintenanceMessage: e.target.value })}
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
                onClick={() => setForm({ ...form, maintenanceMode: !form.maintenanceMode })}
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
