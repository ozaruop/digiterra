export default function Card({ children, style = {}, onClick, hover = false }) {
  return (
    <div
      onClick={onClick}
      style={{
        background:   "#0D0A1B",
        borderRadius: 10,
        border:       "1px solid #1A1230",
        boxShadow:    "0 2px 20px rgba(0,0,0,0.5)",
        padding:      24,
        transition:   hover || onClick ? "border-color 0.2s, transform 0.2s" : "none",
        cursor:       onClick ? "pointer" : "default",
        ...style,
      }}
      onMouseEnter={e => { if (onClick || hover) { e.currentTarget.style.borderColor = "#3D2875"; e.currentTarget.style.transform = "translateY(-1px)"; }}}
      onMouseLeave={e => { if (onClick || hover) { e.currentTarget.style.borderColor = "#1A1230"; e.currentTarget.style.transform = "translateY(0)"; }}}
    >
      {children}
    </div>
  );
}