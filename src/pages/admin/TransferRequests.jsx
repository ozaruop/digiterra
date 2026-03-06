import { useState } from "react";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import PageHeader from "../../components/layout/PageHeader";
import { ArrowLeftRight, CheckCircle, XCircle } from "lucide-react";
import { fmtDate } from "../../utils/helpers";

export default function TransferRequests() {
  const { data, resolveTransferRequest } = useData();
  const [selected, setSelected] = useState(null);
  const [action, setAction]     = useState(null);
  const [note, setNote]         = useState("");
  const [filter, setFilter]     = useState("pending");

  const requests = data.transferRequests.filter(r => filter === "all" || r.status === filter);

  const openModal = (req, act) => { setSelected(req); setAction(act); setNote(""); };

  const confirm = () => {
    resolveTransferRequest(selected.id, action === "approve", note);
    setSelected(null); setAction(null);
  };

  const statusColor = { pending: "orange", approved: "green", rejected: "red" };

  return (
    <div>
      <PageHeader title="Transfer Requests" subtitle="Review and resolve ownership transfer requests from clients." icon={ArrowLeftRight} />

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {[["pending","Pending"], ["approved","Approved"], ["rejected","Rejected"], ["all","All"]].map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} style={{
            padding: "7px 16px", borderRadius: 20,
            border: `1px solid ${filter === k ? "#C9A84C" : "#1A3050"}`,
            background: filter === k ? "rgba(201,168,76,0.1)" : "transparent",
            color: filter === k ? "#C9A84C" : "#4A6080",
            fontSize: 12.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
          }}>
            {l} {k === "pending" && data.transferRequests.filter(r => r.status === "pending").length > 0 &&
              <span style={{ background: "#C9A84C", color: "#060C1A", borderRadius: 10, fontSize: 10, fontWeight: 700, padding: "1px 5px", marginLeft: 4 }}>
                {data.transferRequests.filter(r => r.status === "pending").length}
              </span>
            }
          </button>
        ))}
      </div>

      {requests.length === 0 ? (
        <Card>
          <div style={{ textAlign: "center", padding: "48px 0", color: "#2A4060" }}>
            <ArrowLeftRight size={36} style={{ opacity: 0.2, marginBottom: 12 }} />
            <div style={{ fontSize: 15, color: "#4A6080" }}>No {filter === "all" ? "" : filter} requests</div>
          </div>
        </Card>
      ) : requests.map(req => (
        <Card key={req.id} style={{ marginBottom: 12, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#4A6080" }}>{req.id}</span>
                <Badge text={req.status.toUpperCase()} color={statusColor[req.status]} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, fontSize: 13 }}>
                <div>
                  <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>Property</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", color: "#C9A84C", fontWeight: 600 }}>{req.propertyId}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>Current Owner</div>
                  <div style={{ color: "#E2EAF4" }}>{req.currentOwner}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>Requested Transfer To</div>
                  <div style={{ color: "#E2EAF4" }}>{req.newOwnerName}</div>
                </div>
                {req.newOwnerPan && (
                  <div>
                    <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>New PAN</div>
                    <div style={{ fontFamily: "monospace", color: "#7A8FA8" }}>{req.newOwnerPan}</div>
                  </div>
                )}
                {req.note && (
                  <div style={{ gridColumn: "1 / -1" }}>
                    <div style={{ fontSize: 10.5, color: "#2A4060", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 }}>Client Note</div>
                    <div style={{ color: "#7A8FA8", fontStyle: "italic" }}>{req.note}</div>
                  </div>
                )}
              </div>
              <div style={{ fontSize: 11.5, color: "#2A4060", marginTop: 12 }}>Requested: {fmtDate(req.requestedAt)}</div>
              {req.resolvedAt && <div style={{ fontSize: 11.5, color: "#2A4060" }}>Resolved: {fmtDate(req.resolvedAt)} {req.resolveNote && `· "${req.resolveNote}"`}</div>}
            </div>
            {req.status === "pending" && (
              <div style={{ display: "flex", gap: 8, marginLeft: 20, flexShrink: 0 }}>
                <button onClick={() => openModal(req, "approve")} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "#34D399", padding: "8px 14px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, fontSize: 13 }}>
                  <CheckCircle size={14} /> Approve
                </button>
                <button onClick={() => openModal(req, "reject")} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#F87171", padding: "8px 14px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, fontSize: 13 }}>
                  <XCircle size={14} /> Reject
                </button>
              </div>
            )}
          </div>
        </Card>
      ))}

      {selected && (
        <Modal
          title={action === "approve" ? "Approve Transfer" : "Reject Transfer"}
          onClose={() => setSelected(null)}
          onConfirm={confirm}
          confirmText={action === "approve" ? "Approve & Transfer" : "Reject Request"}
          confirmVariant={action === "approve" ? "success" : "danger"}
        >
          <p style={{ color: "#A8B8CC", fontSize: 14, marginBottom: 16, lineHeight: 1.6 }}>
            {action === "approve"
              ? <>Transfer <strong style={{ color: "#C9A84C", fontFamily: "monospace" }}>{selected.propertyId}</strong> from <strong style={{ color: "#E2EAF4" }}>{selected.currentOwner}</strong> to <strong style={{ color: "#34D399" }}>{selected.newOwnerName}</strong>?</>
              : <>Reject transfer request for <strong style={{ color: "#C9A84C", fontFamily: "monospace" }}>{selected.propertyId}</strong>?</>
            }
          </p>
          <div style={{ marginBottom: 0 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#7A8FA8", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>Note (optional)</label>
            <input value={note} onChange={e => setNote(e.target.value)} placeholder="Add a note..."
              style={{ width: "100%", padding: "10px 14px", border: "1px solid #1A3050", borderRadius: 6, background: "#0A1020", color: "#E2EAF4", fontFamily: "inherit", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>
        </Modal>
      )}
    </div>
  );
}