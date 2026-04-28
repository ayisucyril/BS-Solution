import { useState } from "react";

// SVG Line Chart
const LineChart = ({ datasets, labels, height = 200 }) => {
  const allValues = datasets.flatMap(d => d.data);
  const max = Math.max(...allValues) * 1.1;
  const min = 0;
  const w = 600, h = height;
  const padLeft = 50, padRight = 20, padTop = 20, padBottom = 30;
  const chartW = w - padLeft - padRight;
  const chartH = h - padTop - padBottom;
  const step = chartW / (labels.length - 1);

  const getY = (val) => padTop + chartH - ((val - min) / (max - min)) * chartH;
  const getX = (i) => padLeft + i * step;

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map(pct => {
        const y = padTop + chartH * (1 - pct);
        const val = Math.round(min + (max - min) * pct);
        return (
          <g key={pct}>
            <line x1={padLeft} y1={y} x2={w - padRight} y2={y} stroke="rgba(139,92,246,0.08)" strokeWidth={1} />
            <text x={padLeft - 8} y={y + 4} textAnchor="end" fill="var(--text-muted)" fontSize="10">
              {val >= 1000 ? `${(val/1000).toFixed(0)}K` : val}
            </text>
          </g>
        );
      })}

      {/* X labels */}
      {labels.map((l, i) => (
        <text key={i} x={getX(i)} y={h - 5} textAnchor="middle" fill="var(--text-muted)" fontSize="10">{l}</text>
      ))}

      {/* Dataset lines */}
      {datasets.map((ds, di) => {
        const points = ds.data.map((v, i) => `${getX(i)},${getY(v)}`).join(" ");
        const areaPoints = `${getX(0)},${getY(min)} ${points} ${getX(ds.data.length - 1)},${getY(min)}`;
        return (
          <g key={di}>
            <defs>
              <linearGradient id={`lg-${di}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={ds.color} stopOpacity="0.25" />
                <stop offset="100%" stopColor={ds.color} stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points={areaPoints} fill={`url(#lg-${di})`} />
            <polyline points={points} fill="none" stroke={ds.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {ds.data.map((v, i) => (
              <circle key={i} cx={getX(i)} cy={getY(v)} r="3.5" fill={ds.color} stroke="var(--bg-card)" strokeWidth="2" />
            ))}
          </g>
        );
      })}
    </svg>
  );
};

// Bar chart
const BarChart = ({ data, height = 160 }) => {
  const max = Math.max(...data.map(d => d.value)) * 1.1;
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height, padding: "0 4px" }}>
      {data.map((d, i) => {
        const barH = Math.max(4, (d.value / max) * (height - 30));
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text-secondary)" }}>
              {d.value >= 1000 ? `${(d.value / 1000).toFixed(0)}K` : d.value}
            </div>
            <div style={{
              width: "100%", height: barH,
              background: `linear-gradient(180deg, ${d.color || "var(--violet-500)"}, ${d.color || "var(--violet-700)"})`,
              borderRadius: "4px 4px 0 0", transition: "height 0.5s ease", opacity: 0.85
            }} />
            <div style={{ fontSize: 9, color: "var(--text-muted)", textAlign: "center", lineHeight: 1.2 }}>{d.label}</div>
          </div>
        );
      })}
    </div>
  );
};

const LABELS_7D = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const LABELS_30D = ["W1", "W2", "W3", "W4"];

const messageData = {
  "7d": [
    { label: "Sent", data: [12400, 15200, 11800, 19600, 17200, 21400, 20100], color: "var(--violet-500)" },
    { label: "Delivered", data: [12100, 14800, 11500, 19000, 16900, 20800, 19600], color: "var(--orange-400)" },
    { label: "Failed", data: [300, 400, 300, 600, 300, 600, 500], color: "#f87171" },
  ],
  "30d": [
    { label: "Sent", data: [87200, 94100, 112000, 98400], color: "var(--violet-500)" },
    { label: "Delivered", data: [84000, 91200, 108800, 95700], color: "var(--orange-400)" },
    { label: "Failed", data: [3200, 2900, 3200, 2700], color: "#f87171" },
  ],
};

