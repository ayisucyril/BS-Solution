import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";

const pageTitles = {
  dashboard: "Dashboard",
  contacts: "Contact Management",
  campaigns: "Campaigns",
  analytics: "Analytics",
  billing: "Billing & Credits",
  settings: "Settings",
};

export default function TopBar({ onMenuToggle, onNotifToggle }) {
  const { user } = useAuth();
  const { unreadCount } = useNotifications();

  return (
    <header className="topbar">
      <button className="icon-btn" onClick={onMenuToggle} title="Toggle sidebar">
        ☰
      </button>

      <div className="topbar-search">
        <span style={{ color: "var(--text-muted)" }}>🔍</span>
        <input placeholder="Search campaigns, contacts..." />
        <span style={{ fontSize: 11, color: "var(--text-muted)", background: "var(--bg-secondary)", padding: "2px 6px", borderRadius: 4, border: "1px solid var(--border-color)" }}>⌘K</span>
      </div>

      <div className="topbar-actions">
        {/* Balance chip */}
        <div style={{
          display: "flex", alignItems: "center", gap: 7,
          background: "rgba(249, 115, 22, 0.1)", border: "1px solid rgba(249, 115, 22, 0.2)",
          borderRadius: "var(--radius-sm)", padding: "6px 12px"
        }}>
          <span style={{ fontSize: 14 }}>💰</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--orange-400)" }}>
            GHS {user?.balance?.toLocaleString() || "0.00"}
          </span>
        </div>

        <button className="icon-btn" onClick={onNotifToggle} title="Notifications">
          🔔
          {unreadCount > 0 && <span className="notif-dot" />}
        </button>

        <button className="icon-btn" title="Help">?</button>
      </div>
    </header>
  );
}
