import { useEffect } from "react";
import Button from "./Button";

export default function Modal({ title, children, onClose, onConfirm, confirmText = "Confirm", confirmVariant = "primary", width = 480 }) {
  useEffect(() => {
    const h = e => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(6px)" }}
    >
      <div style={{ background: "#0D0A1B", border: "1px solid #2A1F40", borderRadius: 12, width: "100%", maxWidth: width, boxShadow: "0 24px 80px rgba(109,40,217,0.15)", animation: "fadeUp 0.2s ease" }}>
        <div style={{ padding: "18px 22px", borderBottom: "1px solid #1A1230", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#EDE9FA" }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#4A4060", cursor: "pointer", fontSize: 22, lineHeight: 1, padding: "0 4px" }}>×</button>
        </div>
        <div style={{ padding: 22 }}>{children}</div>
        {onConfirm && (
          <div style={{ padding: "14px 22px", borderTop: "1px solid #1A1230", display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button variant={confirmVariant} onClick={onConfirm}>{confirmText}</Button>
          </div>
        )}
      </div>
    </div>
  );
}