import { useState } from "react";
import { TextInput, Card, DocUploadRow } from "../ui/index.jsx";

export function Step3({ form, upd, nextStep }) {
  const [fssaiDocName,   setFssaiDocName]   = useState(null);
  const [panDocName,     setPanDocName]     = useState(null);
  const [gstDocName,     setGstDocName]     = useState(null);
  const [bankDocName,    setBankDocName]    = useState(null);

  const inp = {
    width: "100%", padding: "12px 16px", border: "1.5px solid #dde3f0",
    borderRadius: "10px", fontSize: "14px", outline: "none", boxSizing: "border-box",
    background: "#fff", color: "#1a1a1a", fontFamily: "inherit",
  };

  const handleDoc = (e, field, setName) => {
    const file = e.target.files[0];
    if (!file) return;
    upd(field, file);
    setName(file.name);
  };

  const handleNext = () => {
    if (!form.fssai)       { alert("FSSAI License Number is required"); return; }
    if (!form.panCard)     { alert("PAN Card Number is required"); return; }
    if (!form.accountName) { alert("Account Holder Name is required"); return; }
    if (!form.bankAccount) { alert("Bank Account Number is required"); return; }
    if (!form.ifsc)        { alert("IFSC Code is required"); return; }
    nextStep();
  };

  return (
    <div>
      <h2 style={{ fontSize: "26px", fontWeight: "800", marginBottom: "24px", color: "#1a1a1a" }}>
        Restaurant documents
      </h2>

      {/* ── FSSAI ── */}
      <Card title="FSSAI license *" subtitle="Food Safety and Standards Authority of India registration">
        <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
          <TextInput placeholder="FSSAI license number *" value={form.fssai || ""} onChange={(v) => upd("fssai", v)} style={{ flex: 1 }} />
          <div style={{ flex: 1 }}>
            <label style={{ display: "block", fontSize: "13px", color: "#555", marginBottom: "6px", fontWeight: "500" }}>Expiry date</label>
            <input type="date" value={form.fssaiExpiry || ""} onChange={(e) => upd("fssaiExpiry", e.target.value)} style={inp} />
          </div>
        </div>
        <DocUploadRow
          label="Upload FSSAI license document"
          hint="JPG, PNG or PDF · max 5MB"
          uploaded={fssaiDocName}
          onUpload={(e) => handleDoc(e, "fssaiDoc", setFssaiDocName)}
          accept="image/*,.pdf"
        />
        <div style={{ background: "#fff8f0", border: "1px solid #ffe0b0", borderRadius: "8px", padding: "10px 14px" }}>
          <span style={{ color: "#c06010", fontSize: "13px" }}>
            Don't have a FSSAI license?{" "}
            <a href="https://foscos.fssai.gov.in/" target="_blank" rel="noreferrer" style={{ color: "#e23744", fontWeight: "600" }}>Apply here →</a>
          </span>
        </div>
      </Card>

      {/* ── PAN ── */}
      <Card title="PAN card details *" subtitle="Restaurant or owner PAN card">
        <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
          <TextInput placeholder="PAN card number *" value={form.panCard || ""} onChange={(v) => upd("panCard", v.toUpperCase())} style={{ flex: 1 }} />
          <TextInput placeholder="Name as on PAN *" value={form.panName || ""} onChange={(v) => upd("panName", v)} style={{ flex: 1 }} />
        </div>
        <DocUploadRow
          label="Upload PAN card"
          hint="JPG, PNG or PDF · max 5MB"
          uploaded={panDocName}
          onUpload={(e) => handleDoc(e, "panDoc", setPanDocName)}
          accept="image/*,.pdf"
        />
      </Card>

      {/* ── GST ── */}
      <Card title="GST details" subtitle="GST registration (if applicable)">
        <div style={{ marginBottom: "16px" }}>
          <TextInput placeholder="GST number (optional)" value={form.gst || ""} onChange={(v) => upd("gst", v.toUpperCase())} />
        </div>
        <DocUploadRow
          label="Upload GST certificate"
          hint="JPG, PNG or PDF · max 5MB (optional)"
          uploaded={gstDocName}
          onUpload={(e) => handleDoc(e, "gstDoc", setGstDocName)}
          accept="image/*,.pdf"
        />
      </Card>

      {/* ── Bank ── */}
      <Card title="Bank account details *" subtitle="For payout settlements — weekly payments to your account">
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <TextInput placeholder="Account holder name *" value={form.accountName || ""} onChange={(v) => upd("accountName", v)} />
          <div style={{ display: "flex", gap: "16px" }}>
            <TextInput placeholder="Bank account number *" value={form.bankAccount || ""} onChange={(v) => upd("bankAccount", v)} style={{ flex: 1 }} />
            <TextInput placeholder="IFSC code *" value={form.ifsc || ""} onChange={(v) => upd("ifsc", v.toUpperCase())} style={{ flex: 1 }} />
          </div>
          <div style={{ display: "flex", gap: "16px" }}>
            <TextInput placeholder="Bank name" value={form.bankName || ""} onChange={(v) => upd("bankName", v)} style={{ flex: 1 }} />
            <TextInput placeholder="Branch name" value={form.branchName || ""} onChange={(v) => upd("branchName", v)} style={{ flex: 1 }} />
          </div>
        </div>
        <div style={{ marginTop: "16px" }}>
          <DocUploadRow
            label="Upload cancelled cheque / passbook"
            hint="For bank account verification"
            uploaded={bankDocName}
            onUpload={(e) => handleDoc(e, "bankDoc", setBankDocName)}
            accept="image/*,.pdf"
          />
        </div>
        <div style={{ background: "#f0f8f0", border: "1px solid #c0e0c0", borderRadius: "8px", padding: "10px 14px" }}>
          <span style={{ color: "#2a6a2a", fontSize: "13px" }}>🔒 Your bank details are encrypted and stored securely.</span>
        </div>
      </Card>

      <div style={{ marginTop: "30px", display: "flex", justifyContent: "flex-end" }}>
        <button
          onClick={handleNext}
          style={{ background: "#e23744", color: "#fff", border: "none", padding: "14px 30px", borderRadius: "12px", fontWeight: "700", fontSize: "15px", cursor: "pointer", boxShadow: "0 4px 16px rgba(226,55,68,0.3)" }}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
