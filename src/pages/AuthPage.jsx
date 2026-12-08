import { useState } from "react";
import { apiMessage } from "../lib/index.js";
import { EyeIcon } from "../components/common/index.js";

const FIELD_LABELS = {
  name: "Full name",
  email: "Admin email",
  password: "Password",
  confirmPassword: "Confirm password",
  setupKey: "Admin setup key",
};

export default function AuthPage({ title, subtitle, fields, submitLabel, onSubmit, footer }) {
  const [form, setForm] = useState({});
  const [visibleSecrets, setVisibleSecrets] = useState({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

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
                field.toLowerCase().includes("password") || field === "setupKey";
              return (
                <label key={field}>
                  {FIELD_LABELS[field]}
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
                      onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                      placeholder={
                        field === "setupKey"
                          ? "Enter the key supplied by your server admin"
                          : `Enter your ${FIELD_LABELS[field].toLowerCase()}`
                      }
                    />
                    {isSecret && (
                      <button
                        type="button"
                        className="password-toggle"
                        aria-label={
                          visibleSecrets[field]
                            ? `Hide ${FIELD_LABELS[field].toLowerCase()}`
                            : `Show ${FIELD_LABELS[field].toLowerCase()}`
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
