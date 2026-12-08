import { useEffect, useState } from "react";
import { api, apiMessage } from "../lib/index.js";
import { PageHeading } from "../components/common/index.js";

export default function AttentionPage() {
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
      current.map((message, i) => (i === index ? { ...message, ...changes } : message)),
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
    setMessages((current) => [...current, { id: `new-${Date.now()}`, text: "", enabled: true }]);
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
      setNotice("Attention messages saved. The website ticker will update on its next load.");
    } catch (e) {
      setError(apiMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const activeMessages = messages.filter((message) => message.enabled && message.text.trim());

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
                <article className={`attention-item ${message.enabled ? "" : "disabled"}`} key={message.id}>
                  <div className="attention-item-top">
                    <span className="attention-number">{String(index + 1).padStart(2, "0")}</span>
                    <div className="attention-item-actions">
                      <button type="button" className="order-button" aria-label="Move message up" title="Move up" disabled={index === 0} onClick={() => moveMessage(index, -1)}>↑</button>
                      <button type="button" className="order-button" aria-label="Move message down" title="Move down" disabled={index === messages.length - 1} onClick={() => moveMessage(index, 1)}>↓</button>
                      <button
                        type="button"
                        className={`message-state ${message.enabled ? "enabled" : ""}`}
                        role="switch"
                        aria-checked={message.enabled}
                        onClick={() => changeMessage(index, { enabled: !message.enabled })}
                      >
                        <span />
                        {message.enabled ? "Visible" : "Hidden"}
                      </button>
                      <button type="button" className="delete-message" aria-label="Delete message" title="Delete message" onClick={() => removeMessage(index)}>×</button>
                    </div>
                  </div>
                  <textarea
                    required
                    rows="2"
                    maxLength="240"
                    value={message.text}
                    onChange={(event) => changeMessage(index, { text: event.target.value })}
                    placeholder="Write an important message for your visitors…"
                  />
                  <span className="attention-count">{message.text.length} / 240</span>
                </article>
              ))}
            </div>
            {messages.length < 20 && (
              <button type="button" className="add-attention" onClick={addMessage}>
                <span>＋</span> Add attention message
              </button>
            )}
            {error && <div className="form-message error attention-feedback">{error}</div>}
            {notice && <div className="form-message success attention-feedback">{notice}</div>}
            <div className="settings-actions attention-save">
              <span>Changes are saved to MongoDB and appear in the public ticker.</span>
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
