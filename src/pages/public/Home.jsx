import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import PublicNav from "../../components/layout/PublicNav";
import { Search, Shield, FileText, BarChart2, Lock, Database, ArrowRight, ChevronRight } from "lucide-react";

function AnimatedCounter({ target, duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      let start = 0;
      const step = target / (duration / 16);
      const t = setInterval(() => {
        start += step;
        if (start >= target) { setCount(target); clearInterval(t); }
        else setCount(Math.floor(start));
      }, 16);
      obs.disconnect();
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { stats, data } = useData();

  const recentProps = Object.values(data.properties)
    .sort((a, b) => new Date(b.registeredAt) - new Date(a.registeredAt))
    .slice(0, 5);

  const handleSearch = () => {
    if (query.trim().length >= 2) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const FEATURES = [
    { icon: Shield,   color: "#A78BFA", title: "FNV-1a Tamper Detection",   desc: "Every property secured with a 64-bit cryptographic hash. Unauthorized changes are instantly detected." },
    { icon: Database, color: "#93C5FD", title: "O(1) Hash Table Lookups",   desc: "Property lookups run in constant time regardless of registry size — classic hash table with chaining." },
    { icon: BarChart2,color: "#34D399", title: "AVL Tree Area Sorting",     desc: "Area reports use O(log n) insertion and O(n) inorder traversal — a self-balancing AVL tree." },
    { icon: FileText, color: "#FCA370", title: "Append-Only Audit Log",     desc: "Every action is permanently logged. Registrations, transfers, and checks form an immutable trail." },
    { icon: Lock,     color: "#F9A8D4", title: "Role-Based Access Control", desc: "Three-tier system: public read-only access, authenticated client portal, and admin controls." },
    { icon: Search,   color: "#FCD34D", title: "Public Search Portal",      desc: "Anyone can search the registry by ID, owner, or location. No login required." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#07050E", fontFamily: "'Inter', system-ui, sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        @keyframes fadeUp   { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
        @keyframes float    { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
        @keyframes gridMove { from { transform:translateY(0); } to { transform:translateY(48px); } }
        @keyframes orbit    { from { transform:rotate(0deg) translateX(120px) rotate(0deg); } to { transform:rotate(360deg) translateX(120px) rotate(-360deg); } }
        @keyframes pulse    { 0%,100% { opacity:0.4; transform:scale(1); } 50% { opacity:0.8; transform:scale(1.05); } }
        .search-input:focus { border-color: #6D28D9 !important; box-shadow: 0 0 0 3px rgba(109,40,217,0.15) !important; }
        .feature-card:hover { border-color: #3D2875 !important; transform: translateY(-3px) !important; }
        .recent-row:hover   { background: rgba(109,40,217,0.06) !important; cursor:pointer; }
      `}</style>

      <PublicNav />

      {/* ── HERO ──────────────────────────────────────────── */}
      <div style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "100px 24px 80px", overflow: "hidden" }}>

        {/* Animated grid */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", opacity: 0.035 }}>
          <div style={{
            position: "absolute", inset: "-48px",
            backgroundImage: "linear-gradient(#A78BFA 1px, transparent 1px), linear-gradient(90deg, #A78BFA 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            animation: "gridMove 8s linear infinite",
          }} />
        </div>

        {/* Purple glow blobs */}
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(109,40,217,0.12) 0%, transparent 65%)", top: "10%", left: "50%", transform: "translateX(-50%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%)", bottom: "15%", right: "15%", pointerEvents: "none", animation: "pulse 6s ease-in-out infinite" }} />

        {/* Orbiting dot */}
        <div style={{ position: "absolute", top: "50%", left: "50%", width: 0, height: 0, pointerEvents: "none" }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#A78BFA", animation: "orbit 12s linear infinite", boxShadow: "0 0 12px #A78BFA" }} />
        </div>

        {/* Content */}
        <div style={{ position: "relative", textAlign: "center", maxWidth: 780, animation: "fadeUp 0.8s ease" }}>

          {/* Pill badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(109,40,217,0.1)", border: "1px solid rgba(109,40,217,0.3)", borderRadius: 20, padding: "5px 14px", fontSize: 11.5, color: "#A78BFA", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 32 }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#A78BFA", animation: "pulse 2s ease-in-out infinite" }} />
            Official Digital Land Registry
          </div>

          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(42px, 7.5vw, 80px)", fontWeight: 700, color: "#EDE9FA", lineHeight: 1.0, marginBottom: 24, letterSpacing: -0.5 }}>
            Secure Land Records<br />
            <span style={{
              background: "linear-gradient(135deg, #A78BFA, #C4B5FD, #A78BFA)",
              backgroundSize: "200%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 4s linear infinite",
            }}>
              Built on Integrity
            </span>
          </h1>

          <p style={{ fontSize: 16, color: "#4A4060", lineHeight: 1.75, marginBottom: 52, maxWidth: 520, margin: "0 auto 52px" }}>
            Search, verify, and manage land ownership records with cryptographic integrity checks and a tamper-proof audit trail.
          </p>

          {/* Search bar */}
          <div style={{ display: "flex", maxWidth: 620, margin: "0 auto 56px", background: "#0D0A1B", border: "1px solid #2A1F40", borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 40px rgba(109,40,217,0.15)" }}>
            <div style={{ display: "flex", alignItems: "center", paddingLeft: 18 }}>
              <Search size={16} color="#3D2875" />
            </div>
            <input
              className="search-input"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              placeholder="Search by Property ID, Owner Name, or Location..."
              style={{ flex: 1, padding: "16px 14px", background: "transparent", border: "none", color: "#EDE9FA", fontSize: 15, fontFamily: "inherit", outline: "none" }}
            />
            <button onClick={handleSearch} style={{
              padding: "0 26px", background: "linear-gradient(135deg, #5B21B6, #6D28D9)",
              border: "none", color: "#EDE9FA", fontFamily: "inherit",
              fontWeight: 600, fontSize: 14, cursor: "pointer",
              borderLeft: "1px solid #2A1F40",
              display: "flex", alignItems: "center", gap: 7,
              transition: "all 0.2s",
            }}>
              Search <ArrowRight size={14} />
            </button>
          </div>

          {/* Animated stat counters */}
          <div style={{ display: "flex", justifyContent: "center", gap: 60 }}>
            {[
              [stats.total,     "Properties"],
              [stats.transfers, "Transfers"],
              [stats.verified,  "Verifications"],
            ].map(([val, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 44, fontWeight: 700, lineHeight: 1, background: "linear-gradient(135deg, #A78BFA, #C4B5FD)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  <AnimatedCounter target={val} />
                </div>
                <div style={{ fontSize: 11.5, color: "#3D2875", marginTop: 5, letterSpacing: 0.5, textTransform: "uppercase" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RECENT PROPERTIES ────────────────────────────── */}
      <div style={{ padding: "0 40px 80px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, color: "#EDE9FA" }}>Recent Registrations</h2>
          <button onClick={() => navigate("/search")} style={{ display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "none", color: "#A78BFA", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600 }}>
            View all <ChevronRight size={14} />
          </button>
        </div>
        <div style={{ background: "#0D0A1B", border: "1px solid #1A1230", borderRadius: 12, overflow: "hidden" }}>
          {recentProps.map((p, i) => (
            <div key={p.id} className="recent-row" onClick={() => navigate(`/property/${p.id}`)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: i < recentProps.length - 1 ? "1px solid #0F0A1E" : "none", transition: "background 0.15s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 32, height: 32, background: "rgba(109,40,217,0.1)", border: "1px solid rgba(109,40,217,0.2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#7C3AED" }}>{i + 1}</span>
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 600, color: "#A78BFA" }}>{p.id}</div>
                  <div style={{ fontSize: 12.5, color: "#4A4060", marginTop: 2 }}>{p.owner} · {p.location}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#7A7590" }}>{p.area.toLocaleString()} m²</span>
                <ArrowRight size={13} color="#2A2048" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ─────────────────────────────────────── */}
      <div style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto", borderTop: "1px solid #1A1230" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 10.5, color: "#3D2875", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Architecture</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: "#EDE9FA", marginBottom: 12 }}>
            Built on Proven DSA Principles
          </h2>
          <p style={{ fontSize: 14.5, color: "#4A4060", maxWidth: 480, margin: "0 auto" }}>
            Every feature maps directly to a core data structure or algorithm.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {FEATURES.map(({ icon: Icon, color, title, desc }) => (
            <div key={title} className="feature-card" style={{
              background: "#0D0A1B", border: "1px solid #1A1230",
              borderRadius: 12, padding: "22px 24px",
              transition: "all 0.25s",
            }}>
              <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, background: `${color}15`, border: `1px solid ${color}30`, borderRadius: 10, marginBottom: 14 }}>
                <Icon size={18} color={color} />
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: "#EDE9FA", marginBottom: 8 }}>{title}</div>
              <div style={{ fontSize: 13, color: "#4A4060", lineHeight: 1.65 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA ──────────────────────────────────────────── */}
      <div style={{ padding: "0 40px 100px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ background: "linear-gradient(135deg, #0D0A1B, #110A28)", border: "1px solid #2A1F40", borderRadius: 16, padding: "52px 56px", textAlign: "center", position: "relative", overflow: "hidden", boxShadow: "0 0 80px rgba(109,40,217,0.08)" }}>
          <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(109,40,217,0.1) 0%, transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
          <div style={{ position: "relative" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: "#EDE9FA", marginBottom: 12 }}>
              Access Your Account
            </h2>
            <p style={{ fontSize: 15, color: "#4A4060", marginBottom: 32 }}>
              Registered property owners can log in to view certificates, check history, and request transfers.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button onClick={() => navigate("/login")} style={{ padding: "12px 28px", background: "linear-gradient(135deg, #5B21B6, #6D28D9)", border: "1px solid #7C3AED", color: "#EDE9FA", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, fontSize: 14.5, boxShadow: "0 4px 20px rgba(109,40,217,0.35)" }}>
                Sign In
              </button>
              <button onClick={() => navigate("/search")} style={{ padding: "12px 28px", background: "transparent", border: "1px solid #2A1F40", color: "#7A7590", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, fontSize: 14.5 }}>
                Search Registry
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid #1A1230", padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#A78BFA", boxShadow: "0 0 6px #A78BFA" }} />
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: "#EDE9FA" }}>DigiTerra</span>
        </div>
        <div style={{ fontSize: 11.5, color: "#1A1230" }}>© 2026 · Digital Land Registry System</div>
        <button onClick={() => navigate("/login")} style={{ background: "transparent", border: "1px solid #1A1230", color: "#3D2875", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", fontSize: 12 }}>
          Admin →
        </button>
      </div>
    </div>
  );
}