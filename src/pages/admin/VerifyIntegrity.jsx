import { useState } from "react";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Badge from "../../components/ui/Badge";
import PageHeader from "../../components/layout/PageHeader";
import { Shield, CheckCircle, XCircle, Hash } from "lucide-react";

export default function VerifyIntegrity() {
  const { data, verifyIntegrity } = useData();
  const [propId, setPropId]       = useState("");
  const [result, setResult]       = useState(null);
  const [batch, setBatch]         = useState(null);

  const verify = () => {
    if (!propId.trim()) return;
    setResult({ id: propId.trim(), ...verifyIntegrity(propId.trim()) });
    setBatch(null);
  };

  const verifyAll = () => {
    const results = Object.keys(data.properties).map(id => ({ id, ...verifyIntegrity(id) }));
    setBatch(results); setResult(null);
  };

  return (
    <div>
      <PageHeader title="Verify Integrity" subtitle="Recompute FNV-1a 64-bit hashes to detect unauthorized tampering." icon={Shield} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>Single Record</h3>
          <Input label="Property ID" value={propId} onChange={e => { setPropId(e.target.value); setResult(null); }} placeholder="e.g. DT-AB12345" />
          <Button onClick={verify} disabled={!propId.trim()}>Verify Hash</Button>

          {result && (
            <div style={{ marginTop: 16, padding: 16, background: result.ok ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)", border: `1px solid ${result.ok ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`, borderRadius: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                {result.ok ? <CheckCircle size={18} color="#34D399" /> : <XCircle size={18} color="#F87171" />}
                <span style={{ fontWeight: 700, fontSize: 14, color: result.ok ? "#34D399" : "#F87171" }}>
                  {result.ok ? "Integrity Verified ✓" : "TAMPER DETECTED ✗"}
                </span>
              </div>
              {result.msg ? <p style={{ color: "#F87171", fontSize: 13 }}>{result.msg}</p> : (
                <div style={{ fontSize: 12 }}>
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ color: "#2A4060", fontSize: 10.5, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Stored Hash</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", wordBreak: "break-all", color: "#7A8FA8", fontSize: 11.5 }}>{result.stored}</div>
                  </div>
                  <div>
                    <div style={{ color: "#2A4060", fontSize: 10.5, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Computed Hash</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", wordBreak: "break-all", color: result.ok ? "#34D399" : "#F87171", fontSize: 11.5 }}>{result.computed}</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#E2EAF4" }}>Batch Verification</h3>
          <p style={{ fontSize: 13.5, color: "#4A6080", marginBottom: 16 }}>Check all {Object.keys(data.properties).length} properties at once.</p>
          <Button onClick={verifyAll} disabled={Object.keys(data.properties).length === 0}>Verify All</Button>

          {batch && (
            <div style={{ marginTop: 16 }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                <Badge text={`${batch.filter(r => r.ok).length} Passed`} color="green" />
                <Badge text={`${batch.filter(r => !r.ok).length} Failed`} color={batch.some(r => !r.ok) ? "red" : "green"} />
              </div>
              <div style={{ maxHeight: 220, overflowY: "auto" }}>
                {batch.map(r => (
                  <div key={r.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "1px solid #0F1A30", fontSize: 13 }}>
                    {r.ok ? <CheckCircle size={13} color="#34D399" /> : <XCircle size={13} color="#F87171" />}
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, color: "#C9A84C", fontSize: 12.5 }}>{r.id}</span>
                    <span style={{ color: r.ok ? "#34D399" : "#F87171", fontSize: 12, fontWeight: 600 }}>{r.ok ? "OK" : "TAMPERED"}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      <Card style={{ background: "linear-gradient(135deg, #070E1E, #0D1E40)", border: "1px solid #1E3A6E" }}>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <Hash size={32} color="#C9A84C" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 700, color: "#E2EAF4", marginBottom: 6 }}>FNV-1a 64-bit Algorithm</div>
            <div style={{ fontSize: 13, color: "#4A6080", lineHeight: 1.7 }}>
              Hash computed over immutable fields:{" "}
              <code style={{ fontFamily: "'JetBrains Mono', monospace", background: "rgba(201,168,76,0.1)", padding: "2px 8px", borderRadius: 4, color: "#C9A84C" }}>
                id | owner | area | location
              </code>
              . Any unauthorized modification produces a completely different hash, immediately flagging tampering.
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}