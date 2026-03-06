export default function Input({ label, error, ...props }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#7A7590", marginBottom: 5, letterSpacing: 1, textTransform: "uppercase" }}>
          {label}
        </label>
      )}
      <input
        {...props}
        style={{
          width: "100%", padding: "9px 13px",
          border: `1px solid ${error ? "rgba(239,68,68,0.5)" : "#1A1230"}`,
          borderRadius: 7, fontSize: 14,
          background: "#080512", outline: "none",
          fontFamily: "inherit", color: "#EDE9FA",
          boxSizing: "border-box", transition: "border-color 0.2s",
          ...props.style,
        }}
        onFocus={e => e.target.style.borderColor = "#6D28D9"}
        onBlur={e  => e.target.style.borderColor = error ? "rgba(239,68,68,0.5)" : "#1A1230"}
      />
      {error && <p style={{ color: "#F87171", fontSize: 11.5, marginTop: 4 }}>{error}</p>}
    </div>
  );
}