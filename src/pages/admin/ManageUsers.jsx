import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import PageHeader from "../../components/layout/PageHeader";
import { Users, Trash2, Eye, EyeOff } from "lucide-react";
import { fmtDateShort } from "../../utils/helpers";

export default function ManageUsers() {
  const { users, deleteUser, user: currentUser } = useAuth();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showPass, setShowPass]         = useState({});

  const clients = users.filter(u => u.role === "client");
  const admins  = users.filter(u => u.role === "admin");

  const togglePass = (id) => setShowPass(p => ({ ...p, [id]: !p[id] }));

  return (
    <div>
      <PageHeader title="Manage Users" subtitle={`${clients.length} client accounts · ${admins.length} admin`} icon={Users} />

      {/* Admins */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#2A4060", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>Admin Accounts</div>
        {admins.map(u => (
          <Card key={u.id} style={{ marginBottom: 10, padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 14, fontWeight: 700, color: "#C9A84C" }}>
                {u.name[0]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#E2EAF4" }}>{u.name}</div>
                <div style={{ fontSize: 12, color: "#4A6080", fontFamily: "'JetBrains Mono', monospace" }}>{u.username}</div>
              </div>
              <Badge text="ADMIN" color="gold" />
            </div>
          </Card>
        ))}
      </div>

      {/* Clients */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#2A4060", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>
          Client Accounts ({clients.length})
        </div>
        {clients.length === 0 ? (
          <Card>
            <div style={{ textAlign: "center", padding: "32px 0", color: "#2A4060", fontSize: 13.5 }}>
              No client accounts yet. They are created automatically when registering a property.
            </div>
          </Card>
        ) : clients.map(u => (
          <Card key={u.id} style={{ marginBottom: 10, padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.3)", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 14, fontWeight: 700, color: "#60A5FA" }}>
                {u.name[0]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#E2EAF4" }}>{u.name}</div>
                <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
                  <span style={{ fontSize: 12, color: "#4A6080", fontFamily: "'JetBrains Mono', monospace" }}>@{u.username}</span>
                  {u.pan && <span style={{ fontSize: 12, color: "#4A6080", fontFamily: "'JetBrains Mono', monospace" }}>PAN: {u.pan}</span>}
                  <span style={{ fontSize: 12, color: "#2A4060" }}>Created: {fmtDateShort(u.createdAt)}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#0A1020", border: "1px solid #1A3050", borderRadius: 6, padding: "5px 10px" }}>
                  <span style={{ fontSize: 12, color: "#4A6080", fontFamily: "'JetBrains Mono', monospace" }}>
                    {showPass[u.id] ? u.password : "••••••••"}
                  </span>
                  <button onClick={() => togglePass(u.id)} style={{ background: "none", border: "none", color: "#4A6080", cursor: "pointer", padding: 0, display: "flex" }}>
                    {showPass[u.id] ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                </div>
                <Badge text="CLIENT" color="blue" />
                <button onClick={() => setDeleteTarget(u)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#F87171", padding: "6px 10px", borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit", fontSize: 12 }}>
                  <Trash2 size={11} /> Remove
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {deleteTarget && (
        <Modal title="Remove User" onClose={() => setDeleteTarget(null)} onConfirm={() => { deleteUser(deleteTarget.id); setDeleteTarget(null); }} confirmText="Remove Account" confirmVariant="danger">
          <p style={{ color: "#A8B8CC", fontSize: 14, lineHeight: 1.6 }}>
            Remove account for <strong style={{ color: "#E2EAF4" }}>{deleteTarget.name}</strong> (@{deleteTarget.username})?
          </p>
          <p style={{ color: "#F87171", fontSize: 13, marginTop: 10 }}>⚠ They will no longer be able to log in. Their property records are not affected.</p>
        </Modal>
      )}
    </div>
  );
}