import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import PublicNav from "../../components/layout/PublicNav";
import Badge from "../../components/ui/Badge";
import { Shield, ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import { fmtDate } from "../../utils/helpers";
import { computeHash } from "../../utils/fnv1a";

export default function PropertyDetail() {
  const { id } = useParams();
  const { data } = useData();
  const navigate = useNavigate();
  const prop = data.properties[id];

  const history = data.history.filter(h => h.propertyId === id);
  const actionColors = { REGISTERED: "green", TRANSFERRED: "orange", VERIFIED: "blue", EDITED: "purple", DELETED: "red" };

  if (!prop) return (
    <div style={{ minHeight: "100vh", background: "#060C1A", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Jost', system-ui, sans-serif" }}>
      <PublicNav />
      <div style={{ textAlign: "center", color: "#4A6080" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
        <div style={{ fontSize: 20, color: "#E2EAF4", marginBottom: 8 }}>Property Not Found</div>
        <div style={{ fontSize: 14, marginBottom: 24 }}>No record found for ID: <code style={{ fontFamily: "monospace", color: "#C9A84C" }}>{id}</code></div>
        <button onClick={() => navigate("/search")} style={{ background: "#1E3A6E", border: "none", color: "#E2EAF4", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
          ← Back to Search
        </button>
      </div>
    </div>
  );

  const integrityOk = computeHash(prop) === prop.hash;

  return (
    <div style={{ minHeight: "100vh", background: "#060C1A", fontFamily: "'Jost', system-ui, sans-serif", paddingTop: 60 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Jost:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap'); * { box-sizing: border-box; }`}</style>
      <PublicNav />

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px" }}>
        <button onClick={() => navigate(-1)} style={{ display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "none", color: "#4A6080", cursor: "pointer", fontFamily: "inherit", fontSize: 13, marginBottom: 24 }}>
          <ArrowLeft size={14} /> Back to Results
        </button>

        {/* Header card */}
        <div style={{ background: "#0D1527", border: "1px solid #1A3050", borderRadius: 12, padding: "28px 32px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 20, fontWeight: 600, color: "#C9A84C" }}>{prop.id}</span>
                <Badge text="ACTIVE" color="green" />
                {integrityOk
                  ? <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#34D399" }}><CheckCircle size={13} /> Verified</div>
                  : <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#F87171" }}><XCircle size={13} /> Hash Mismatch</div>
                }
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, color: "#E2EAF4" }}>
                {prop.location}{prop.district ? `, ${prop.district}` : ""}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#E2EAF4", fontFamily: "'Cormorant Garamond', serif" }}>{prop.area.toLocaleString()}</div>
              <div style={{ fontSize: 12, color: "#4A6080" }}>sq. metres</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, paddingTop: 20, borderTop: "1px solid #1A3050" }}>
            {[
              ["Current Owner",   prop.owner],
              ["District",        prop.district || "—"],
              ["State",           prop.state || "—"],
              ["Registered On",   fmtDate(prop.registeredAt)],
              ["Property Status", prop.status?.toUpperCase() || "ACTIVE"],
            ].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 14, color: "#E2EAF4", fontWeight: 500 }}>{val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Integrity */}
        <div style={{ background: "#0D1527", border: `1px solid ${integrityOk ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`, borderRadius: 10, padding: "16px 20px", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Shield size={16} color={integrityOk ? "#34D399" : "#F87171"} />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: integrityOk ? "#34D399" : "#F87171" }}>
                {integrityOk ? "Record Integrity Verified" : "Integrity Check Failed"}
              </div>
              <div style={{ fontSize: 11.5, color: "#4A6080", marginTop: 2, fontFamily: "'JetBrains Mono', monospace" }}>
                {prop.hash}
              </div>
            </div>
          </div>
        </div>

        {/* Ownership history */}
        <div style={{ background: "#0D1527", border: "1px solid #1A3050", borderRadius: 10, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #1A3050" }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#E2EAF4" }}>Ownership History</h3>
          </div>
          {history.length === 0 ? (
            <div style={{ padding: 32, textAlign: "center", color: "#2A4060", fontSize: 13 }}>No history available.</div>
          ) : history.map((h, i) => (
            <div key={i} style={{ display: "flex", gap: 14, padding: "14px 20px", borderBottom: "1px solid #0F1A30", alignItems: "flex-start" }}>
              <Badge text={h.action} color={actionColors[h.action] || "silver"} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, color: "#E2EAF4" }}>
                  {h.action === "TRANSFERRED" ? `${h.from} → ${h.to}` : h.note}
                </div>
                <div style={{ fontSize: 12, color: "#4A6080", marginTop: 3 }}>{fmtDate(h.timestamp)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}