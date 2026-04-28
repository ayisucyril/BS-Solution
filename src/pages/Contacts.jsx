import { useState } from "react";

const MOCK_CONTACTS = [
  { id: 1, name: "Kwame Mensah", email: "kwame@example.com", phone: "+233241234567", group: "Customers", status: "Active", tags: ["vip", "ghana"], added: "Apr 10, 2026" },
  { id: 2, name: "Ama Asante", email: "ama.asante@gmail.com", phone: "+233201234567", group: "Prospects", status: "Active", tags: ["new"], added: "Apr 12, 2026" },
  { id: 3, name: "John Doe", email: "john@business.com", phone: "+44712345678", group: "Customers", status: "Unsubscribed", tags: ["uk"], added: "Mar 22, 2026" },
  { id: 4, name: "Fatima Al-Hassan", email: "fatima@co.ng", phone: "+2348012345678", group: "VIP", status: "Active", tags: ["vip", "nigeria"], added: "Apr 5, 2026" },
  { id: 5, name: "Peter Osei", email: "peter.osei@email.com", phone: "+233551234567", group: "Newsletter", status: "Active", tags: ["ghana"], added: "Apr 18, 2026" },
  { id: 6, name: "Grace Boateng", email: "grace@gmail.com", phone: "+233271234567", group: "Prospects", status: "Bounced", tags: [], added: "Apr 20, 2026" },
];

const GROUPS = [
  { id: 1, name: "Customers", count: 45200, color: "var(--violet-500)" },
  { id: 2, name: "Prospects", count: 12800, color: "var(--orange-400)" },
  { id: 3, name: "Newsletter", count: 78400, color: "#34d399" },
  { id: 4, name: "VIP", count: 2100, color: "#fbbf24" },
];

const STATUS_BADGE = {
  Active: "badge-success",
  Unsubscribed: "badge-warning",
  Bounced: "badge-danger",
};

