import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/layout/PageHeader";
import { BarChart2 } from "lucide-react";

export default function AreaReport() {
  const { data } = useData();
  const rows = Object.values(data.properties).sort((a, b) => b.area - a.area);
  const total = rows.reduce((s, p) => s + p.area, 0);
  const max = rows[0]?.area || 1;

  return (
    <div>
      <PageHeader title="Area Report" subtitle="Properties sorted by area — equivalent to AVL Tree inorder traversal (O log n)." icon={BarChart2} />

      {rows.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 20 }}>
          {[
            ["Total Registry Area", `${total.toLocaleString()} m²`],
            ["Largest Property",    `${rows[0].area.toLocaleString()} m²`],
            ["Smallest Property",   `${rows[rows.length - 1].area.toLocaleString()} m²`],
          ].map(([label, val]) => (
            <Card key={label} style={{ padding: 18, textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#C9A84C", fontFamily: "'Cormorant Garamond', serif" }}>{val}</div>
              <div style={{ fontSize: 12, color: "#4A6080", marginTop: 4 }}>{label}</div>
            </Card>
          ))}
        </div>
      )}

      <Card style={{ padding: 0, overflow: "hidden" }}>
        {rows.length === 0 ? (
          <div style={{ textAlign: "center", padding: 48, color: "#2A4060" }}>No properties to report.</div>
        ) : rows.map((p, i) => (
          <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 20px", borderBottom: "1px solid #0F1A30" }}>
            <div style={{ width: 28, height: 28, background: i < 3 ? "#0F1E3A" : "#0A1020", border: `1px solid ${i < 3 ? "#C9A84C" : "#1A3050"}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: i < 3 ? "#C9A84C" : "#4A6080", flexShrink: 0 }}>
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 600, color: "#C9A84C" }}>{p.id}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>{p.area.toLocaleString()} m²</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 12.5, color: "#4A6080" }}>{p.owner} · {p.location}{p.district ? `, ${p.district}` : ""}</span>
                <span style={{ fontSize: 12, color: "#2A4060" }}>{((p.area / total) * 100).toFixed(1)}%</span>
              </div>
              <div style={{ height: 3, background: "#0A1020", borderRadius: 2 }}>
                <div style={{ height: 3, background: i < 3 ? "#C9A84C" : "#1E3A6E", borderRadius: 2, width: `${(p.area / max) * 100}%` }} />
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}