import { useNavigate } from "react-router-dom";
import { Search, LogIn } from "lucide-react";

export default function PublicNav() {
  const navigate = useNavigate();
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(7,5,14,0.85)",
      borderBottom: "1px solid #1A1230",
      backdropFilter: "blur(16px)",
      display: "flex", alignItems: "center",
      justifyContent: "space-between",
      padding: "0 40px", height: 56,
    }}>
      <div onClick={() => navigate("/")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#A78BFA", boxShadow: "0 0 10px #A78BFA", flexShrink: 0 }} />
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 19, fontWeight: 700, color: "#EDE9FA" }}>
          DigiTerra
        </span>
        <span style={{ fontSize: 9.5, color: "#2A2048", letterSpacing: 2.5, textTransform: "uppercase", marginLeft: 2 }}>
          Registry
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button onClick={() => navigate("/search")} style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "transparent", border: "1px solid #1A1230",
          color: "#7A7590", padding: "6px 14px",
          borderRadius: 7, cursor: "pointer",
          fontFamily: "inherit", fontSize: 13, fontWeight: 500,
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#3D2875"; e.currentTarget.style.color = "#A78BFA"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#1A1230"; e.currentTarget.style.color = "#7A7590"; }}
        >
          <Search size={12} /> Search Records
        </button>
        <button onClick={() => navigate("/login")} style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "#5B21B6", border: "1px solid #6D28D9",
          color: "#EDE9FA", padding: "6px 16px",
          borderRadius: 7, cursor: "pointer",
          fontFamily: "inherit", fontSize: 13, fontWeight: 600,
          transition: "all 0.2s",
        }}>
          <LogIn size={12} /> Sign In
        </button>
      </div>
    </nav>
  );
}