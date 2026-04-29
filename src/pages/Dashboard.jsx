import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import CreateCampaignModal from "../components/CreateCampaignModal";

const recentCampaigns = [
  { id: 1, name: "Summer Sale Promo", type: "SMS", status: "Completed", sent: 15200, delivered: 14890, failed: 310, date: "Apr 27, 2026" },
  { id: 2, name: "Newsletter June", type: "Email", status: "Running", sent: 8400, delivered: 7980, failed: 420, date: "Apr 28, 2026" },
  { id: 3, name: "WhatsApp Flash Deal", type: "WhatsApp", status: "Completed", sent: 3600, delivered: 3540, failed: 60, date: "Apr 26, 2026" },
  { id: 4, name: "Birthday Wishes", type: "SMS", status: "Scheduled", sent: 0, delivered: 0, failed: 0, date: "Apr 30, 2026" },
  { id: 5, name: "Product Launch", type: "Email", status: "Draft", sent: 0, delivered: 0, failed: 0, date: "—" },
];

const STATUS_MAP = {
  Completed: "badge-success",
  Running: "badge-info",
  Scheduled: "badge-warning",
  Draft: "badge-gray",
  Failed: "badge-danger",
};

const TYPE_MAP = {
  SMS: { color: "var(--violet-400)", bg: "rgba(139,92,246,0.1)", icon: "📱" },
  Email: { color: "var(--orange-400)", bg: "rgba(249,115,22,0.1)", icon: "✉️" },
  WhatsApp: { color: "#25d366", bg: "rgba(37,211,102,0.1)", icon: "💬" },
};

const getLocalGreeting = () => {
  const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
  const localHour = Number(
    new Intl.DateTimeFormat(undefined, { timeZone, hour: "numeric", hour12: false }).format(new Date())
  );

  if (localHour >= 5 && localHour < 12) return "Good morning";
  if (localHour >= 12 && localHour < 17) return "Good afternoon";
  if (localHour >= 17 && localHour < 21) return "Good evening";
  return "Good night";
};

// Mini bar chart using SVG
const MiniBarChart = ({ data, color = "var(--violet-500)" }) => {
  const max = Math.max(...data);
  return (
    <svg width="100%" height="60" viewBox={`0 0 ${data.length * 20} 60`} preserveAspectRatio="none">
      {data.map((val, i) => {
        const barH = Math.max(4, (val / max) * 50);
        return (
          <rect
            key={i}
            x={i * 20 + 3}
            y={60 - barH}
            width={14}
            height={barH}
            rx={3}
            fill={color}
            opacity={i === data.length - 1 ? 1 : 0.4}
          />
        );
      })}
    </svg>
  );
};

