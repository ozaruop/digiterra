import { useEffect } from "react";

export default function Notification({ message, type = "success", onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, [onClose]);
  const s = type === "error"
    ? { bg: "#1A0A1A", border: "rgba(239,68,68,0.5)",    color: "#F87171" }
    : { bg: "#0A0F1A", border: "rgba(167,139,250,0.5)",  color: "#A78BFA" };
  return (
    <div style={{
      position: "fixed", top: 20, right: 24, zIndex: 9999,
      background: s.bg, border: `1px solid ${s.border}`, color: s.color,
      padding: "11px 18px", borderRadius: 8,
      boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
      fontSize: 13.5, fontWeight: 600,
      animation: "slideDown 0.3s ease", maxWidth: 360,
      display: "flex", alignItems: "center", gap: 8,
    }}>
      {type === "error" ? "✗" : "✓"} {message}
    </div>
  );
}