export default function Contacts() {
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [showImport, setShowImport] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  const [showAddGroup, setShowAddGroup] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [selected, setSelected] = useState([]);
  const [newContact, setNewContact] = useState({ name: "", email: "", phone: "", group: "Customers" });

  const filtered = MOCK_CONTACTS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const toggleSelect = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Contact Management</h1>
          <p className="page-subtitle">Manage your contact lists, groups, and segments</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-ghost" onClick={() => setShowAddGroup(true)}>+ New Group</button>
          <button className="btn btn-ghost" onClick={() => setShowImport(true)}>📤 Import CSV</button>
          <button className="btn btn-primary" onClick={() => setShowAddContact(true)}>+ Add Contact</button>
        </div>
      </div>

      {/* Group Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14, marginBottom: 28 }}>
        {GROUPS.map(g => (
          <div key={g.id} className="card" style={{ padding: "16px 18px", cursor: "pointer", borderLeft: `3px solid ${g.color}` }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)" }}>{g.name}</div>
              <div style={{ fontSize: 10, background: `${g.color}20`, color: g.color, padding: "2px 7px", borderRadius: 99, fontWeight: 700 }}>
                GROUP
              </div>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800 }}>
              {g.count.toLocaleString()}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>contacts</div>
          </div>
        ))}
        <div className="card" style={{ padding: "16px 18px", cursor: "pointer", borderStyle: "dashed", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }} onClick={() => setShowAddGroup(true)}>
          <div style={{ fontSize: 24, opacity: 0.4 }}>+</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>New Group</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {["all", "active", "unsubscribed", "bounced"].map(t => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <div className="topbar-search" style={{ width: 280 }}>
          <span style={{ color: "var(--text-muted)" }}>🔍</span>
          <input
            placeholder="Search contacts..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select className="form-select" style={{ width: 160 }}>
          <option>All Groups</option>
          {GROUPS.map(g => <option key={g.id}>{g.name}</option>)}
        </select>

        <select className="form-select" style={{ width: 140 }}>
          <option>All Status</option>
          <option>Active</option>
          <option>Unsubscribed</option>
          <option>Bounced</option>
        </select>

        {selected.length > 0 && (
          <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
            <span style={{ fontSize: 13, color: "var(--text-muted)", alignSelf: "center" }}>
              {selected.length} selected
            </span>
            <button className="btn btn-ghost btn-sm">Add to Group</button>
            <button className="btn btn-danger btn-sm">Delete</button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th style={{ width: 40 }}>
                <input type="checkbox" style={{ accentColor: "var(--violet-500)" }} />
              </th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Group</th>
              <th>Status</th>
              <th>Tags</th>
              <th>Added</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selected.includes(c.id)}
                    onChange={() => toggleSelect(c.id)}
                    style={{ accentColor: "var(--violet-500)" }}
                  />
                </td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%",
                      background: "linear-gradient(135deg, var(--violet-700), var(--violet-500))",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 700, flexShrink: 0
                    }}>
                      {c.name.charAt(0)}
                    </div>
                    <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{c.name}</span>
                  </div>
                </td>
                <td style={{ fontSize: 12 }}>{c.email}</td>
                <td style={{ fontSize: 12, fontFamily: "monospace" }}>{c.phone}</td>
                <td>
                  <span style={{ fontSize: 12, color: "var(--violet-400)", fontWeight: 600 }}>{c.group}</span>
                </td>
                <td><span className={`badge ${STATUS_BADGE[c.status]}`}>{c.status}</span></td>
                <td>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {c.tags.map(t => (
                      <span key={t} style={{
                        fontSize: 10, padding: "2px 7px", borderRadius: 99,
                        background: "var(--bg-input)", border: "1px solid var(--border-color)",
                        color: "var(--text-muted)", fontWeight: 600
                      }}>{t}</span>
                    ))}
                  </div>
                </td>
                <td style={{ fontSize: 12 }}>{c.added}</td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-ghost btn-sm">✏️</button>
                    <button className="btn btn-danger btn-sm">🗑</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16, fontSize: 13, color: "var(--text-muted)" }}>
        <span>Showing 1–{filtered.length} of {MOCK_CONTACTS.length} contacts</span>
        <div style={{ display: "flex", gap: 6 }}>
          {[1, 2, 3].map(p => (
            <button key={p} className={`btn btn-ghost btn-sm ${p === 1 ? "active" : ""}`}
              style={p === 1 ? { background: "var(--violet-600)", color: "white", borderColor: "var(--violet-500)" } : {}}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Import Modal */}
      {showImport && (
        <div className="modal-overlay" onClick={() => setShowImport(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Import Contacts</div>
              <button className="modal-close" onClick={() => setShowImport(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div
                className={`upload-area ${dragOver ? "drag-over" : ""}`}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => { e.preventDefault(); setDragOver(false); }}
              >
                <div style={{ fontSize: 40, marginBottom: 12 }}>📁</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
                  Drop your CSV or Excel file here
                </div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>
                  or click to browse. Max file size: 10MB
                </div>
                <button className="btn btn-ghost btn-sm">Browse File</button>
              </div>

              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 10 }}>
                  Required columns in your CSV:
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["name", "phone", "email (optional)", "group (optional)"].map(col => (
                    <span key={col} style={{
                      fontSize: 11, padding: "4px 10px", borderRadius: 99,
                      background: "var(--bg-input)", border: "1px solid var(--border-color)",
                      color: "var(--text-secondary)", fontFamily: "monospace"
                    }}>{col}</span>
                  ))}
                </div>
              </div>

              <div className="form-group" style={{ marginTop: 20, marginBottom: 0 }}>
                <label className="form-label">Import into Group</label>
                <select className="form-select">
                  {GROUPS.map(g => <option key={g.id}>{g.name}</option>)}
                  <option>+ Create new group</option>
                </select>
              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 14 }}>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                </label>
                <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                  Skip duplicate phone numbers
                </span>
              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12 }}>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                </label>
                <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                  Validate phone numbers before import
                </span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowImport(false)}>Cancel</button>
              <button className="btn btn-primary">Import Contacts</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Contact Modal */}
      {showAddContact && (
        <div className="modal-overlay" onClick={() => setShowAddContact(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add New Contact</div>
              <button className="modal-close" onClick={() => setShowAddContact(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" placeholder="John Doe" value={newContact.name}
                    onChange={e => setNewContact({ ...newContact, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Group</label>
                  <select className="form-select" value={newContact.group}
                    onChange={e => setNewContact({ ...newContact, group: e.target.value })}>
                    {GROUPS.map(g => <option key={g.id}>{g.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input className="form-input" placeholder="+233241234567" value={newContact.phone}
                  onChange={e => setNewContact({ ...newContact, phone: e.target.value })} />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Email Address</label>
                <input className="form-input" placeholder="john@example.com" type="email" value={newContact.email}
                  onChange={e => setNewContact({ ...newContact, email: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowAddContact(false)}>Cancel</button>
              <button className="btn btn-primary">Add Contact</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