// Donut chart
const DonutChart = ({ data }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  let cumulative = 0;
  const r = 45, cx = 60, cy = 60;
  const circumference = 2 * Math.PI * r;

  const slices = data.map(d => {
    const pct = d.value / total;
    const dash = pct * circumference;
    const offset = circumference - cumulative * circumference;
    cumulative += pct;
    return { ...d, dash, offset };
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--bg-input)" strokeWidth={14} />
        {slices.map((s, i) => (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={14}
            strokeDasharray={`${s.dash} ${circumference - s.dash}`}
            strokeDashoffset={s.offset}
            strokeLinecap="round"
            style={{ transform: "rotate(-90deg)", transformOrigin: "60px 60px" }}
          />
        ))}
        <text x={cx} y={cy - 6} textAnchor="middle" fill="var(--text-primary)" fontSize="16" fontWeight="700" fontFamily="Syne">
          {total.toLocaleString()}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" fill="var(--text-muted)" fontSize="9">
          TOTAL
        </text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {data.map(d => (
          <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
            <span style={{ color: "var(--text-muted)" }}>{d.label}</span>
            <span style={{ fontWeight: 700, color: "var(--text-primary)", marginLeft: "auto", paddingLeft: 12 }}>
              {d.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Sparkline line chart
const SparklineChart = ({ data, color, fillColor }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const w = 300, h = 80;
  const step = w / (data.length - 1);

  const points = data.map((val, i) => ({
    x: i * step,
    y: h - ((val - min) / (max - min + 1)) * (h - 10) - 5,
  }));

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`).join(" ");
  const area = `${path} L ${w},${h} L 0,${h} Z`;

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color.replace(/[^a-z]/gi, "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#grad-${color.replace(/[^a-z]/gi, "")})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => i === points.length - 1 && (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill={color} stroke="var(--bg-card)" strokeWidth="2" />
      ))}
    </svg>
  );
};

export default function Dashboard() {
  const { user } = useAuth();
  const [period, setPeriod] = useState("7d");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [greeting, setGreeting] = useState(getLocalGreeting());

  useEffect(() => {
    const intervalId = setInterval(() => setGreeting(getLocalGreeting()), 60000);
    return () => clearInterval(intervalId);
  }, []);

  const deliveryData = [12400, 15600, 11200, 18900, 16700, 21300, 19800];
  const sentData = [13000, 16200, 12100, 20000, 17500, 22800, 21200];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const channelData = [
    { label: "SMS", value: 45200, color: "var(--violet-500)" },
    { label: "Email", value: 28700, color: "var(--orange-400)" },
    { label: "WhatsApp", value: 12100, color: "#25d366" },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">{greeting}, {user?.name?.split(" ")[0] || "there"} 👋</h1>
          <p className="page-subtitle">Here's what's happening with your campaigns today.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-ghost">📥 Export Report</button>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>+ New Campaign</button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {[
          { label: "Messages Sent", value: "86,000", change: "+12.4%", up: true, icon: "📨", color: "violet", subText: "This month" },
          { label: "Delivery Rate", value: "97.2%", change: "+0.8%", up: true, icon: "✅", color: "green", subText: "Avg. rate" },
          { label: "Active Campaigns", value: "23", change: "+4", up: true, icon: "📣", color: "orange", subText: "Running now" },
          { label: "Total Contacts", value: "142,800", change: "+2.1K", up: true, icon: "👥", color: "blue", subText: "Across all groups" },
        ].map(stat => (
          <div key={stat.label} className={`stat-card ${stat.color}`}>
            <div className="stat-header">
              <div className="stat-label">{stat.label}</div>
              <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className={`stat-change ${stat.up ? "up" : "down"}`}>
              {stat.up ? "↑" : "↓"} {stat.change}
              <span style={{ color: "var(--text-muted)", fontWeight: 400 }}> &nbsp;{stat.subText}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid-2 mb-6">
        {/* Messages Over Time */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div>
              <div className="card-title">Message Volume</div>
              <div className="card-subtitle" style={{ margin: 0 }}>Sent vs delivered over time</div>
            </div>
            <div className="tabs" style={{ marginBottom: 0 }}>
              {["7d", "30d", "90d"].map(p => (
                <button key={p} className={`tab ${period === p ? "active" : ""}`} onClick={() => setPeriod(p)}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            {/* Y-axis labels */}
            <div style={{ display: "flex", gap: 0 }}>
              <div style={{ width: 40, display: "flex", flexDirection: "column", justifyContent: "space-between", height: 80, paddingRight: 8 }}>
                {["22K", "15K", "8K"].map(l => (
                  <div key={l} style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "right" }}>{l}</div>
                ))}
              </div>
              <div style={{ flex: 1, position: "relative" }}>
                <SparklineChart data={sentData} color="var(--violet-500)" />
                <div style={{ position: "absolute", inset: 0, opacity: 0.7 }}>
                  <SparklineChart data={deliveryData} color="var(--orange-400)" />
                </div>
              </div>
            </div>

            {/* X-axis labels */}
            <div style={{ display: "flex", paddingLeft: 40, marginTop: 6 }}>
              {labels.map(l => (
                <div key={l} style={{ flex: 1, textAlign: "center", fontSize: 10, color: "var(--text-muted)" }}>{l}</div>
              ))}
            </div>

            {/* Legend */}
            <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
              {[
                { label: "Sent", color: "var(--violet-500)" },
                { label: "Delivered", color: "var(--orange-400)" },
              ].map(l => (
                <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                  <div style={{ width: 24, height: 3, background: l.color, borderRadius: 99 }} />
                  <span style={{ color: "var(--text-muted)" }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Channel Breakdown */}
        <div className="card">
          <div className="card-title">Channel Breakdown</div>
          <div className="card-subtitle">Messages by channel this period</div>
          <DonutChart data={channelData} />

          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            {channelData.map(ch => (
              <div key={ch.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12 }}>
                  <span style={{ color: "var(--text-secondary)" }}>{ch.label}</span>
                  <span style={{ fontWeight: 700 }}>
                    {((ch.value / channelData.reduce((s, d) => s + d.value, 0)) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${(ch.value / channelData.reduce((s, d) => s + d.value, 0)) * 100}%`,
                      background: ch.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Metrics Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Open Rate", value: "24.7%", trend: [18, 22, 20, 25, 23, 27, 25], color: "var(--violet-500)" },
          { label: "Click Rate", value: "6.3%", trend: [4, 5, 6, 5, 7, 6, 6], color: "var(--orange-400)" },
          { label: "Bounce Rate", value: "1.8%", trend: [3, 2, 2, 2, 2, 1, 2], color: "#34d399" },
        ].map(m => (
          <div key={m.label} className="card" style={{ padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  {m.label}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, marginTop: 4 }}>
                  {m.value}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: "#34d399" }}>↑ 2.1%</div>
              </div>
            </div>
            <MiniBarChart data={m.trend} color={m.color} />
          </div>
        ))}
      </div>

      {/* Recent Campaigns */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "20px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div className="card-title">Recent Campaigns</div>
            <div className="card-subtitle" style={{ margin: 0 }}>Latest campaign performance</div>
          </div>
          <button className="btn btn-ghost btn-sm">View all →</button>
        </div>

        <div className="table-wrap" style={{ border: "none", borderRadius: 0, marginTop: 16 }}>
          <table>
            <thead>
              <tr>
                <th>Campaign Name</th>
                <th>Channel</th>
                <th>Status</th>
                <th>Sent</th>
                <th>Delivered</th>
                <th>Failed</th>
                <th>Rate</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentCampaigns.map(c => {
                const rate = c.sent > 0 ? ((c.delivered / c.sent) * 100).toFixed(1) : "—";
                const type = TYPE_MAP[c.type];
                return (
                  <tr key={c.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>{c.name}</div>
                    </td>
                    <td>
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 5,
                        background: type.bg, color: type.color,
                        padding: "3px 10px", borderRadius: 99,
                        fontSize: 11, fontWeight: 600
                      }}>
                        {type.icon} {c.type}
                      </span>
                    </td>
                    <td><span className={`badge ${STATUS_MAP[c.status]}`}>{c.status}</span></td>
                    <td style={{ fontWeight: 600 }}>{c.sent.toLocaleString()}</td>
                    <td style={{ color: "#34d399" }}>{c.delivered.toLocaleString()}</td>
                    <td style={{ color: "#f87171" }}>{c.failed.toLocaleString()}</td>
                    <td>
                      {c.sent > 0 ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div className="progress-bar" style={{ width: 60 }}>
                            <div className="progress-fill violet" style={{ width: `${rate}%` }} />
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 700 }}>{rate}%</span>
                        </div>
                      ) : "—"}
                    </td>
                    <td style={{ fontSize: 12 }}>{c.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <CreateCampaignModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
