import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PageHeader from "../../components/layout/PageHeader";
import { Plus, User, Key } from "lucide-react";
import { genUserId, genUsername, genPassword } from "../../utils/helpers";

export default function AddProperty() {
  const { addProperty } = useData();
  const { addUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ id: "", owner: "", pan: "", area: "", location: "", district: "", state: "" });
  const [createLogin, setCreateLogin] = useState(true);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handle = () => {
    setError("");
    if (!form.owner.trim())    { setError("Owner name is required."); return; }
    if (!form.area)            { setError("Area is required."); return; }
    if (isNaN(Number(form.area)) || Number(form.area) <= 0) { setError("Area must be a positive number."); return; }
    if (!form.location.trim()) { setError("Location is required."); return; }

    const prop = addProperty(form);
    let credentials = null;

    if (createLogin && form.pan.trim()) {
    const panLower = form.pan.trim().toLowerCase();
    const first    = form.owner.trim().split(" ")[0].toLowerCase().replace(/[^a-z]/g, "");
    const username = `${first}${panLower.slice(-4)}`;
    const password = panLower;
   addUser({
        id: genUserId(),
        username, password,
        role: "client",
        name: form.owner.trim(),
        pan: form.pan.trim().toUpperCase(),
        createdAt: new Date().toISOString(),
        createdBy: "admin",
      });
      credentials = { username, password };
    }

    setCreated({ prop, credentials });
    setForm({ id: "", owner: "", pan: "", area: "", location: "", district: "", state: "" });
  };

  if (created) return (
    <div style={{ maxWidth: 560 }}>
      <PageHeader title="Property Registered" icon={Plus} />
      <Card>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#34D399", marginBottom: 4 }}>Successfully Registered</div>
          <div style={{ fontSize: 13.5, color: "#4A6080" }}>Property <span style={{ fontFamily: "monospace", color: "#C9A84C" }}>{created.prop.id}</span> has been added to the registry.</div>
        </div>

        {created.credentials && (
          <div style={{ background: "#0A1020", border: "1px solid #1E3A6E", borderRadius: 8, padding: 16, marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#C9A84C", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 12 }}>
              Client Login Created
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "#4A6080", marginBottom: 4 }}>USERNAME</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: "#E2EAF4", background: "#060C1A", padding: "8px 12px", borderRadius: 6 }}>{created.credentials.username}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "#4A6080", marginBottom: 4 }}>PASSWORD</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: "#E2EAF4", background: "#060C1A", padding: "8px 12px", borderRadius: 6 }}>{created.credentials.password}</div>
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: "#4A6080", marginTop: 10 }}>⚠ Share these credentials with the property owner securely.</div>
          </div>
        )}

        <div style={{ display: "flex", gap: 10 }}>
          <Button onClick={() => setCreated(null)}>Add Another</Button>
          <Button variant="ghost" onClick={() => navigate("/admin/properties")}>View All Properties</Button>
        </div>
      </Card>
    </div>
  );

  return (
    <div style={{ maxWidth: 620 }}>
      <PageHeader title="Register Property" subtitle="Add a new land record. A client account can be auto-created for the owner." icon={Plus} />
      <Card>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <Input label="Property ID (optional — auto-generated)" value={form.id} onChange={e => set("id", e.target.value)} placeholder="e.g. DT-AB12345" />
          </div>
          <Input label="Owner Name *" value={form.owner} onChange={e => set("owner", e.target.value)} placeholder="Full legal name" />
          <Input label="PAN Number" value={form.pan} onChange={e => set("pan", e.target.value)} placeholder="e.g. ABCDE1234F" />
          <Input label="Area (sq. metres) *" type="number" value={form.area} onChange={e => set("area", e.target.value)} placeholder="e.g. 450" />
          <Input label="Survey / Khasra No. *" value={form.location} onChange={e => set("location", e.target.value)} placeholder="e.g. Khasra 42" />
          <Input label="District" value={form.district} onChange={e => set("district", e.target.value)} placeholder="e.g. Dehradun" />
          <Input label="State" value={form.state} onChange={e => set("state", e.target.value)} placeholder="e.g. Uttarakhand" />
        </div>

        {/* Create login toggle */}
        <div style={{ background: "#0A1020", border: "1px solid #1A3050", borderRadius: 8, padding: 16, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: createLogin ? 10 : 0 }}>
            <div onClick={() => setCreateLogin(v => !v)} style={{
              width: 40, height: 22, borderRadius: 11,
              background: createLogin ? "#1E3A6E" : "#1A3050",
              border: `1px solid ${createLogin ? "#2A4F8F" : "#1A3050"}`,
              cursor: "pointer", position: "relative", transition: "all 0.2s", flexShrink: 0,
            }}>
              <div style={{ position: "absolute", top: 2, left: createLogin ? 20 : 2, width: 16, height: 16, borderRadius: "50%", background: createLogin ? "#C9A84C" : "#4A6080", transition: "left 0.2s" }} />
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "#E2EAF4" }}>Create client login account</div>
              <div style={{ fontSize: 12, color: "#4A6080" }}>Owner can sign in to view their property</div>
            </div>
          </div>
          {createLogin && (
            <div style={{ fontSize: 12.5, color: "#4A6080", paddingLeft: 52 }}>
              Requires PAN number. Username & password will be auto-generated and shown after registration.
            </div>
          )}
        </div>

        {error && (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#F87171", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 16 }}>
            ✗ {error}
          </div>
        )}

        <div style={{ display: "flex", gap: 10 }}>
          <Button onClick={handle}>Register Property</Button>
          <Button variant="ghost" onClick={() => setForm({ id: "", owner: "", pan: "", area: "", location: "", district: "", state: "" })}>Clear</Button>
        </div>
      </Card>
    </div>
  );
}