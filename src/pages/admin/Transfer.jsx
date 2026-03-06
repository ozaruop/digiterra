import { useState } from "react";
import { useData } from "../../context/DataContext";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PageHeader from "../../components/layout/PageHeader";
import { ArrowLeftRight } from "lucide-react";

export default function Transfer() {
  const { data, transferOwnership } = useData();
  const [step, setStep] = useState(1);
  const [propId, setPropId] = useState("");
  const [currentOwner, setCurrentOwner] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [newPan, setNewPan] = useState("");
  const [msg, setMsg] = useState({ text: "", type: "" });

  const found = data.properties[propId.trim()];

  const verify = () => {
    if (!found) { setMsg({ text: "Property ID not found.", type: "error" }); return; }
    if (found.owner.toLowerCase() !== currentOwner.trim().toLowerCase()) {
      setMsg({ text: "Current owner name does not match records.", type: "error" }); return;
    }
    setMsg({ text: "", type: "" });
    setStep(2);
  };

  const doTransfer = () => {
    if (!newOwner.trim()) { setMsg({ text: "New owner name is required.", type: "error" }); return; }
    transferOwnership(propId.trim(), newOwner.trim(), newPan.trim());
    setMsg({ text: `Successfully transferred to ${newOwner}!`, type: "success" });
    setPropId(""); setCurrentOwner(""); setNewOwner(""); setNewPan(""); setStep(1);
  };

  const reset = () => { setStep(1); setMsg({ text: "", type: "" }); setPropId(""); setCurrentOwner(""); };

  return (
    <div style={{ maxWidth: 560 }}>
      <PageHeader title="Transfer Ownership" subtitle="Verify current owner identity before transferring property." icon={ArrowLeftRight} />

      {/* Step indicator */}
      <div style={{ display: "flex", marginBottom: 24 }}>
        {["Verify Identity", "New Owner Details"].map((label, i) => (
          <div key={i} style={{ flex: 1, padding: "10px 16px", background: step >= i + 1 ? "#1B4332" : "#F3F4F6", color: step >= i + 1 ? "#fff" : "#9CA3AF", fontSize: 13, fontWeight: 600, textAlign: "center", borderRight: i === 0 ? "1px solid rgba(255,255,255,0.2)" : "none", borderRadius: i === 0 ? "8px 0 0 8px" : "0 8px 8px 0" }}>
            Step {i + 1}: {label}
          </div>
        ))}
      </div>

      <Card>
        {step === 1 && (
          <>
            <div style={{ padding: "12px 14px", background: "#FFFBEB", border: "1px solid #FCD34D", borderRadius: 6, fontSize: 12.5, color: "#92400E", marginBottom: 20 }}>
              ⚠ Current owner must be verified before transfer.
            </div>
            <Input label="Property ID *" value={propId} onChange={e => { setPropId(e.target.value); setMsg({ text: "", type: "" }); }} placeholder="e.g. DT-AB12345" />
            {found && (
              <div style={{ padding: "10px 14px", background: "#F0FDF4", borderRadius: 6, fontSize: 12.5, color: "#166534", marginBottom: 14 }}>
                ✓ Found — Current owner: <strong>{found.owner}</strong> · {found.location}
              </div>
            )}
            <Input label="Confirm Current Owner Name *" value={currentOwner} onChange={e => setCurrentOwner(e.target.value)} placeholder="Enter current owner's full name" />
            {msg.text && (
              <div style={{ padding: "10px 14px", background: msg.type === "error" ? "#FEE2E2" : "#D1FAE5", color: msg.type === "error" ? "#991B1B" : "#065F46", borderRadius: 6, fontSize: 13, marginBottom: 14 }}>
                {msg.type === "error" ? "✗" : "✓"} {msg.text}
              </div>
            )}
            <Button onClick={verify}>Verify & Continue</Button>
          </>
        )}

        {step === 2 && (
          <>
            <div style={{ padding: "12px 14px", background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 6, fontSize: 12.5, color: "#1E40AF", marginBottom: 20 }}>
              Transferring <strong style={{ fontFamily: "monospace" }}>{propId}</strong> from <strong>{found?.owner}</strong>
            </div>
            <Input label="New Owner Name *" value={newOwner} onChange={e => setNewOwner(e.target.value)} placeholder="Full name of new owner" />
            <Input label="New Owner PAN" value={newPan} onChange={e => setNewPan(e.target.value)} placeholder="e.g. ABCDE1234F" />
            {msg.text && (
              <div style={{ padding: "10px 14px", background: msg.type === "error" ? "#FEE2E2" : "#D1FAE5", color: msg.type === "error" ? "#991B1B" : "#065F46", borderRadius: 6, fontSize: 13, marginBottom: 14 }}>
                {msg.type === "error" ? "✗" : "✓"} {msg.text}
              </div>
            )}
            <div style={{ display: "flex", gap: 10 }}>
              <Button variant="accent" onClick={doTransfer}>Confirm Transfer</Button>
              <Button variant="ghost" onClick={reset}>Back</Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}