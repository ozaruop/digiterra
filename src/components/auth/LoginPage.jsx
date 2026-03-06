import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Shield, User, Lock, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [role, setRole]         = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const { login, findUser }     = useAuth();
  const navigate                = useNavigate();

  const handleLogin = () => {
    setError("");
    if (!username.trim() || !password.trim()) { setError("Enter both username and password."); return; }
    setLoading(true);
    setTimeout(() => {
      const found = findUser(username, password, role);
      if (!found) { setError("Invalid credentials or wrong role selected."); setLoading(false); return; }
      login(found);
      navigate(role === "admin" ? "/admin" : "/client");
    }, 500);
  };

  const DEMO = {
    admin:  [{ user: "admin",    pass: "admin123"  }],
    client: [
      { user: "aditya",   pass: "aditya123" },
      { user: "devanshu", pass: "dev123"    },
      { user: "priya",    pass: "priya123"  },
      { user: "rahul",    pass: "rahul123"  },
    ],
  };

  return (
    <div style={{ minHeight: "100vh", background: "#07050E", display: "flex", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
      `}</style>

      {/* Left — visual panel */}
      <div style={{
        width: "46%",
        background: "linear-gradient(145deg, #080512 0%, #0D0820 50%, #110A28 100%)",
        borderRight: "1px solid #1A1230",
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center",
        padding: 52, position: "relative", overflow: "hidden",
      }}>
        {/* Ambient orbs */}
        <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(109,40,217,0.12) 0%, transparent 70%)", top: "20%", left: "10%" }} />
        <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)", bottom: "20%", right: "10%" }} />

        {/* Concentric rings */}
        {[200, 340, 480].map(s => (
          <div key={s} style={{ position: "absolute", width: s, height: s, borderRadius: "50%", border: "1px solid rgba(109,40,217,0.06)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
        ))}

        <div style={{ position: "relative", textAlign: "center", animation: "fadeUp 0.7s ease" }}>
          {/* Logo mark */}
          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, background: "rgba(109,40,217,0.15)", border: "1px solid rgba(109,40,217,0.35)", borderRadius: 16, marginBottom: 28, animation: "float 4s ease-in-out infinite" }}>
            <Shield size={28} color="#A78BFA" />
          </div>

          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 700, color: "#EDE9FA", lineHeight: 1, marginBottom: 8 }}>
            DigiTerra
          </div>
          <div style={{ fontSize: 10, color: "#3D2875", letterSpacing: 3.5, textTransform: "uppercase", marginBottom: 48 }}>
            Land Registry System
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14, textAlign: "left", maxWidth: 270 }}>
            {[
              ["#A78BFA", "FNV-1a 64-bit tamper detection"],
              ["#93C5FD", "O(1) hash table property lookups"],
              ["#34D399", "Append-only immutable audit trail"],
              ["#FCA370", "Role-based access control"],
              ["#F9A8D4", "Public search portal"],
            ].map(([color, text]) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#4A4060" }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: color, flexShrink: 0 }} />
                {text}
              </div>
            ))}
          </div>
        </div>

        <button onClick={() => navigate("/")} style={{
          position: "absolute", top: 20, left: 20,
          display: "flex", alignItems: "center", gap: 6,
          background: "transparent", border: "1px solid #1A1230",
          color: "#3D2875", padding: "6px 12px", borderRadius: 6,
          cursor: "pointer", fontFamily: "inherit", fontSize: 12,
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.color = "#A78BFA"; e.currentTarget.style.borderColor = "#3D2875"; }}
          onMouseLeave={e => { e.currentTarget.style.color = "#3D2875"; e.currentTarget.style.borderColor = "#1A1230"; }}
        >
          <ArrowLeft size={12} /> Public Portal
        </button>
      </div>

      {/* Right — form */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 52 }}>
        <div style={{ width: "100%", maxWidth: 380, animation: "fadeUp 0.5s ease" }}>
          <div style={{ marginBottom: 28 }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, color: "#EDE9FA", marginBottom: 5 }}>
              Sign In
            </h2>
            <p style={{ color: "#3D2875", fontSize: 13.5 }}>Access your DigiTerra account</p>
          </div>

          {/* Role tabs */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
            {["admin", "client"].map(r => (
              <button key={r} onClick={() => { setRole(r); setError(""); setUsername(""); setPassword(""); }} style={{
                padding: "10px 0", borderRadius: 8,
                border: `1px solid ${role === r ? "#6D28D9" : "#1A1230"}`,
                background: role === r ? "rgba(109,40,217,0.15)" : "#080512",
                color: role === r ? "#A78BFA" : "#3D2875",
                fontFamily: "inherit", fontWeight: 600, fontSize: 13.5,
                cursor: "pointer", textTransform: "capitalize",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                transition: "all 0.2s",
              }}>
                {r === "admin" ? <Shield size={13} /> : <User size={13} />}
                {r === "admin" ? "Admin" : "Client"}
              </button>
            ))}
          </div>

          {/* Username */}
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 10.5, fontWeight: 600, color: "#4A4060", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Username</label>
            <div style={{ position: "relative" }}>
              <User size={12} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#2A2048" }} />
              <input value={username} onChange={e => setUsername(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()}
                placeholder={role === "admin" ? "admin" : "your username"}
                style={{ width: "100%", padding: "10px 13px 10px 32px", border: "1px solid #1A1230", borderRadius: 7, fontSize: 14, background: "#080512", color: "#EDE9FA", fontFamily: "inherit", outline: "none", boxSizing: "border-box" }}
                onFocus={e => e.target.style.borderColor = "#6D28D9"}
                onBlur={e  => e.target.style.borderColor = "#1A1230"}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", fontSize: 10.5, fontWeight: 600, color: "#4A4060", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Password</label>
            <div style={{ position: "relative" }}>
              <Lock size={12} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#2A2048" }} />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()}
                placeholder="••••••••"
                style={{ width: "100%", padding: "10px 13px 10px 32px", border: "1px solid #1A1230", borderRadius: 7, fontSize: 14, background: "#080512", color: "#EDE9FA", fontFamily: "inherit", outline: "none", boxSizing: "border-box" }}
                onFocus={e => e.target.style.borderColor = "#6D28D9"}
                onBlur={e  => e.target.style.borderColor = "#1A1230"}
              />
            </div>
          </div>

          {error && (
            <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.3)", color: "#F87171", padding: "9px 13px", borderRadius: 7, fontSize: 13, marginBottom: 14 }}>
              ✗ {error}
            </div>
          )}

          <button onClick={handleLogin} disabled={loading} style={{
            width: "100%", padding: 12,
            background: loading ? "#1A1230" : "linear-gradient(135deg, #5B21B6, #6D28D9)",
            border: "1px solid #7C3AED", color: "#EDE9FA",
            borderRadius: 8, fontFamily: "inherit", fontWeight: 700, fontSize: 14.5,
            cursor: loading ? "not-allowed" : "pointer", transition: "all 0.2s",
            boxShadow: loading ? "none" : "0 4px 20px rgba(109,40,217,0.3)",
          }}>
            {loading ? "Authenticating..." : `Sign in as ${role === "admin" ? "Admin" : "Client"}`}
          </button>

          {/* Demo creds */}
          <div style={{ marginTop: 20, padding: 13, background: "#080512", border: "1px solid #1A1230", borderRadius: 8 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#2A2048", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 8 }}>
              Demo · {role}
            </p>
            {DEMO[role].map(({ user, pass }) => (
              <div key={user} onClick={() => { setUsername(user); setPassword(pass); }}
                style={{ fontSize: 12, color: "#4A4060", cursor: "pointer", padding: "4px 8px", borderRadius: 5, fontFamily: "'JetBrains Mono', monospace", marginBottom: 2, transition: "all 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(109,40,217,0.1)"; e.currentTarget.style.color = "#A78BFA"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#4A4060"; }}
              >
                {user} / {pass}
              </div>
            ))}
            <p style={{ fontSize: 10.5, color: "#1A1230", marginTop: 6 }}>Click to auto-fill</p>
          </div>
        </div>
      </div>
    </div>
  );
}