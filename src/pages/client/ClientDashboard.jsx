import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PageHeader from "../../components/layout/PageHeader";
import { Home, List, ArrowLeftRight, FileText, ChevronRight } from "lucide-react";
import { fmtDate } from "../../utils/helpers";

export default function ClientDashboard() {
  const { user } = useAuth();
  const { data } = useData();
  const navigate = useNavigate();

  const myProps = Object.values(data.properties).filter(
    p => p.pan === user?.pan || p.owner.toLowerCase() === user?.name.toLowerCase()
  );

  const myRequests = data.transferRequests.filter(r => r.requestedBy === user?.id);
  const actionColors = { REGISTERED: "green", TRANSFERRED: "orange", VERIFIED: "blue", EDITED: "purple" };

  const myHistory = data.history.filter(h => myProps.some(p => p.id === h.propertyId));

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.name}`}
        subtitle="View and manage your registered land records"
        icon={Home}
      />

      {/* Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "My Properties",    value: myProps.length,                                          color: "#60A5FA" },
          { label: "Total Area (m²)",  value: myProps.reduce((s, p) => s + p.area, 0).toLocaleString(), color: "#C9A84C" },
          { label: "Transfer Requests",value: myRequests.length,                                        color: "#34D399" },
        ].map(({ label, value, color }) => (
          <Card key={label} style={{ padding: 20 }}>
            <div style={{ fontSize: 32, fontWeight: 700, color, fontFamily: "'Cormorant Garamond', serif", lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 12.5, color: "#7A8FA8", marginTop: 6, fontWeight: 600 }}>{label}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* My properties */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>My Properties</h3>
            <span onClick={() => navigate("/client/my-properties")} style={{ fontSize: 12, color: "#C9A84C", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
              View All <ChevronRight size={12} />
            </span>
          </div>
          {myProps.length === 0 ? (
            <div style={{ textAlign: "center", padding: "28px 0", color: "#2A4060", fontSize: 13 }}>
              No properties linked to your account yet.
            </div>
          ) : myProps.slice(0, 4).map(p => (
            <div key={p.id} style={{ padding: "10px 0", borderBottom: "1px solid #0F1A30" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 600, color: "#C9A84C" }}>{p.id}</span>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: "#7A8FA8" }}>{p.area.toLocaleString()} m²</span>
              </div>
              <div style={{ fontSize: 12, color: "#4A6080", marginTop: 3 }}>{p.location}{p.district ? `, ${p.district}` : ""}</div>
            </div>
          ))}
        </Card>

        {/* Recent activity */}
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>My Activity</h3>
          {myHistory.length === 0 ? (
            <div style={{ textAlign: "center", padding: "28px 0", color: "#2A4060", fontSize: 13 }}>No activity yet.</div>
          ) : myHistory.slice(0, 6).map((h, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid #0F1A30", alignItems: "flex-start" }}>
              <Badge text={h.action} color={actionColors[h.action] || "silver"} />
              <div>
                <div style={{ fontSize: 12.5, fontFamily: "'JetBrains Mono', monospace", color: "#C9A84C" }}>{h.propertyId}</div>
                <div style={{ fontSize: 11.5, color: "#2A4060", marginTop: 2 }}>{fmtDate(h.timestamp)}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Quick actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {[
          { icon: List,           label: "My Properties",     sub: "View all linked records",          path: "/client/my-properties",    color: "#60A5FA" },
          { icon: ArrowLeftRight, label: "Request Transfer",  sub: "Submit ownership transfer request", path: "/client/transfer-request", color: "#C9A84C" },
          { icon: FileText,       label: "My Account",        sub: "View credentials & details",        path: "/client/account",          color: "#34D399" },
        ].map(({ icon: Icon, label, sub, path, color }) => (
          <Card key={label} style={{ cursor: "pointer", padding: 20 }} onClick={() => navigate(path)}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ background: `${color}18`, border: `1px solid ${color}30`, borderRadius: 8, padding: 10, flexShrink: 0 }}>
                <Icon size={18} color={color} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: "#E2EAF4" }}>{label}</div>
                <div style={{ fontSize: 12, color: "#4A6080", marginTop: 3 }}>{sub}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}