const campaignLogs = [
  { id: 1, campaign: "Summer Sale Promo", contact: "Kwame Mensah", phone: "+233241234567", channel: "SMS", status: "Delivered", time: "Apr 27, 09:03", cost: "GHS 0.05" },
  { id: 2, campaign: "Newsletter June", contact: "Ama Asante", phone: "ama@gmail.com", channel: "Email", status: "Opened", time: "Apr 28, 08:14", cost: "GHS 0.02" },
  { id: 3, campaign: "WhatsApp Flash Deal", contact: "Fatima Al-Hassan", phone: "+2348012345678", channel: "WhatsApp", status: "Delivered", time: "Apr 26, 12:04", cost: "GHS 0.08" },
  { id: 4, campaign: "Summer Sale Promo", contact: "John Doe", phone: "+44712345678", channel: "SMS", status: "Failed", time: "Apr 27, 09:04", cost: "—" },
  { id: 5, campaign: "Newsletter June", contact: "Peter Osei", phone: "peter@email.com", channel: "Email", status: "Clicked", time: "Apr 28, 09:22", cost: "GHS 0.02" },
  { id: 6, campaign: "WhatsApp Flash Deal", contact: "Grace Boateng", phone: "+233271234567", channel: "WhatsApp", status: "Pending", time: "Apr 26, 12:10", cost: "—" },
];

const STATUS_BADGE = {
  Delivered: "badge-success",
  Opened: "badge-info",
  Clicked: "badge-info",
  Failed: "badge-danger",
  Pending: "badge-warning",
  Bounced: "badge-danger",
};

