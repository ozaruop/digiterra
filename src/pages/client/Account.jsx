import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/layout/PageHeader";
import { User, Eye, EyeOff, Shield } from "lucide-react";
import { fmtDate } from "../../utils/helpers";

export default function Account() {
  const { user } = useAuth();
  const { data } = useData();
  const [showPass, setShowPass] = useState(false);

  const myProps = Object.values(data.properties).filter(
    p => p.pan === user?.pan || p.owner.toLowerCase() === user?.name.toLowerCase()
  );

  return (
    <div style={{ maxWidth: 600 }}>
      <PageHeader title="My Account" subtitle="Your DigiTerra account details and linked properties." icon={User} />

      {/* Profile card */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.3)", borderRadius: "50%", width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: "#60A5FA" }}>{user?.name?.[0]}</span>
          </div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#E2EAF4", fontFamily: "'Cormorant Garamond', serif" }}>{user?.name}</div>
            <div style={{ fontSize: 12, color: "#4A6080", textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>Property Owner · Client</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, border: "1px solid #1A3050", borderRadius: 8, overflow: "hidden" }}>
          {[
            ["Account ID",    user?.id],
            ["PAN Number",    user?.pan || "Not linked"],
            ["Username",      user?.username],
            ["Account Type",  "Client / Property Owner"],
            ["Member Since",  fmtDate(user?.createdAt)],
            ["Created By",    user?.createdBy === "system" ? "System" : "Admin"],
          ].map(([label, val], i) => (
            <div key={label} style={{ padding: "13px 18px", background: i % 4 < 2 ? "#0A1020" : "#0D1527", borderBottom: i < 4 ? "1px solid #1A3050" : "none", borderRight: i % 2 === 0 ? "1px solid #1A3050" : "none" }}>
              <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 13.5, color: "#A8B8CC", fontFamily: label === "Account ID" || label === "Username" ? "'JetBrains Mono', monospace" : "inherit" }}>{val}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Credentials */}
      <Card style={{ marginBottom: 20 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>Login Credentials</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ background: "#0A1020", border: "1px solid #1A3050", borderRadius: 8, padding: "12px 16px" }}>
            <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 }}>Username</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, color: "#C9A84C" }}>{user?.username}</div>
          </div>
          <div style={{ background: "#0A1020", border: "1px solid #1A3050", borderRadius: 8, padding: "12px 16px" }}>
            <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 }}>Password</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, color: "#A8B8CC" }}>
                {showPass ? user?.password : "••••••••"}
              </span>
              <button onClick={() => setShowPass(v => !v)} style={{ background: "none", border: "none", color: "#4A6080", cursor: "pointer", padding: 0, display: "flex" }}>
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: "#2A4060", marginTop: 12, display: "flex", alignItems: "center", gap: 6 }}>
          <Shield size={12} /> Keep these credentials secure. Contact admin to reset your password.
        </div>
      </Card>

      {/* Linked properties summary */}
      <Card>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>Linked Properties ({myProps.length})</h3>
        {myProps.length === 0 ? (
          <div style={{ fontSize: 13, color: "#2A4060" }}>No properties linked to your account.</div>
        ) : myProps.map(p => (
          <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #0F1A30" }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 600, color: "#C9A84C" }}>{p.id}</div>
              <div style={{ fontSize: 12, color: "#4A6080", marginTop: 2 }}>{p.location}{p.district ? `, ${p.district}` : ""}</div>
            </div>
            <div style={{ fontSize: 12.5, color: "#7A8FA8", fontWeight: 600 }}>{p.area.toLocaleString()} m²</div>
          </div>
        ))}
      </Card>
    </div>
  );
}