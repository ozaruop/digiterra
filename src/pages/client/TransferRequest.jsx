import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Badge from "../../components/ui/Badge";
import PageHeader from "../../components/layout/PageHeader";
import { ArrowLeftRight } from "lucide-react";
import { fmtDate } from "../../utils/helpers";

export default function TransferRequest() {
  const { user } = useAuth();
  const { data, createTransferRequest } = useData();

  const myProps = Object.values(data.properties).filter(
    p => p.pan === user?.pan || p.owner.toLowerCase() === user?.name.toLowerCase()
  );

  const myRequests = data.transferRequests.filter(r => r.requestedBy === user?.id);

  const [form, setForm] = useState({ propertyId: "", newOwnerName: "", newOwnerPan: "", note: "" });
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState("");
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handle = () => {
    setError(""); setSuccess("");
    if (!form.propertyId)      { setError("Please select a property."); return; }
    if (!form.newOwnerName.trim()) { setError("New owner name is required."); return; }

    const alreadyPending = data.transferRequests.find(
      r => r.propertyId === form.propertyId && r.status === "pending"
    );
    if (alreadyPending) { setError("A pending request already exists for this property."); return; }

    createTransferRequest(form.propertyId, user.id, form.newOwnerName, form.newOwnerPan, form.note);
    setSuccess("Transfer request submitted! Admin will review it shortly.");
    setForm({ propertyId: "", newOwnerName: "", newOwnerPan: "", note: "" });
  };

  const statusColors = { pending: "orange", approved: "green", rejected: "red" };

  return (
    <div>
      <PageHeader title="Request Transfer" subtitle="Submit an ownership transfer request for admin approval." icon={ArrowLeftRight} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Form */}
        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>New Transfer Request</h3>

          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#7A8FA8", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>
              Select Property *
            </label>
            <select value={form.propertyId} onChange={e => set("propertyId", e.target.value)}
              style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #1A3050", borderRadius: 6, fontSize: 14, background: "#0A1020", color: form.propertyId ? "#E2EAF4" : "#4A6080", fontFamily: "inherit", outline: "none" }}>
              <option value="">— Select a property —</option>
              {myProps.map(p => (
                <option key={p.id} value={p.id}>{p.id} · {p.location}</option>
              ))}
            </select>
          </div>

          <Input label="New Owner Name *"  value={form.newOwnerName} onChange={e => set("newOwnerName", e.target.value)} placeholder="Full legal name of new owner" />
          <Input label="New Owner PAN"     value={form.newOwnerPan}  onChange={e => set("newOwnerPan", e.target.value)}  placeholder="e.g. ABCDE1234F" />
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#7A8FA8", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>Note (optional)</label>
            <textarea value={form.note} onChange={e => set("note", e.target.value)} placeholder="Add any additional details..."
              rows={3} style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #1A3050", borderRadius: 6, fontSize: 14, background: "#0A1020", color: "#E2EAF4", fontFamily: "inherit", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
          </div>

          {error   && <div style={{ background: "rgba(239,68,68,0.1)",   border: "1px solid rgba(239,68,68,0.3)",   color: "#F87171", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 16 }}>✗ {error}</div>}
          {success && <div style={{ background: "rgba(16,185,129,0.1)",  border: "1px solid rgba(16,185,129,0.3)",  color: "#34D399", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 16 }}>✓ {success}</div>}

          <Button onClick={handle} disabled={myProps.length === 0}>Submit Request</Button>

          {myProps.length === 0 && (
            <div style={{ fontSize: 12.5, color: "#4A6080", marginTop: 12 }}>You have no properties eligible for transfer.</div>
          )}
        </Card>

        {/* My requests */}
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>My Requests</h3>
          {myRequests.length === 0 ? (
            <div style={{ textAlign: "center", padding: "32px 0", color: "#2A4060", fontSize: 13 }}>No requests submitted yet.</div>
          ) : myRequests.map(r => (
            <div key={r.id} style={{ padding: "12px 0", borderBottom: "1px solid #0F1A30" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#C9A84C" }}>{r.propertyId}</span>
                <Badge text={r.status.toUpperCase()} color={statusColors[r.status]} />
              </div>
              <div style={{ fontSize: 13, color: "#A8B8CC" }}>{r.currentOwner} → {r.newOwnerName}</div>
              <div style={{ fontSize: 11.5, color: "#2A4060", marginTop: 4 }}>{fmtDate(r.requestedAt)}</div>
              {r.resolveNote && <div style={{ fontSize: 12, color: "#4A6080", marginTop: 4, fontStyle: "italic" }}>"{r.resolveNote}"</div>}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}