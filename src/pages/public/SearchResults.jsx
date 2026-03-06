import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useData } from "../../context/DataContext";
import PublicNav from "../../components/layout/PublicNav";
import Badge from "../../components/ui/Badge";
import { Search, ArrowRight } from "lucide-react";
import { fmtDateShort } from "../../utils/helpers";

export default function SearchResults() {
  const { data } = useData();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery]   = useState(searchParams.get("q") || "");
  const [mode, setMode]     = useState("all");
  const [minArea, setMinArea] = useState("");
  const [maxArea, setMaxArea] = useState("");

  const props = Object.values(data.properties);

  const results = query.trim().length < 2 ? [] : props.filter(p => {
    const q = query.trim().toLowerCase();
    const matchText =
      mode === "all"      ? [p.id, p.owner, p.location, p.district, p.state].some(v => (v||"").toLowerCase().includes(q)) :
      mode === "id"       ? p.id.toLowerCase().includes(q) :
      mode === "owner"    ? p.owner.toLowerCase().includes(q) :
      mode === "location" ? (p.location + " " + p.district + " " + p.state).toLowerCase().includes(q) : true;
    const matchMin = !minArea || p.area >= Number(minArea);
    const matchMax = !maxArea || p.area <= Number(maxArea);
    return matchText && matchMin && matchMax;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#060C1A", fontFamily: "'Jost', system-ui, sans-serif", paddingTop: 60 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Jost:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap'); * { box-sizing: border-box; }`}</style>
      <PublicNav />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 700, color: "#E2EAF4", marginBottom: 24 }}>
          Search Land Records
        </h1>

        {/* Search box */}
        <div style={{ display: "flex", gap: 0, background: "#0D1527", border: "1px solid #1A3050", borderRadius: 8, overflow: "hidden", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", paddingLeft: 16 }}><Search size={16} color="#4A6080" /></div>
          <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && {}}
            placeholder="Search by Property ID, Owner Name, Location..."
            style={{ flex: 1, padding: "13px 14px", background: "transparent", border: "none", color: "#E2EAF4", fontSize: 14.5, fontFamily: "inherit", outline: "none" }}
          />
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
          {[["all","All Fields"],["id","Property ID"],["owner","Owner"],["location","Location"]].map(([k,l]) => (
            <button key={k} onClick={() => setMode(k)} style={{
              padding: "6px 14px", borderRadius: 20,
              border: `1px solid ${mode === k ? "#C9A84C" : "#1A3050"}`,
              background: mode === k ? "rgba(201,168,76,0.1)" : "transparent",
              color: mode === k ? "#C9A84C" : "#4A6080",
              fontSize: 12.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
            }}>{l}</button>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
            <input value={minArea} onChange={e => setMinArea(e.target.value)} placeholder="Min m²"
              style={{ width: 80, padding: "6px 10px", background: "#0A1020", border: "1px solid #1A3050", borderRadius: 6, color: "#E2EAF4", fontSize: 12.5, fontFamily: "inherit", outline: "none" }} />
            <span style={{ color: "#4A6080", fontSize: 12 }}>to</span>
            <input value={maxArea} onChange={e => setMaxArea(e.target.value)} placeholder="Max m²"
              style={{ width: 80, padding: "6px 10px", background: "#0A1020", border: "1px solid #1A3050", borderRadius: 6, color: "#E2EAF4", fontSize: 12.5, fontFamily: "inherit", outline: "none" }} />
          </div>
        </div>

        {/* Results */}
        {query.trim().length < 2 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#2A4060" }}>
            <Search size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
            <div style={{ fontSize: 16, color: "#4A6080" }}>Enter at least 2 characters to search</div>
            <div style={{ fontSize: 13, color: "#2A4060", marginTop: 6 }}>{props.length} properties in the registry</div>
          </div>
        ) : results.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontSize: 16, color: "#4A6080" }}>No results found for "{query}"</div>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 13, color: "#4A6080", marginBottom: 16 }}>{results.length} result{results.length !== 1 ? "s" : ""} found</div>
            {results.map(p => (
              <div key={p.id} onClick={() => navigate(`/property/${p.id}`)}
                style={{ background: "#0D1527", border: "1px solid #1A3050", borderRadius: 10, padding: "18px 20px", marginBottom: 12, cursor: "pointer", transition: "border-color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#2A4F8F"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#1A3050"}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 600, color: "#C9A84C" }}>{p.id}</span>
                      <Badge text="ACTIVE" color="green" />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, fontSize: 13, color: "#7A8FA8" }}>
                      <span>👤 {p.owner}</span>
                      <span>📍 {p.location}{p.district ? `, ${p.district}` : ""}</span>
                      <span>📐 {p.area.toLocaleString()} m²</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#4A6080", fontSize: 12, marginLeft: 16 }}>
                    {fmtDateShort(p.registeredAt)} <ArrowRight size={13} />
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}