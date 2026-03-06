import { useState } from "react";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import PageHeader from "../../components/layout/PageHeader";
import { List, Pencil, Trash2 } from "lucide-react";
import { fmtDateShort } from "../../utils/helpers";

export default function AllProperties() {
  const { data, editProperty, deleteProperty } = useData();
  const [sortBy, setSortBy]   = useState("registeredAt");
  const [sortDir, setSortDir] = useState(-1);
  const [searchQ, setSearchQ] = useState("");
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editForm, setEditForm] = useState({});

  let rows = Object.values(data.properties);
  if (searchQ) rows = rows.filter(p =>
    [p.id, p.owner, p.location, p.pan || "", p.district || ""].some(v => v.toLowerCase().includes(searchQ.toLowerCase()))
  );
  rows.sort((a, b) => {
    let va = a[sortBy], vb = b[sortBy];
    if (typeof va === "string") { va = va.toLowerCase(); vb = vb.toLowerCase(); }
    return va < vb ? -sortDir : va > vb ? sortDir : 0;
  });

  const toggle = (col) => sortBy === col ? setSortDir(d => -d) : (setSortBy(col), setSortDir(-1));

  const openEdit = (p) => { setEditTarget(p); setEditForm({ owner: p.owner, area: p.area, location: p.location, district: p.district || "", state: p.state || "" }); };

  const confirmEdit = () => {
    editProperty(editTarget.id, { ...editForm, area: Number(editForm.area) });
    setEditTarget(null);
  };

  const confirmDelete = () => {
    deleteProperty(deleteTarget.id);
    setDeleteTarget(null);
  };

  const TH = ({ col, children }) => (
    <th onClick={() => toggle(col)} style={{ padding: "11px 14px", background: "#070E1E", color: "#7A8FA8", fontSize: 11, fontWeight: 600, textAlign: "left", letterSpacing: 0.8, cursor: "pointer", userSelect: "none", textTransform: "uppercase", borderBottom: "1px solid #1A3050", whiteSpace: "nowrap" }}>
      {children}{sortBy === col ? (sortDir === 1 ? " ↑" : " ↓") : ""}
    </th>
  );

  return (
    <div>
      <PageHeader title="All Properties" subtitle={`${rows.length} of ${Object.keys(data.properties).length} records`} icon={List} />

      <div style={{ marginBottom: 16 }}>
        <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="Filter by ID, owner, location, PAN, district..."
          style={{ padding: "10px 16px", border: "1px solid #1A3050", borderRadius: 8, fontSize: 14, width: 380, outline: "none", fontFamily: "inherit", background: "#0A1020", color: "#E2EAF4" }}
          onFocus={e => e.target.style.borderColor = "#2A4F8F"}
          onBlur={e => e.target.style.borderColor = "#1A3050"}
        />
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        {rows.length === 0 ? (
          <div style={{ textAlign: "center", padding: 48, color: "#2A4060" }}>No properties found.</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <TH col="id">ID</TH>
                  <TH col="owner">Owner</TH>
                  <TH col="area">Area m²</TH>
                  <TH col="location">Location</TH>
                  <TH col="district">District</TH>
                  <TH col="registeredAt">Registered</TH>
                  <th style={{ padding: "11px 14px", background: "#070E1E", color: "#7A8FA8", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8, borderBottom: "1px solid #1A3050" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p, i) => (
                  <tr key={p.id} style={{ background: i % 2 ? "#0A1020" : "#0D1527" }}>
                    <td style={{ padding: "11px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 600, color: "#C9A84C" }}>{p.id}</td>
                    <td style={{ padding: "11px 14px", fontSize: 13.5, color: "#E2EAF4" }}>{p.owner}</td>
                    <td style={{ padding: "11px 14px", fontSize: 13.5, fontWeight: 600, color: "#7A8FA8" }}>{p.area.toLocaleString()}</td>
                    <td style={{ padding: "11px 14px", fontSize: 13, color: "#7A8FA8" }}>{p.location}</td>
                    <td style={{ padding: "11px 14px", fontSize: 13, color: "#4A6080" }}>{p.district || "—"}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: "#4A6080", whiteSpace: "nowrap" }}>{fmtDateShort(p.registeredAt)}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => openEdit(p)} style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#60A5FA", padding: "5px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit" }}>
                          <Pencil size={11} /> Edit
                        </button>
                        <button onClick={() => setDeleteTarget(p)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#F87171", padding: "5px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit" }}>
                          <Trash2 size={11} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Edit Modal */}
      {editTarget && (
        <Modal title={`Edit · ${editTarget.id}`} onClose={() => setEditTarget(null)} onConfirm={confirmEdit} confirmText="Save Changes">
          <Input label="Owner Name" value={editForm.owner} onChange={e => setEditForm(f => ({ ...f, owner: e.target.value }))} />
          <Input label="Area (m²)" type="number" value={editForm.area} onChange={e => setEditForm(f => ({ ...f, area: e.target.value }))} />
          <Input label="Location" value={editForm.location} onChange={e => setEditForm(f => ({ ...f, location: e.target.value }))} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Input label="District" value={editForm.district} onChange={e => setEditForm(f => ({ ...f, district: e.target.value }))} />
            <Input label="State"    value={editForm.state}    onChange={e => setEditForm(f => ({ ...f, state: e.target.value }))} />
          </div>
          <div style={{ fontSize: 12, color: "#4A6080", background: "#0A1020", padding: "10px 12px", borderRadius: 6 }}>
            ℹ The integrity hash will be recomputed automatically after saving.
          </div>
        </Modal>
      )}

      {/* Delete Modal */}
      {deleteTarget && (
        <Modal title="Delete Property" onClose={() => setDeleteTarget(null)} onConfirm={confirmDelete} confirmText="Delete Permanently" confirmVariant="danger">
          <p style={{ color: "#A8B8CC", fontSize: 14, lineHeight: 1.6 }}>
            Are you sure you want to delete <strong style={{ color: "#C9A84C", fontFamily: "monospace" }}>{deleteTarget.id}</strong> owned by <strong style={{ color: "#E2EAF4" }}>{deleteTarget.owner}</strong>?
          </p>
          <p style={{ color: "#F87171", fontSize: 13, marginTop: 12 }}>⚠ This action is permanent and cannot be undone.</p>
        </Modal>
      )}
    </div>
  );
}