export default function Button({ children, variant = "primary", onClick, disabled, style = {}, type = "button" }) {
  const variants = {
    primary: { background: "#5B21B6", color: "#EDE9FA", border: "1px solid #6D28D9" },
    accent:  { background: "#A78BFA", color: "#07050E", border: "1px solid #C4B5FD" },
    danger:  { background: "rgba(239,68,68,0.15)", color: "#F87171", border: "1px solid rgba(239,68,68,0.4)" },
    ghost:   { background: "transparent", color: "#94A3B8", border: "1px solid #1A1230" },
    success: { background: "rgba(16,185,129,0.15)", color: "#34D399", border: "1px solid rgba(16,185,129,0.4)" },
    silver:  { background: "#1A1535", color: "#94A3B8", border: "1px solid #2A2048" },
  };
  const s = variants[variant] || variants.primary;
  return (
    <button
      type={type} onClick={onClick} disabled={disabled}
      style={{
        ...s, padding: "9px 20px", borderRadius: 7,
        fontFamily: "inherit", fontWeight: 600, fontSize: 13.5,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1, transition: "all 0.2s",
        letterSpacing: 0.2, display: "inline-flex", alignItems: "center", gap: 6,
        ...style,
      }}
    >
      {children}
    </button>
  );
}