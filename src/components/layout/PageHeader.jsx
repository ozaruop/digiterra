export default function PageHeader({ title, subtitle, icon: Icon }) {
  return (
    <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid #1A1230" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 5 }}>
        {Icon && (
          <div style={{
            background: "rgba(109,40,217,0.15)", border: "1px solid rgba(109,40,217,0.3)",
            borderRadius: 8, padding: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon size={17} color="#A78BFA" />
          </div>
        )}
        <h1 style={{
          margin: 0,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 26, fontWeight: 700,
          color: "#EDE9FA", letterSpacing: 0.3,
        }}>
          {title}
        </h1>
      </div>
      {subtitle && (
        <p style={{ margin: 0, fontSize: 13, color: "#4A4060", paddingLeft: Icon ? 44 : 0 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}