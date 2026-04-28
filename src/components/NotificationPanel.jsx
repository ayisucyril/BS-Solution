import { useNotifications } from "../context/NotificationContext";

const icons = {
  success: { icon: "✓", color: "#34d399" },
  warning: { icon: "⚠", color: "#fbbf24" },
  error: { icon: "✕", color: "#f87171" },
  info: { icon: "ℹ", color: "var(--violet-400)" },
};

export default function NotificationPanel({ onClose }) {
  const { notifications, markAllRead, unreadCount } = useNotifications();

  return (
    <div className="notif-panel">
      <div className="notif-header">
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>
            Notifications
          </div>
          {unreadCount > 0 && (
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
              {unreadCount} unread
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {unreadCount > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={markAllRead}>
              Mark all read
            </button>
          )}
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
      </div>

      <div className="notif-list">
        {notifications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔔</div>
            <div className="empty-title">All caught up!</div>
            <div className="empty-desc">No new notifications</div>
          </div>
        ) : (
          notifications.map(notif => {
            const meta = icons[notif.type] || icons.info;
            return (
              <div key={notif.id} className={`notif-item ${notif.read ? "read" : "unread"}`}>
                <div
                  style={{
                    width: 32, height: 32, borderRadius: "var(--radius-sm)",
                    background: `${meta.color}20`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14, color: meta.color, flexShrink: 0, fontWeight: 700,
                    border: `1px solid ${meta.color}30`,
                  }}
                >
                  {meta.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
                      {notif.title}
                    </div>
                    <div className="notif-dot-indicator" style={{
                      width: 7, height: 7, borderRadius: "50%", flexShrink: 0,
                      background: notif.read ? "var(--text-muted)" : "var(--violet-500)"
                    }} />
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3, lineHeight: 1.5 }}>
                    {notif.message}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 5 }}>
                    {notif.time}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