export default function Analytics() {
  const [period, setPeriod] = useState("7d");
  const [tab, setTab] = useState("overview");

  const labels = period === "7d" ? LABELS_7D : LABELS_30D;

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Deep insights into your messaging performance</p>
        </div>
        <div className="page-header-actions">
          <div className="tabs" style={{ marginBottom: 0 }}>
            {["7d", "30d"].map(p => (
              <button key={p} className={`tab ${period === p ? "active" : ""}`} onClick={() => setPeriod(p)}>{p}</button>
            ))}
          </div>
          <button className="btn btn-ghost">📥 Export</button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(6, 1fr)", marginBottom: 24 }}>
        {[
          { label: "Total Sent", value: "391.9K", change: "+8.4%", up: true, color: "violet" },
          { label: "Delivered", value: "380.6K", change: "+7.2%", up: true, color: "green" },
          { label: "Failed", value: "11.3K", change: "-1.1%", up: false, color: "orange" },
          { label: "Open Rate", value: "24.7%", change: "+2.1%", up: true, color: "blue" },
          { label: "Click Rate", value: "6.3%", change: "+0.9%", up: true, color: "violet" },
          { label: "Bounce Rate", value: "1.8%", change: "-0.3%", up: false, color: "green" },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: 22 }}>{s.value}</div>
            <div className={`stat-change ${s.up ? "up" : "down"}`}>
              {s.up ? "↑" : "↓"} {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Tab navigation */}
      <div className="tabs">
        {["overview", "channels", "campaigns", "logs"].map(t => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === "overview" && (
        <div>
          <div className="card mb-5">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <div className="card-title">Message Volume Over Time</div>
                <div className="card-subtitle" style={{ margin: 0 }}>Sent, delivered, and failed messages</div>
              </div>
              <div style={{ display: "flex", gap: 16 }}>
                {messageData[period].map(d => (
                  <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                    <div style={{ width: 20, height: 3, background: d.color, borderRadius: 99 }} />
                    <span style={{ color: "var(--text-muted)" }}>{d.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <LineChart datasets={messageData[period]} labels={labels} height={220} />
          </div>

          <div className="grid-2">
            <div className="card">
              <div className="card-title">Delivery by Day of Week</div>
              <div className="card-subtitle">Best days to send campaigns</div>
              <BarChart height={160} data={[
                { label: "Mon", value: 18200, color: "var(--violet-500)" },
                { label: "Tue", value: 22100, color: "var(--violet-500)" },
                { label: "Wed", value: 19800, color: "var(--violet-500)" },
                { label: "Thu", value: 25600, color: "var(--orange-500)" },
                { label: "Fri", value: 23400, color: "var(--orange-500)" },
                { label: "Sat", value: 14200, color: "var(--violet-700)" },
                { label: "Sun", value: 11800, color: "var(--violet-700)" },
              ]} />
            </div>

            <div className="card">
              <div className="card-title">Top Performing Campaigns</div>
              <div className="card-subtitle">By delivery rate this period</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 8 }}>
                {[
                  { name: "WhatsApp Flash Deal", rate: 98.3, type: "WhatsApp" },
                  { name: "Summer Sale Promo", rate: 97.9, type: "SMS" },
                  { name: "Birthday Wishes", rate: 96.1, type: "SMS" },
                  { name: "Newsletter June", rate: 95.0, type: "Email" },
                  { name: "Loyalty Rewards", rate: 93.4, type: "WhatsApp" },
                ].map((c, i) => (
                  <div key={i}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontWeight: 700, color: "var(--text-muted)", width: 14 }}>{i + 1}</span>
                        <span style={{ fontWeight: 600 }}>{c.name}</span>
                      </div>
                      <span style={{ fontWeight: 800, color: c.rate > 97 ? "#34d399" : "var(--text-primary)" }}>{c.rate}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${c.rate}%`, background: c.rate > 97 ? "#34d399" : "var(--violet-500)" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Channels Tab */}
      {tab === "channels" && (
        <div className="grid-3">
          {[
            { name: "SMS", icon: "📱", color: "var(--violet-500)", sent: 48200, delivered: 47100, rate: 97.7, cost: "GHS 2,410" },
            { name: "Email", icon: "✉️", color: "var(--orange-400)", sent: 28700, delivered: 27200, rate: 94.8, cost: "GHS 574" },
            { name: "WhatsApp", icon: "💬", color: "#25d366", sent: 12100, delivered: 11890, rate: 98.3, cost: "GHS 968" },
          ].map(ch => (
            <div key={ch.name} className="card" style={{ borderTop: `3px solid ${ch.color}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ fontSize: 28 }}>{ch.icon}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18 }}>{ch.name}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Channel performance</div>
                </div>
              </div>

              {[
                { label: "Total Sent", value: ch.sent.toLocaleString() },
                { label: "Delivered", value: ch.delivered.toLocaleString() },
                { label: "Delivery Rate", value: `${ch.rate}%` },
                { label: "Total Cost", value: ch.cost },
              ].map(m => (
                <div key={m.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border-color)", fontSize: 13 }}>
                  <span style={{ color: "var(--text-muted)" }}>{m.label}</span>
                  <span style={{ fontWeight: 700 }}>{m.value}</span>
                </div>
              ))}

              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                  <span style={{ color: "var(--text-muted)" }}>Delivery Rate</span>
                  <span style={{ fontWeight: 800, color: ch.color }}>{ch.rate}%</span>
                </div>
                <div className="progress-bar" style={{ height: 8 }}>
                  <div className="progress-fill" style={{ width: `${ch.rate}%`, background: ch.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Logs Tab */}
      {tab === "logs" && (
        <div>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <div className="topbar-search" style={{ flex: 1 }}>
              <span style={{ color: "var(--text-muted)" }}>🔍</span>
              <input placeholder="Search message logs..." />
            </div>
            <select className="form-select" style={{ width: 150 }}>
              <option>All Channels</option>
              <option>SMS</option>
              <option>Email</option>
              <option>WhatsApp</option>
            </select>
            <select className="form-select" style={{ width: 150 }}>
              <option>All Status</option>
              <option>Delivered</option>
              <option>Failed</option>
              <option>Pending</option>
            </select>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Contact</th>
                  <th>Recipient</th>
                  <th>Channel</th>
                  <th>Status</th>
                  <th>Time</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                {campaignLogs.map(l => (
                  <tr key={l.id}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{l.campaign}</td>
                    <td>{l.contact}</td>
                    <td style={{ fontSize: 12, fontFamily: "monospace" }}>{l.phone}</td>
                    <td>
                      <span style={{ fontSize: 12 }}>
                        {l.channel === "SMS" ? "📱" : l.channel === "Email" ? "✉️" : "💬"} {l.channel}
                      </span>
                    </td>
                    <td><span className={`badge ${STATUS_BADGE[l.status]}`}>{l.status}</span></td>
                    <td style={{ fontSize: 12 }}>{l.time}</td>
                    <td style={{ fontSize: 12, fontWeight: 600 }}>{l.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Campaigns tab */}
      {tab === "campaigns" && (
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Campaign Performance Report</div>
          <div className="table-wrap" style={{ border: "none", borderRadius: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Channel</th>
                  <th>Recipients</th>
                  <th>Delivered</th>
                  <th>Failed</th>
                  <th>Open Rate</th>
                  <th>Click Rate</th>
                  <th>Delivery %</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Summer Sale Promo", channel: "SMS", recip: 15200, deliv: 14890, fail: 310, open: "—", click: "—", rate: 97.9 },
                  { name: "Newsletter June", channel: "Email", recip: 8400, deliv: 7980, fail: 420, open: "24.7%", click: "6.3%", rate: 95.0 },
                  { name: "WhatsApp Flash Deal", channel: "WhatsApp", recip: 3600, deliv: 3540, fail: 60, open: "—", click: "—", rate: 98.3 },
                ].map((c, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{c.name}</td>
                    <td>{c.channel}</td>
                    <td>{c.recip.toLocaleString()}</td>
                    <td style={{ color: "#34d399" }}>{c.deliv.toLocaleString()}</td>
                    <td style={{ color: c.fail > 0 ? "#f87171" : "var(--text-muted)" }}>{c.fail}</td>
                    <td>{c.open}</td>
                    <td>{c.click}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-bar" style={{ width: 70 }}>
                          <div className="progress-fill violet" style={{ width: `${c.rate}%` }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 800 }}>{c.rate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
