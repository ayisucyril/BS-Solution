import { useState } from "react";

const CAMPAIGNS = [
  { id: 1, name: "Summer Sale Promo", type: "SMS", status: "Completed", recipients: 15200, delivered: 14890, failed: 310, scheduled: "Apr 27, 2026 09:00", created: "Apr 25, 2026" },
  { id: 2, name: "Newsletter June", type: "Email", status: "Running", recipients: 8400, delivered: 7980, failed: 420, scheduled: "Apr 28, 2026 08:00", created: "Apr 27, 2026" },
  { id: 3, name: "WhatsApp Flash Deal", type: "WhatsApp", status: "Completed", recipients: 3600, delivered: 3540, failed: 60, scheduled: "Apr 26, 2026 12:00", created: "Apr 24, 2026" },
  { id: 4, name: "Birthday Wishes", type: "SMS", status: "Scheduled", recipients: 2100, delivered: 0, failed: 0, scheduled: "Apr 30, 2026 10:00", created: "Apr 28, 2026" },
  { id: 5, name: "Product Launch", type: "Email", status: "Draft", recipients: 0, delivered: 0, failed: 0, scheduled: "—", created: "Apr 28, 2026" },
  { id: 6, name: "Loyalty Rewards", type: "WhatsApp", status: "Paused", recipients: 5600, delivered: 3100, failed: 80, scheduled: "Apr 28, 2026 14:00", created: "Apr 26, 2026" },
];

const TEMPLATES = [
  { id: 1, name: "Welcome Message", type: "SMS", content: "Hi {{name}}, welcome to {{company}}! 🎉 Get 20% off your first order with code: WELCOME20. Shop now: {{link}}" },
  { id: 2, name: "Flash Sale Alert", type: "SMS", content: "⚡ FLASH SALE! {{name}}, get up to {{discount}}% off today only! Offer ends {{expiry}}. Click: {{link}}" },
  { id: 3, name: "Appointment Reminder", type: "SMS", content: "Hi {{name}}, reminder: You have an appointment on {{date}} at {{time}}. Reply CANCEL to cancel." },
  { id: 4, name: "Newsletter Header", type: "Email", content: "Dear {{name}},\n\nWe're excited to share our latest updates with you..." },
];

const TYPE_COLORS = {
  SMS: { bg: "rgba(139,92,246,0.1)", color: "var(--violet-400)", icon: "📱" },
  Email: { bg: "rgba(249,115,22,0.1)", color: "var(--orange-400)", icon: "✉️" },
  WhatsApp: { bg: "rgba(37,211,102,0.1)", color: "#25d366", icon: "💬" },
};

const STATUS_BADGE = {
  Completed: "badge-success",
  Running: "badge-info",
  Scheduled: "badge-warning",
  Draft: "badge-gray",
  Failed: "badge-danger",
  Paused: "badge-orange",
};

