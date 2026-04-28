import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "⬡", section: "main" },
  { id: "contacts", label: "Contacts", icon: "👥", section: "main" },
  { id: "campaigns", label: "Campaigns", icon: "📣", section: "main" },
  { id: "analytics", label: "Analytics", icon: "📊", section: "main" },
  { id: "billing", label: "Billing", icon: "💳", section: "main" },
  { id: "settings", label: "Settings", icon: "⚙️", section: "settings" },
];

export default function Sidebar({ activePage, setActivePage, isOpen, setIsOpen }) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();

  if (!isOpen) return null;

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">✉</div>
        <div>
          <div className="logo-text">BulkSend</div>
          <div className="logo-sub">Pro Platform</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {navItems.filter(n => n.section === "main").map(item => (
          <div
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
            {item.id === "campaigns" && unreadCount > 0 && (
              <span className="nav-badge">{unreadCount}</span>
            )}
          </div>
        ))}

        <div className="nav-section-label" style={{ marginTop: 8 }}>System</div>
        {navItems.filter(n => n.section === "settings").map(item => (
          <div
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card" onClick={logout} title="Click to logout">
          <div className="user-avatar">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name || "User"}</div>
            <div className="user-role">{user?.role || "Staff"}</div>
          </div>
          <span style={{ color: "var(--text-muted)", fontSize: 16 }}>⤻</span>
        </div>
      </div>
    </aside>
  );
}
