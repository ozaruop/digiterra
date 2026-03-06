import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { Shield, Printer, ArrowLeft } from "lucide-react";
import { fmtDate, fmtDateShort } from "../../utils/helpers";
import { computeHash } from "../../utils/fnv1a";

export default function Certificate() {
  const { id }       = useParams();
  const { data }     = useData();
  const { user }     = useAuth();
  const navigate     = useNavigate();
  const prop         = data.properties[id];
  const integrityOk  = prop ? computeHash(prop) === prop.hash : false;

  if (!prop) return (
    <div style={{ padding: 40, color: "#F87171", fontFamily: "'Jost', sans-serif" }}>
      Property not found.
      <button onClick={() => navigate(-1)} style={{ marginLeft: 16, background: "none", border: "none", color: "#C9A84C", cursor: "pointer" }}>← Go back</button>
    </div>
  );

  return (
    <div style={{ fontFamily: "'Jost', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Jost:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        @media print {
          .no-print { display: none !important; }
          body { background: #fff !important; color: #000 !important; }
          .cert { background: #fff !important; color: #000 !important; border: 2px solid #1B4332 !important; box-shadow: none !important; }
        }
      `}</style>

      {/* Controls */}
      <div className="no-print" style={{ background: "#060C1A", padding: "16px 32px", display: "flex", alignItems: "center", gap: 16, borderBottom: "1px solid #1A3050" }}>
        <button onClick={() => navigate(-1)} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "1px solid #1A3050", color: "#4A6080", padding: "7px 14px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", fontSize: 13 }}>
          <ArrowLeft size={13} /> Back
        </button>
        <button onClick={() => window.print()} style={{ display: "flex", alignItems: "center", gap: 6, background: "#1E3A6E", border: "1px solid #2A4F8F", color: "#E2EAF4", padding: "7px 16px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, fontSize: 13 }}>
          <Printer size={13} /> Print / Save PDF
        </button>
        <span style={{ fontSize: 12.5, color: "#4A6080" }}>This is an official DigiTerra property certificate.</span>
      </div>

      {/* Certificate */}
      <div style={{ background: "#F7F4EF", minHeight: "100vh", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 24px" }}>
        <div className="cert" style={{
          background: "#fff", width: "100%", maxWidth: 720,
          border: "2px solid #1B4332", borderRadius: 4,
          boxShadow: "0 8px 40px rgba(0,0,0,0.15)",
          fontFamily: "'Jost', sans-serif", color: "#1a1a1a",
        }}>
          {/* Certificate header */}
          <div style={{ background: "#1B4332", padding: "28px 40px", textAlign: "center" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 8 }}>
              <Shield size={24} color="#D4A017" />
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "rgba(255,255,255,0.7)", letterSpacing: 3, textTransform: "uppercase" }}>
                Government of Uttarakhand
              </span>
              <Shield size={24} color="#D4A017" />
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
              DigiTerra Land Registry
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase" }}>
              Certificate of Land Ownership
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: "36px 40px" }}>
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ fontSize: 13.5, color: "#6B7280", marginBottom: 8 }}>This is to certify that the following land record is registered in the DigiTerra system</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: "#1B4332", background: "#F0FDF4", display: "inline-block", padding: "8px 24px", borderRadius: 6, border: "1px solid #BBF7D0" }}>
                {prop.id}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, border: "1px solid #E5E7EB", borderRadius: 8, overflow: "hidden", marginBottom: 28 }}>
              {[
                ["Owner Name",    prop.owner,    true],
                ["PAN Number",    prop.pan || "—", true],
                ["Area",          `${prop.area.toLocaleString()} sq. metres`, false],
                ["Location",      prop.location, false],
                ["District",      prop.district || "—", false],
                ["State",         prop.state || "—", false],
                ["Registered On", fmtDateShort(prop.registeredAt), false],
                ["Status",        "ACTIVE", false],
              ].map(([label, val, highlight], i) => (
                <div key={label} style={{ padding: "14px 20px", background: i % 4 < 2 ? "#F9FAFB" : "#fff", borderBottom: "1px solid #E5E7EB", borderRight: i % 2 === 0 ? "1px solid #E5E7EB" : "none" }}>
                  <div style={{ fontSize: 10.5, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 15, fontWeight: highlight ? 700 : 500, color: highlight ? "#1B4332" : "#111827" }}>{val}</div>
                </div>
              ))}
            </div>

            {/* Integrity */}
            <div style={{ background: integrityOk ? "#F0FDF4" : "#FEF2F2", border: `1px solid ${integrityOk ? "#BBF7D0" : "#FECACA"}`, borderRadius: 8, padding: "14px 20px", marginBottom: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <Shield size={16} color={integrityOk ? "#16A34A" : "#DC2626"} />
                <span style={{ fontWeight: 700, fontSize: 13.5, color: integrityOk ? "#166534" : "#991B1B" }}>
                  {integrityOk ? "Integrity Verified — Record is authentic" : "Integrity Check Failed"}
                </span>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#6B7280", wordBreak: "break-all" }}>
                FNV-1a Hash: {prop.hash}
              </div>
            </div>

            {/* Footer */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingTop: 20, borderTop: "1px solid #E5E7EB" }}>
              <div style={{ fontSize: 11.5, color: "#9CA3AF" }}>
                <div>Generated: {fmtDate(new Date().toISOString())}</div>
                <div>Issued to: {user?.name}</div>
                <div style={{ marginTop: 4 }}>This document is digitally generated by DigiTerra.</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ width: 120, height: 1, background: "#1B4332", marginBottom: 6 }} />
                <div style={{ fontSize: 11.5, color: "#1B4332", fontWeight: 600 }}>Registry Administrator</div>
                <div style={{ fontSize: 10.5, color: "#9CA3AF" }}>DigiTerra · Uttarakhand</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}