// Campaign Creator Wizard
const CampaignWizard = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", type: "SMS", group: "All Contacts", senderId: "",
    subject: "", message: "", template: "", schedule: "now",
    scheduledAt: "", personalizeVars: true,
  });
  const [preview, setPreview] = useState(false);

  const STEPS = ["Campaign Details", "Message", "Schedule", "Review & Send"];

  const previewText = (form.message || "")
    .replace(/{{name}}/g, "Kwame Mensah")
    .replace(/{{company}}/g, "BulkSend Pro")
    .replace(/{{link}}/g, "https://example.com")
    .replace(/{{discount}}/g, "30");

  const insertVar = (v) => {
    setForm(f => ({ ...f, message: f.message + `{{${v}}}` }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-lg" onClick={e => e.stopPropagation()} style={{ maxWidth: 820 }}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">Create New Campaign</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Step indicator */}
        <div style={{ padding: "16px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            {STEPS.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none" }}>
                <div
                  style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: step > i + 1 ? "var(--violet-600)" : step === i + 1 ? "var(--violet-600)" : "var(--bg-input)",
                    border: `2px solid ${step >= i + 1 ? "var(--violet-500)" : "var(--border-color)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 700, flexShrink: 0,
                    color: step >= i + 1 ? "white" : "var(--text-muted)",
                    transition: "var(--transition)"
                  }}
                >
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <div style={{ fontSize: 11, fontWeight: 600, color: step === i + 1 ? "var(--violet-400)" : "var(--text-muted)", marginLeft: 6, whiteSpace: "nowrap" }}>
                  {s}
                </div>
                {i < STEPS.length - 1 && (
                  <div style={{
                    flex: 1, height: 2, margin: "0 12px",
                    background: step > i + 1 ? "var(--violet-600)" : "var(--border-color)",
                    transition: "var(--transition)"
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="modal-body">
          {/* Step 1: Details */}
          {step === 1 && (
            <div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Campaign Name *</label>
                  <input className="form-input" placeholder="e.g. Summer Sale 2026"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Channel *</label>
                  <div style={{ display: "flex", gap: 10 }}>
                    {["SMS", "Email", "WhatsApp"].map(t => (
                      <button
                        key={t}
                        onClick={() => setForm({ ...form, type: t })}
                        style={{
                          flex: 1, padding: "10px 0", borderRadius: "var(--radius-sm)",
                          border: `2px solid ${form.type === t ? "var(--violet-500)" : "var(--border-color)"}`,
                          background: form.type === t ? "rgba(139,92,246,0.1)" : "var(--bg-input)",
                          cursor: "pointer", fontSize: 12, fontWeight: 700,
                          color: form.type === t ? "var(--violet-400)" : "var(--text-muted)",
                          transition: "var(--transition)"
                        }}
                      >
                        <div style={{ fontSize: 18 }}>{TYPE_COLORS[t].icon}</div>
                        <div>{t}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Contact Group</label>
                  <select className="form-select" value={form.group} onChange={e => setForm({ ...form, group: e.target.value })}>
                    <option>All Contacts</option>
                    <option>Customers</option>
                    <option>Prospects</option>
                    <option>Newsletter</option>
                    <option>VIP</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Sender ID</label>
                  <input className="form-input" placeholder="e.g. MYCOMPANY"
                    value={form.senderId} onChange={e => setForm({ ...form, senderId: e.target.value })} />
                </div>
              </div>

              {form.type === "Email" && (
                <div className="form-group">
                  <label className="form-label">Email Subject *</label>
                  <input className="form-input" placeholder="e.g. 🔥 Exclusive Summer Deals Just For You!"
                    value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                </div>
              )}
            </div>
          )}

          {/* Step 2: Message */}
          {step === 2 && (
            <div>
              <div style={{ display: "flex", gap: 20 }}>
                {/* Left: Composer */}
                <div style={{ flex: 1 }}>
                  <div className="form-group">
                    <label className="form-label">Message Template (Optional)</label>
                    <select className="form-select" onChange={e => {
                      const t = TEMPLATES.find(t => t.id === parseInt(e.target.value));
                      if (t) setForm({ ...form, message: t.content });
                    }}>
                      <option value="">Select a template...</option>
                      {TEMPLATES.filter(t => t.type === form.type).map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <label className="form-label" style={{ margin: 0 }}>Message *</label>
                      <span style={{ fontSize: 11, color: form.message.length > 160 ? "#f87171" : "var(--text-muted)" }}>
                        {form.message.length} / {form.type === "SMS" ? "160 chars" : "∞"}
                      </span>
                    </div>
                    <textarea
                      className="form-textarea"
                      placeholder={`Write your ${form.type} message here...\nUse {{name}}, {{company}}, {{link}} for personalization`}
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      style={{ minHeight: 140 }}
                    />
                  </div>

                  {/* Variables */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      Insert Variable
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {["name", "email", "phone", "company", "link", "discount", "date", "code"].map(v => (
                        <button key={v} className="btn btn-ghost btn-sm" onClick={() => insertVar(v)}
                          style={{ fontFamily: "monospace", fontSize: 11 }}>
                          {"{{" + v + "}}"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Preview */}
                <div style={{ width: 220 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10 }}>
                    Live Preview
                  </div>
                  {/* Phone mockup */}
                  <div style={{
                    background: "var(--bg-primary)", border: "3px solid var(--border-color)",
                    borderRadius: 20, padding: "20px 12px 30px", position: "relative"
                  }}>
                    {/* Speaker */}
                    <div style={{ width: 40, height: 4, background: "var(--border-color)", borderRadius: 99, margin: "0 auto 16px" }} />
                    <div style={{
                      background: form.type === "SMS" ? "#1a1030" : form.type === "WhatsApp" ? "#0b1420" : "#f4f4f5",
                      borderRadius: 12, minHeight: 120, padding: 12
                    }}>
                      {form.type === "SMS" && (
                        <div style={{
                          background: "var(--violet-700)", borderRadius: "12px 12px 12px 4px",
                          padding: "10px 12px", fontSize: 12, lineHeight: 1.5
                        }}>
                          {previewText || <span style={{ color: "var(--violet-400)", fontStyle: "italic" }}>Your message will appear here...</span>}
                        </div>
                      )}
                      {form.type === "WhatsApp" && (
                        <div style={{
                          background: "#1e5631", borderRadius: "12px 12px 12px 4px",
                          padding: "10px 12px", fontSize: 12, lineHeight: 1.5, color: "white"
                        }}>
                          {previewText || <span style={{ color: "#34d399", fontStyle: "italic" }}>Your message will appear here...</span>}
                        </div>
                      )}
                      {form.type === "Email" && (
                        <div style={{ fontSize: 12, color: "#111827", lineHeight: 1.5 }}>
                          {previewText || <span style={{ color: "#6b7280", fontStyle: "italic" }}>Your email will appear here...</span>}
                        </div>
                      )}
                    </div>
                    <div style={{ width: 30, height: 30, background: "var(--border-color)", borderRadius: "50%", margin: "16px auto 0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>⊙</div>
                  </div>

                  <div style={{ marginTop: 14, padding: "10px 14px", background: "rgba(139,92,246,0.05)", border: "1px solid rgba(139,92,246,0.1)", borderRadius: "var(--radius-sm)" }}>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Estimated Cost</div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800, color: "var(--orange-400)" }}>
                      GHS {form.type === "SMS" ? "1.20" : form.type === "Email" ? "0.05" : "0.80"}/msg
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Schedule */}
          {step === 3 && (
            <div>
              <div className="form-group">
                <label className="form-label">Send Timing</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                  {[
                    { value: "now", label: "Send Immediately", icon: "⚡", desc: "Send as soon as you confirm" },
                    { value: "schedule", label: "Schedule Later", icon: "📅", desc: "Pick a specific date and time" },
                    { value: "draft", label: "Save as Draft", icon: "💾", desc: "Come back and send later" },
                  ].map(opt => (
                    <div
                      key={opt.value}
                      onClick={() => setForm({ ...form, schedule: opt.value })}
                      style={{
                        padding: "16px", borderRadius: "var(--radius-md)", cursor: "pointer",
                        border: `2px solid ${form.schedule === opt.value ? "var(--violet-500)" : "var(--border-color)"}`,
                        background: form.schedule === opt.value ? "rgba(139,92,246,0.08)" : "var(--bg-input)",
                        transition: "var(--transition)", textAlign: "center"
                      }}
                    >
                      <div style={{ fontSize: 28, marginBottom: 8 }}>{opt.icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: form.schedule === opt.value ? "var(--violet-400)" : "var(--text-primary)", marginBottom: 4 }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{opt.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {form.schedule === "schedule" && (
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Date</label>
                    <input className="form-input" type="date" min={new Date().toISOString().split("T")[0]} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Time</label>
                    <input className="form-input" type="time" />
                  </div>
                </div>
              )}

              <div style={{ marginTop: 8 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 12 }}>
                  Sending Options
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { label: "Enable message personalization", desc: "Replace {{variables}} with contact data", checked: true },
                    { label: "Auto-retry failed messages", desc: "Retry up to 3 times on failure", checked: true },
                    { label: "Track link clicks", desc: "Shorten URLs and track open rates", checked: false },
                    { label: "Deduplicate contacts", desc: "Skip contacts already in this campaign", checked: true },
                  ].map((opt, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 14px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-color)" }}>
                      <label className="toggle-switch" style={{ marginTop: 2 }}>
                        <input type="checkbox" defaultChecked={opt.checked} />
                        <span className="toggle-track" />
                      </label>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{opt.label}</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{opt.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div>
              <div style={{
                background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.15)",
                borderRadius: "var(--radius-md)", padding: "14px 18px", marginBottom: 20,
                display: "flex", alignItems: "center", gap: 12
              }}>
                <span style={{ fontSize: 24 }}>✅</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#34d399" }}>Ready to send!</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Please review the details below before confirming.</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                {[
                  ["Campaign Name", form.name || "Not set"],
                  ["Channel", form.type],
                  ["Contact Group", form.group],
                  ["Sender ID", form.senderId || "Default"],
                  ["Timing", form.schedule === "now" ? "Immediately" : form.schedule === "schedule" ? "Scheduled" : "Draft"],
                  ["Estimated Recipients", "45,200"],
                ].map(([label, val]) => (
                  <div key={label} style={{ padding: "12px 14px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-color)" }}>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{val}</div>
                  </div>
                ))}
              </div>

              <div style={{ padding: "14px 16px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-color)", marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Message Preview</div>
                <div style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-secondary)" }}>
                  {previewText || <span style={{ fontStyle: "italic", color: "var(--text-muted)" }}>No message set</span>}
                </div>
              </div>

              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 16px", background: "rgba(249,115,22,0.06)", border: "1px solid rgba(249,115,22,0.15)",
                borderRadius: "var(--radius-md)"
              }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--orange-400)" }}>Estimated Cost</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>45,200 × GHS {form.type === "SMS" ? "0.05" : form.type === "Email" ? "0.02" : "0.08"} / message</div>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: "var(--orange-400)" }}>
                  GHS {(45200 * (form.type === "SMS" ? 0.05 : form.type === "Email" ? 0.02 : 0.08)).toFixed(2)}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {step > 1 && (
            <button className="btn btn-ghost" onClick={() => setStep(s => s - 1)}>← Back</button>
          )}
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          {step < 4 ? (
            <button className="btn btn-primary" onClick={() => setStep(s => s + 1)}>
              Next →
            </button>
          ) : (
            <button className="btn btn-orange" onClick={onClose}>
              {form.schedule === "now" ? "🚀 Launch Campaign" : form.schedule === "schedule" ? "📅 Schedule Campaign" : "💾 Save Draft"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default function Campaigns() {
  const [tab, setTab] = useState("all");
  const [showCreate, setShowCreate] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = CAMPAIGNS.filter(c => {
    if (tab !== "all" && c.status.toLowerCase() !== tab) return false;
    return c.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Campaigns</h1>
          <p className="page-subtitle">Create and manage SMS, Email, and WhatsApp campaigns</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-ghost">📋 Templates</button>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}>+ New Campaign</button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(5, 1fr)" }}>
        {[
          { label: "All", count: 6, color: "var(--text-primary)" },
          { label: "Running", count: 1, color: "var(--violet-400)" },
          { label: "Completed", count: 2, color: "#34d399" },
          { label: "Scheduled", count: 1, color: "#fbbf24" },
          { label: "Draft", count: 2, color: "var(--text-muted)" },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: "14px 18px", textAlign: "center", cursor: "pointer" }}
            onClick={() => setTab(s.label.toLowerCase())}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, color: s.color }}>{s.count}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs + Search */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
        <div className="tabs" style={{ marginBottom: 0 }}>
          {["all", "running", "completed", "scheduled", "draft", "paused"].map(t => (
            <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="topbar-search" style={{ marginLeft: "auto" }}>
          <span style={{ color: "var(--text-muted)" }}>🔍</span>
          <input placeholder="Search campaigns..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Campaign Cards */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📣</div>
          <div className="empty-title">No campaigns found</div>
          <div className="empty-desc">Create your first campaign to start reaching your audience.</div>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}>+ Create Campaign</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map(c => {
            const type = TYPE_COLORS[c.type];
            const rate = c.recipients > 0 ? ((c.delivered / c.recipients) * 100).toFixed(1) : null;
            return (
              <div key={c.id} className="card" style={{ padding: "20px 24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  {/* Type icon */}
                  <div style={{
                    width: 44, height: 44, borderRadius: "var(--radius-md)", flexShrink: 0,
                    background: type.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22
                  }}>
                    {type.icon}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>{c.name}</div>
                      <span className={`badge ${STATUS_BADGE[c.status]}`}>{c.status}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {c.type} · Scheduled: {c.scheduled} · Created: {c.created}
                    </div>
                  </div>

                  {/* Stats */}
                  <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                    {[
                      { label: "Recipients", value: c.recipients.toLocaleString() },
                      { label: "Delivered", value: c.delivered.toLocaleString(), color: "#34d399" },
                      { label: "Failed", value: c.failed.toLocaleString(), color: c.failed > 0 ? "#f87171" : undefined },
                    ].map(s => (
                      <div key={s.label} style={{ textAlign: "center" }}>
                        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: s.color || "var(--text-primary)" }}>{s.value}</div>
                        <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 600 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery rate */}
                  {rate && (
                    <div style={{ minWidth: 100 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 4 }}>
                        <span style={{ color: "var(--text-muted)" }}>Delivery</span>
                        <span style={{ fontWeight: 700 }}>{rate}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill violet" style={{ width: `${rate}%` }} />
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <button className="btn btn-ghost btn-sm">📊 Report</button>
                    {c.status === "Draft" && <button className="btn btn-primary btn-sm">🚀 Send</button>}
                    {c.status === "Running" && <button className="btn btn-danger btn-sm">⏸ Pause</button>}
                    {c.status === "Paused" && <button className="btn btn-primary btn-sm">▶ Resume</button>}
                    <button className="btn btn-ghost btn-sm">⋯</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showCreate && <CampaignWizard onClose={() => setShowCreate(false)} />}
    </div>
  );
}
