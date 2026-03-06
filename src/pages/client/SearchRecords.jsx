import { useState } from "react";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PageHeader from "../../components/layout/PageHeader";
import { Search } from "lucide-react";
import { fmtDate } from "../../utils/helpers";

export default function SearchRecords() {
  const { data } = useData();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("id");
  const [expanded, setExpanded] = useState(null);

  const results = query.trim().length < 2 ? [] : Object.values(data.properties).filter(p => {
    const q = query.trim().toLowerCase();
    if (mode === "id")    return p.id.toLowerCase().includes(q);
    if (mode === "owner") return p.owner.toLowerCase().includes(q);
    if (mode === "pan")   return (p.pan || "").toLowerCase().includes(q);
    return false;
  });

  return (
    <div>
      <PageHeader title="Search Records" subtitle="Search the land registry by Property ID, Owner Name, or PAN." icon={Search} />

      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          {[["id", "Property ID"], ["owner", "Owner Name"], ["pan", "PAN Number"]].map(([k, l]) => (
            <button key={k} onClick={() => { setMode(k); setQuery(""); }}
              style={{ padding: "7px 16px", borderRadius: 20, border: "1.5px solid", borderColor: mode === k ? "#1B4332" : "#E5E1D8", background: mode === k ? "#1B4332" : "#fff", color: mode === k ? "#fff" : "#6B7280", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
              {l}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={`Search by ${mode === "id" ? "Property ID" : mode === "owner" ? "Owner Name" : "PAN Number"}...`}
          style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #1B4332", borderRadius: 8, fontSize: 14.5, outline: "none", fontFamily: "inherit", background: "#FAFAF7", boxSizing: "border-box" }}
        />
      </Card>

      {query.trim().length >= 2 && (
        results.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "#9CA3AF" }}>
            <Search size={36} style={{ marginBottom: 8, opacity: 0.3 }} /><br />
            No results for "{query}"
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 12 }}>
              {results.length} result{results.length !== 1 ? "s" : ""} found
            </div>
            {results.map(p => (
              <Card key={p.id} style={{ marginBottom: 12, cursor: "pointer" }} onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                      <span style={{ fontFamily: "monospace", fontSize: 15, fontWeight: 700, color: "#1B4332" }}>{p.id}</span>
                      <Badge text="ACTIVE" color="green" />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontSize: 13, color: "#374151" }}>
                      <span>👤 {p.owner}</span>
                      <span>📍 {p.location}</span>
                      <span>📐 {p.area} m²</span>
                    </div>
                  </div>
                  <span style={{ color: "#9CA3AF", marginLeft: 12 }}>{expanded === p.id ? "▲" : "▼"}</span>
                </div>
                {expanded === p.id && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #F3F4F6" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: 13 }}>
                      <div>
                        <div style={{ color: "#9CA3AF", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>PAN</div>
                        <div style={{ fontFamily: "monospace", fontWeight: 600 }}>{p.pan || "—"}</div>
                      </div>
                      <div>
                        <div style={{ color: "#9CA3AF", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>Registered</div>
                        <div>{fmtDate(p.registeredAt)}</div>
                      </div>
                      <div style={{ gridColumn: "1 / -1" }}>
                        <div style={{ color: "#9CA3AF", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>Integrity Hash</div>
                        <div style={{ fontFamily: "monospace", fontSize: 11.5, wordBreak: "break-all", color: "#374151" }}>{p.hash}</div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )
      )}
    </div>
  );
}