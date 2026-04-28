import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const TRANSACTIONS = [
  { id: 1, type: "credit", description: "Wallet Top-Up (MoMo)", amount: "+GHS 500.00", date: "Apr 27, 2026", status: "Completed", ref: "TXN-2026042701" },
  { id: 2, type: "debit", description: "Summer Sale Promo — 14,890 SMS", amount: "-GHS 744.50", date: "Apr 27, 2026", status: "Completed", ref: "TXN-2026042702" },
  { id: 3, type: "debit", description: "Newsletter June — 7,980 Emails", amount: "-GHS 159.60", date: "Apr 28, 2026", status: "Completed", ref: "TXN-2026042801" },
  { id: 4, type: "credit", description: "Wallet Top-Up (Card)", amount: "+GHS 1,000.00", date: "Apr 20, 2026", status: "Completed", ref: "TXN-2026042001" },
  { id: 5, type: "debit", description: "WhatsApp Flash Deal — 3,540 messages", amount: "-GHS 283.20", date: "Apr 26, 2026", status: "Completed", ref: "TXN-2026042601" },
  { id: 6, type: "credit", description: "Refund — Failed Messages", amount: "+GHS 15.50", date: "Apr 26, 2026", status: "Completed", ref: "TXN-2026042602" },
];

const PRICING = [
  { channel: "SMS", price: "GHS 0.05", icon: "📱", color: "var(--violet-500)", description: "Per SMS (up to 160 chars)" },
  { channel: "Email", price: "GHS 0.02", icon: "✉️", color: "var(--orange-400)", description: "Per email sent" },
  { channel: "WhatsApp", price: "GHS 0.08", icon: "💬", color: "#25d366", description: "Per WhatsApp message" },
];

const TOP_UP_AMOUNTS = [50, 100, 250, 500, 1000, 2000];

