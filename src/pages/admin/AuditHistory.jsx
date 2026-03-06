import { useState } from "react";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import PageHeader from "../../components/layout/PageHeader";
import { Clock } from "lucide-react";
import { fmtDate } from "../../utils/helpers";

const ACTION_COLOR = { REGISTERED: "green", TRANSFERRED: "orange", VERIFIED: "blue", EDITED: "purple", DELETED: "red" };

export default function AuditHistory() {
  const { data } = useData();
  const [filter, setFilter] = useState("all");

  const rows = filter === "all"
    ? data.history
    : data.history.filter(h => h.action === filter);

  return (
    <div>
      <PageHeader title="Audit History" subtitle={`${data.history.length} total append-only log entries`} icon={Clock} />

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {[["all","All"], ["REGISTERED","Registered"], ["TRANSFERRED","Transferred"], ["EDITED","Edited"], ["VERIFIED","Verified"], ["DELETED","Deleted"]].map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} style={{
            padding: "6px 14px", borderRadius: 20,
            border: `1px solid ${filter === k ? "#C9A84C" : "#1A3050"}`,
            background: filter === k ? "rgba(201,168,76,0.1)" : "transparent",
            color: filter === k ? "#C9A84C" : "#4A6080",
            fontSize: 12.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
          }}>{l}</button>
        ))}
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        {rows.length === 0 ? (
          <div style={{ textAlign: "center", padding: 48, color: "#2A4060" }}>No entries.</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  {["Timestamp", "Action", "Property ID", "Details"].map(h => (
                    <th key={h} style={{ padding: "11px 16px", background: "#070E1E", color: "#7A8FA8", fontSize: 11, fontWeight: 600, textAlign: "left", letterSpacing: 0.8, textTransform: "uppercase", borderBottom: "1px solid #1A3050" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((h, i) => (
                  <tr key={i} style={{ background: i % 2 ? "#0A1020" : "#0D1527" }}>
                    <td style={{ padding: "11px 16px", fontSize: 12, color: "#4A6080", whiteSpace: "nowrap" }}>{fmtDate(h.timestamp)}</td>
                    <td style={{ padding: "11px 16px" }}><Badge text={h.action} color={ACTION_COLOR[h.action] || "silver"} /></td>
                    <td style={{ padding: "11px 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 600, color: "#C9A84C" }}>{h.propertyId}</td>
                    <td style={{ padding: "11px 16px", fontSize: 13, color: "#7A8FA8" }}>
                      {h.action === "TRANSFERRED" ? `${h.from} → ${h.to}` : h.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}