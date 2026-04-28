import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "admin@company.com", password: "password" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");
    await new Promise(r => setTimeout(r, 900));
    login(form);
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--bg-primary)", padding: 20,
      backgroundImage: `
        radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.12) 0%, transparent 60%),
        radial-gradient(ellipse at 80% 20%, rgba(249,115,22,0.08) 0%, transparent 50%)
      `
    }}>
      {/* Decorative orbs */}
      <div style={{
        position: "fixed", top: "10%", left: "15%",
        width: 300, height: 300,
        background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none"
      }} />
      <div style={{
        position: "fixed", bottom: "20%", right: "10%",
        width: 250, height: 250,
        background: "radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none"
      }} />

      <div style={{ width: "100%", maxWidth: 440, position: "relative" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            width: 60, height: 60,
            background: "linear-gradient(135deg, var(--violet-600), var(--orange-500))",
            borderRadius: 16, display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, marginBottom: 16, boxShadow: "var(--shadow-violet)"
          }}>✉</div>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 800,
            background: "linear-gradient(135deg, var(--violet-400), var(--orange-400))",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>BulkSend</h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 6 }}>
            CM-Lords group powerful bulk messaging for modern businesses
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-xl)",
          padding: "32px",
          boxShadow: "var(--shadow-lg)"
        }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom: 6 }}>
            Sign in to your account
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 28 }}>
            Enter your credentials to access the dashboard
          </p>

          {error && (
            <div style={{
              background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)",
              borderRadius: "var(--radius-sm)", padding: "10px 14px",
              color: "#f87171", fontSize: 13, marginBottom: 16
            }}>{error}</div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              placeholder="admin@company.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <div className="form-group">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <label className="form-label" style={{ margin: 0 }}>Password</label>
              <span style={{ fontSize: 12, color: "var(--violet-400)", cursor: "pointer" }}>Forgot password?</span>
            </div>
            <input
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <button
            className="btn btn-primary w-full btn-lg"
            onClick={handleSubmit}
            disabled={loading}
            style={{ justifyContent: "center", marginTop: 8 }}
          >
            {loading ? (
              <>
                <div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
                Signing in...
              </>
            ) : "Sign In →"}
          </button>

          <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "var(--text-muted)" }}>
            Don't have an account?{" "}
            <span style={{ color: "var(--violet-400)", cursor: "pointer", fontWeight: 600 }}>
              Contact your admin
            </span>
          </div>
        </div>

        {/* Demo credentials notice */}
        {/* <div style={{
          marginTop: 16, padding: "12px 16px",
          background: "rgba(139, 92, 246, 0.08)",
          border: "1px solid rgba(139, 92, 246, 0.15)",
          borderRadius: "var(--radius-md)", fontSize: 12,
          color: "var(--violet-300)", textAlign: "center"
        }}>
          🔑 Demo: admin@company.com / password
        </div> */}
      </div>
    </div>
  );
}
