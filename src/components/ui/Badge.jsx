export default function Badge({ text, color = "purple" }) {
  const map = {
    purple: { bg: "rgba(167,139,250,0.12)", fg: "#A78BFA", border: "rgba(167,139,250,0.3)" },
    green:  { bg: "rgba(16,185,129,0.1)",   fg: "#34D399", border: "rgba(16,185,129,0.3)"  },
    blue:   { bg: "rgba(96,165,250,0.1)",   fg: "#93C5FD", border: "rgba(96,165,250,0.3)"  },
    orange: { bg: "rgba(251,146,60,0.1)",   fg: "#FCA370", border: "rgba(251,146,60,0.3)"  },
    red:    { bg: "rgba(239,68,68,0.1)",    fg: "#F87171", border: "rgba(239,68,68,0.3)"   },
    silver: { bg: "rgba(148,163,184,0.1)",  fg: "#94A3B8", border: "rgba(148,163,184,0.3)" },
    gold:   { bg: "rgba(251,191,36,0.1)",   fg: "#FCD34D", border: "rgba(251,191,36,0.3)"  },
  };
  const s = map[color] || map.purple;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "2px 9px", borderRadius: 20,
      background: s.bg, color: s.fg,
      border: `1px solid ${s.border}`,
      fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
      whiteSpace: "nowrap",
    }}>
      {text}
    </span>
  );
}