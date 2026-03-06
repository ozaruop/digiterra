import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import PageHeader from "../../components/layout/PageHeader";
import { List, FileText, ExternalLink } from "lucide-react";
import { fmtDate } from "../../utils/helpers";

export default function MyProperties() {
  const { user } = useAuth();
  const { data } = useData();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(null);

  const myProps = Object.values(data.properties).filter(
    p => p.pan === user?.pan || p.owner.toLowerCase() === user?.name.toLowerCase()
  );

  const getHistory = (id) => data.history.filter(h => h.propertyId === id);
  const actionColors = { REGISTERED: "green", TRANSFERRED: "orange", VERIFIED: "blue", EDITED: "purple" };

  return (
    <div>
      <PageHeader
        title="My Properties"
        subtitle={`${myProps.length} properties linked to your account · PAN: ${user?.pan || "N/A"}`}
        icon={List}
      />

      {myProps.length === 0 ? (
        <Card>
          <div style={{ textAlign: "center", padding: "48px 0", color: "#2A4060" }}>
            <List size={40} style={{ opacity: 0.2, marginBottom: 12 }} />
            <div style={{ fontSize: 15, color: "#4A6080", marginBottom: 6 }}>No Properties Found</div>
            <div style={{ fontSize: 13, color: "#2A4060" }}>No properties are linked to PAN: {user?.pan || "N/A"}</div>
          </div>
        </Card>
      ) : myProps.map(p => (
        <Card key={p.id} style={{ marginBottom: 14 }}>
          {/* Header row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, fontWeight: 700, color: "#C9A84C" }}>{p.id}</span>
                <Badge text="ACTIVE" color="green" />
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: "#E2EAF4" }}>
                {p.location}{p.district ? `, ${p.district}` : ""}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: "#E2EAF4", fontFamily: "'Cormorant Garamond', serif", lineHeight: 1 }}>{p.area.toLocaleString()}</div>
              <div style={{ fontSize: 11, color: "#4A6080" }}>sq. metres</div>
            </div>
          </div>

          {/* Details grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, paddingTop: 16, borderTop: "1px solid #1A3050", marginBottom: 16 }}>
            {[
              ["Owner",       p.owner],
              ["State",       p.state || "—"],
              ["Registered",  fmtDate(p.registeredAt)],
            ].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 13.5, color: "#A8B8CC" }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 10 }}>
            <Button variant="ghost" style={{ fontSize: 12.5, padding: "7px 14px" }} onClick={() => navigate(`/client/certificate/${p.id}`)}>
              <FileText size={13} style={{ marginRight: 6 }} />
              Certificate
            </Button>
            <Button variant="ghost" style={{ fontSize: 12.5, padding: "7px 14px" }} onClick={() => window.open(`/property/${p.id}`, "_blank")}>
              <ExternalLink size={13} style={{ marginRight: 6 }} />
              Public View
            </Button>
            <button
              onClick={() => setExpanded(expanded === p.id ? null : p.id)}
              style={{ marginLeft: "auto", background: "transparent", border: "none", color: "#4A6080", cursor: "pointer", fontSize: 12.5, fontFamily: "inherit" }}
            >
              {expanded === p.id ? "Hide History ▲" : "View History ▼"}
            </button>
          </div>

          {/* History */}
          {expanded === p.id && (
            <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #1A3050" }}>
              <div style={{ fontSize: 11, color: "#2A4060", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Ownership History</div>
              {getHistory(p.id).length === 0 ? (
                <div style={{ fontSize: 13, color: "#2A4060" }}>No history available.</div>
              ) : getHistory(p.id).map((h, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: "1px solid #0F1A30", alignItems: "flex-start" }}>
                  <Badge text={h.action} color={actionColors[h.action] || "silver"} />
                  <div>
                    <div style={{ fontSize: 13, color: "#A8B8CC" }}>
                      {h.action === "TRANSFERRED" ? `${h.from} → ${h.to}` : h.note}
                    </div>
                    <div style={{ fontSize: 11.5, color: "#2A4060", marginTop: 2 }}>{fmtDate(h.timestamp)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}