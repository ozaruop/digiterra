import { useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PageHeader from "../../components/layout/PageHeader";
import { Home, Building, ArrowLeftRight, Shield, Activity, ChevronRight, Clock, Users } from "lucide-react";
import { fmtDate } from "../../utils/helpers";

export default function Dashboard() {
  const { data, stats } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();

  const recentProps = Object.values(data.properties)
    .sort((a, b) => new Date(b.registeredAt) - new Date(a.registeredAt))
    .slice(0, 5);

  const actionColors = { REGISTERED: "green", TRANSFERRED: "orange", VERIFIED: "blue", EDITED: "purple", DELETED: "red" };

  const statCards = [
    { label: "Total Properties",  value: stats.total,     icon: Building,       color: "#60A5FA" },
    { label: "Transfers Done",    value: stats.transfers, icon: ArrowLeftRight, color: "#C9A84C" },
    { label: "Pending Requests",  value: stats.pending,   icon: Clock,          color: "#F87171" },
    { label: "Integrity Checks",  value: stats.verified,  icon: Shield,         color: "#34D399" },
  ];

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.name}`}
        subtitle="Full administrative access · DigiTerra Land Registry"
        icon={Home}
      />

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 36, fontWeight: 700, color, fontFamily: "'Cormorant Garamond', serif", lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: "#7A8FA8", marginTop: 6 }}>{label}</div>
              </div>
              <div style={{ background: `${color}18`, border: `1px solid ${color}30`, borderRadius: 8, padding: 10 }}>
                <Icon size={18} color={color} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Pending requests alert */}
      {stats.pending > 0 && (
        <div onClick={() => navigate("/admin/transfer-requests")}
          style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 10, padding: "14px 20px", marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Clock size={16} color="#F97316" />
            <span style={{ color: "#F97316", fontWeight: 600, fontSize: 14 }}>{stats.pending} pending transfer request{stats.pending > 1 ? "s" : ""} awaiting your review</span>
          </div>
          <ChevronRight size={16} color="#F97316" />
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Recent properties */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>Recent Properties</h3>
            <span onClick={() => navigate("/admin/properties")} style={{ fontSize: 12, color: "#C9A84C", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
              View All <ChevronRight size={12} />
            </span>
          </div>
          {recentProps.length === 0 ? (
            <div style={{ textAlign: "center", padding: "24px 0", color: "#2A4060", fontSize: 13 }}>
              No properties yet.{" "}
              <span onClick={() => navigate("/admin/add")} style={{ color: "#C9A84C", cursor: "pointer" }}>Add first →</span>
            </div>
          ) : recentProps.map(p => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #0F1A30" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#C9A84C", fontFamily: "'JetBrains Mono', monospace" }}>{p.id}</div>
                <div style={{ fontSize: 12, color: "#4A6080", marginTop: 2 }}>{p.owner} · {p.location}</div>
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: "#7A8FA8" }}>{p.area.toLocaleString()} m²</div>
            </div>
          ))}
        </Card>

        {/* Recent activity */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>Recent Activity</h3>
            <span onClick={() => navigate("/admin/history")} style={{ fontSize: 12, color: "#C9A84C", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
              Full Log <ChevronRight size={12} />
            </span>
          </div>
          {data.history.length === 0 ? (
            <div style={{ textAlign: "center", padding: "24px 0", color: "#2A4060", fontSize: 13 }}>No activity yet.</div>
          ) : data.history.slice(0, 7).map((h, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid #0F1A30", alignItems: "flex-start" }}>
              <Badge text={h.action} color={actionColors[h.action] || "silver"} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, color: "#A8B8CC", fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{h.propertyId}</div>
                <div style={{ fontSize: 11.5, color: "#2A4060", marginTop: 2 }}>{fmtDate(h.timestamp)}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* DSA banner */}
      <Card style={{ background: "linear-gradient(135deg, #070E1E, #0D1E40)", border: "1px solid #1E3A6E", padding: "20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 700, color: "#E2EAF4", marginBottom: 4 }}>DSA Engine Active</div>
            <div style={{ fontSize: 12.5, color: "#4A6080" }}>Hash Table · FNV-1a Hashing · Linked List History · Area-Sorted AVL Reporting</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
            {["O(1) Lookup", "FNV-1a", "Audit Log", "AVL Sort"].map(t => (
              <Badge key={t} text={t} color="gold" />
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}