export default function Billing() {
  const { user } = useAuth();
  const [tab, setTab] = useState("overview");
  const [showTopUp, setShowTopUp] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [payMethod, setPayMethod] = useState("momo");

  const finalAmount = customAmount ? parseFloat(customAmount) : topUpAmount;

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Billing & Credits</h1>
          <p className="page-subtitle">Manage your wallet, top up, and view transaction history</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-orange" onClick={() => setShowTopUp(true)}>💳 Top Up Wallet</button>
        </div>
      </div>

      {/* Wallet + Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginBottom: 28 }}>
        {/* Main wallet card */}
        <div style={{
          gridColumn: "1 / 3",
          background: "linear-gradient(135deg, var(--violet-900), var(--violet-700))",
          border: "1px solid rgba(139,92,246,0.3)",
          borderRadius: "var(--radius-xl)", padding: "28px",
          position: "relative", overflow: "hidden"
        }}>
          {/* Decorative circles */}
          <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(249,115,22,0.15)" }} />
          <div style={{ position: "absolute", bottom: -30, right: 40, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />

          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.7, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>
                  Wallet Balance
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 800, lineHeight: 1 }}>
                  GHS 1,250.00
                </div>
              </div>
              <div style={{ width: 52, height: 52, borderRadius: "var(--radius-md)", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>
                💰
              </div>
            </div>

            <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
              <div>
                <div style={{ fontSize: 10, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px" }}>SMS Credits</div>
                <div style={{ fontWeight: 700, marginTop: 2 }}>~25,000 msgs</div>
              </div>
              <div>
                <div style={{ fontSize: 10, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px" }}>WhatsApp Credits</div>
                <div style={{ fontWeight: 700, marginTop: 2 }}>~15,625 msgs</div>
              </div>
            </div>

            <button className="btn btn-orange" style={{ marginTop: 20 }} onClick={() => setShowTopUp(true)}>
              + Top Up
            </button>
          </div>
        </div>

        {/* Stats */}
        {[
          { label: "Spent This Month", value: "GHS 1,187.30", icon: "📉", color: "orange" },
          { label: "Messages This Month", value: "26,410", icon: "📨", color: "violet" },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-header">
              <div className="stat-label">{s.label}</div>
              <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            </div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {["overview", "transactions", "pricing", "api-keys"].map(t => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t === "api-keys" ? "API Keys" : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === "overview" && (
        <div>
          <div className="grid-2">
            {/* Monthly usage */}
            <div className="card">
              <div className="card-title">Monthly Usage</div>
              <div className="card-subtitle">Spending breakdown by channel</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
                {[
                  { label: "SMS", spent: 744.50, budget: 800, color: "var(--violet-500)" },
                  { label: "Email", spent: 159.60, budget: 200, color: "var(--orange-400)" },
                  { label: "WhatsApp", spent: 283.20, budget: 300, color: "#25d366" },
                ].map(u => (
                  <div key={u.label}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13 }}>
                      <span style={{ fontWeight: 600 }}>{u.label}</span>
                      <span>
                        <span style={{ fontWeight: 800 }}>GHS {u.spent.toFixed(2)}</span>
                        <span style={{ color: "var(--text-muted)" }}> / GHS {u.budget}</span>
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${(u.spent / u.budget) * 100}%`, background: u.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent transactions */}
            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div className="card-title" style={{ marginBottom: 0 }}>Recent Transactions</div>
                <button className="btn btn-ghost btn-sm" onClick={() => setTab("transactions")}>View all →</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {TRANSACTIONS.slice(0, 4).map(t => (
                  <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border-color)" }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "var(--radius-sm)", flexShrink: 0,
                      background: t.type === "credit" ? "rgba(52,211,153,0.15)" : "rgba(248,113,113,0.15)",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18
                    }}>
                      {t.type === "credit" ? "↓" : "↑"}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.description}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{t.date}</div>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: t.type === "credit" ? "#34d399" : "#f87171", flexShrink: 0 }}>
                      {t.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transactions Tab */}
      {tab === "transactions" && (
        <div>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <div className="topbar-search" style={{ flex: 1 }}>
              <span style={{ color: "var(--text-muted)" }}>🔍</span>
              <input placeholder="Search transactions..." />
            </div>
            <select className="form-select" style={{ width: 150 }}>
              <option>All Types</option>
              <option>Credits</option>
              <option>Debits</option>
            </select>
            <input className="form-input" type="date" style={{ width: 160 }} />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Reference</th>
                </tr>
              </thead>
              <tbody>
                {TRANSACTIONS.map(t => (
                  <tr key={t.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 30, height: 30, borderRadius: "var(--radius-sm)", flexShrink: 0,
                          background: t.type === "credit" ? "rgba(52,211,153,0.15)" : "rgba(248,113,113,0.1)",
                          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14
                        }}>
                          {t.type === "credit" ? "⬇" : "⬆"}
                        </div>
                        <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{t.description}</span>
                      </div>
                    </td>
                    <td style={{ fontWeight: 800, color: t.type === "credit" ? "#34d399" : "#f87171" }}>{t.amount}</td>
                    <td style={{ fontSize: 12 }}>{t.date}</td>
                    <td><span className="badge badge-success">{t.status}</span></td>
                    <td style={{ fontSize: 11, fontFamily: "monospace", color: "var(--text-muted)" }}>{t.ref}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pricing Tab */}
      {tab === "pricing" && (
        <div>
          <div className="grid-3" style={{ marginBottom: 28 }}>
            {PRICING.map(p => (
              <div key={p.channel} className="card" style={{ textAlign: "center", padding: "28px 20px" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{p.icon}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{p.channel}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 800, color: p.color, margin: "12px 0" }}>{p.price}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{p.description}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-title">Volume Discounts</div>
            <div className="card-subtitle">Send more, save more</div>
            <div className="table-wrap" style={{ border: "none", borderRadius: 0, marginTop: 8 }}>
              <table>
                <thead>
                  <tr>
                    <th>Volume</th>
                    <th>SMS Price</th>
                    <th>Email Price</th>
                    <th>WhatsApp Price</th>
                    <th>Savings</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["< 10,000", "GHS 0.050", "GHS 0.020", "GHS 0.080", "Standard"],
                    ["10,000 – 50,000", "GHS 0.045", "GHS 0.018", "GHS 0.072", "~10%"],
                    ["50,000 – 200,000", "GHS 0.040", "GHS 0.015", "GHS 0.064", "~20%"],
                    ["200,000+", "GHS 0.035", "GHS 0.012", "GHS 0.056", "~30%"],
                  ].map(([vol, sms, email, wa, save]) => (
                    <tr key={vol}>
                      <td style={{ fontWeight: 600 }}>{vol}</td>
                      <td>{sms}</td>
                      <td>{email}</td>
                      <td>{wa}</td>
                      <td>
                        {save === "Standard" ? (
                          <span className="badge badge-gray">Standard</span>
                        ) : (
                          <span className="badge badge-success">Save {save}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* API Keys Tab */}
      {tab === "api-keys" && (
        <div>
          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <div className="card-title">API Keys</div>
                <div className="card-subtitle" style={{ margin: 0 }}>Use these keys to integrate BulkSend with your applications</div>
              </div>
              <button className="btn btn-primary">+ Generate New Key</button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { name: "Production Key", key: "bms_live_sk_abc123def456ghi789jkl012", created: "Apr 1, 2026", lastUsed: "Apr 28, 2026", status: "Active" },
                { name: "Test Key", key: "bms_test_sk_xyz789abc123def456ghi0", created: "Mar 15, 2026", lastUsed: "Apr 20, 2026", status: "Active" },
              ].map((k, i) => (
                <div key={i} style={{ padding: "16px", background: "var(--bg-input)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-color)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{k.name}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                        Created: {k.created} · Last used: {k.lastUsed}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <span className="badge badge-success">{k.status}</span>
                      <button className="btn btn-danger btn-sm">Revoke</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", padding: "8px 14px", border: "1px solid var(--border-color)" }}>
                    <code style={{ flex: 1, fontSize: 12, fontFamily: "monospace", color: "var(--violet-300)", letterSpacing: "0.5px" }}>
                      {k.key.slice(0, 20)}••••••••••••••••
                    </code>
                    <button className="btn btn-ghost btn-sm">📋 Copy</button>
                    <button className="btn btn-ghost btn-sm">👁 Show</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Top Up Modal */}
      {showTopUp && (
        <div className="modal-overlay" onClick={() => setShowTopUp(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Top Up Wallet</div>
              <button className="modal-close" onClick={() => setShowTopUp(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Quick Select Amount</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                  {TOP_UP_AMOUNTS.map(a => (
                    <button
                      key={a}
                      onClick={() => { setTopUpAmount(a); setCustomAmount(""); }}
                      style={{
                        padding: "10px",
                        border: `2px solid ${topUpAmount === a && !customAmount ? "var(--violet-500)" : "var(--border-color)"}`,
                        borderRadius: "var(--radius-sm)",
                        background: topUpAmount === a && !customAmount ? "rgba(139,92,246,0.1)" : "var(--bg-input)",
                        cursor: "pointer", fontSize: 13, fontWeight: 700,
                        color: topUpAmount === a && !customAmount ? "var(--violet-400)" : "var(--text-secondary)",
                        transition: "var(--transition)"
                      }}
                    >
                      GHS {a}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Custom Amount (GHS)</label>
                <input
                  className="form-input"
                  type="number"
                  min="10"
                  placeholder="Enter amount..."
                  value={customAmount}
                  onChange={e => { setCustomAmount(e.target.value); }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    { id: "momo", label: "Mobile Money (MTN, Vodafone, AirtelTigo)", icon: "📱" },
                    { id: "card", label: "Credit / Debit Card", icon: "💳" },
                    { id: "bank", label: "Bank Transfer", icon: "🏦" },
                  ].map(m => (
                    <div
                      key={m.id}
                      onClick={() => setPayMethod(m.id)}
                      style={{
                        display: "flex", alignItems: "center", gap: 12,
                        padding: "12px 14px", borderRadius: "var(--radius-sm)", cursor: "pointer",
                        border: `2px solid ${payMethod === m.id ? "var(--violet-500)" : "var(--border-color)"}`,
                        background: payMethod === m.id ? "rgba(139,92,246,0.08)" : "var(--bg-input)",
                        transition: "var(--transition)"
                      }}
                    >
                      <span style={{ fontSize: 22 }}>{m.icon}</span>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{m.label}</span>
                      {payMethod === m.id && <span style={{ marginLeft: "auto", color: "var(--violet-400)" }}>✓</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{
                padding: "14px", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.15)",
                borderRadius: "var(--radius-md)", display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Amount to pay</span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, color: "var(--violet-400)" }}>
                  GHS {(isNaN(finalAmount) ? 0 : finalAmount).toFixed(2)}
                </span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowTopUp(false)}>Cancel</button>
              <button className="btn btn-orange">💳 Proceed to Payment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
