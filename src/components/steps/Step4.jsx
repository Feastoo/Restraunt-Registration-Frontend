import { TextInput, Card } from "../ui/index.jsx";

export function Step4({ form, upd, onSubmit, loading, error }) {
  const canSubmit = form.acceptTerms && form.acceptCommission && form.signature?.trim();

  return (
    <div>
      <h2 style={{ fontSize: "26px", fontWeight: "800", marginBottom: "24px", color: "#1a1a1a" }}>
        Partner contract
      </h2>

      {/* Commission */}
      <Card title="Commission structure" subtitle="Review your commission plan before signing">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
          {[
            { label: "Month 1", value: "0% Commission", hi: true, note: "Free trial — no charges" },
            { label: "Month 2 onwards", value: "Platform rate", hi: false, note: "As per city tier" },
          ].map((item, i) => (
            <div key={i} style={{ padding: "20px", borderRadius: "12px", border: `2px solid ${item.hi ? "#e23744" : "#e0e0e0"}`, background: item.hi ? "#fff8f8" : "#fafafa", textAlign: "center" }}>
              <p style={{ fontSize: "11px", color: "#999", marginBottom: "6px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>{item.label}</p>
              <p style={{ fontSize: "22px", fontWeight: "800", color: item.hi ? "#e23744" : "#333", marginBottom: "4px" }}>{item.value}</p>
              <p style={{ fontSize: "12px", color: "#aaa" }}>{item.note}</p>
            </div>
          ))}
        </div>
        <div style={{ background: "#f0f8ff", border: "1px solid #c0d8f8", borderRadius: "8px", padding: "12px 16px" }}>
          <p style={{ color: "#1a4a8a", fontSize: "13px" }}>💡 Weekly settlements directly to your registered bank account every Monday</p>
        </div>
      </Card>

      {/* Terms */}
      <Card title="Terms and conditions" subtitle="Please read and accept the partner agreement">
        <div style={{ border: "1.5px solid #dde3f0", borderRadius: "12px", padding: "20px", height: "200px", overflowY: "auto", background: "#fafafa", marginBottom: "20px", fontSize: "13px", lineHeight: 1.8, color: "#555" }}>
          <p><strong>1. Partnership Agreement</strong><br />By registering as a restaurant partner on Feastoo, you agree to list your restaurant's menu, pricing, and operational hours accurately on the platform.</p><br />
          <p><strong>2. Commission & Payments</strong><br />Feastoo charges a platform commission on each order. New partners receive 0% commission for the first calendar month. Weekly payouts will be processed every Monday for the previous week's orders.</p><br />
          <p><strong>3. Food Safety & Quality</strong><br />Partners must maintain valid FSSAI registration throughout the partnership. All food prepared must comply with FSSAI guidelines and local health regulations.</p><br />
          <p><strong>4. Data & Privacy</strong><br />Your business data will be used to improve platform experience. Customer data remains protected under Feastoo's Privacy Policy.</p><br />
          <p><strong>5. Termination</strong><br />Either party may terminate this agreement with 30 days written notice. Feastoo reserves the right to suspend accounts violating platform policies.</p>
        </div>

        <label style={{ display: "flex", alignItems: "flex-start", gap: "12px", cursor: "pointer", marginBottom: "14px" }}>
          <input type="checkbox" checked={!!form.acceptTerms} onChange={(e) => upd("acceptTerms", e.target.checked)}
            style={{ accentColor: "#e23744", width: "18px", height: "18px", marginTop: "2px", flexShrink: 0 }} />
          <span style={{ fontSize: "14px", color: "#333", lineHeight: 1.5 }}>
            I have read and agree to the <a href="#" style={{ color: "#e23744", fontWeight: "600" }}>Terms & Conditions</a> and <a href="#" style={{ color: "#e23744", fontWeight: "600" }}>Privacy Policy</a> of Feastoo
          </span>
        </label>

        <label style={{ display: "flex", alignItems: "flex-start", gap: "12px", cursor: "pointer" }}>
          <input type="checkbox" checked={!!form.acceptCommission} onChange={(e) => upd("acceptCommission", e.target.checked)}
            style={{ accentColor: "#e23744", width: "18px", height: "18px", marginTop: "2px", flexShrink: 0 }} />
          <span style={{ fontSize: "14px", color: "#333", lineHeight: 1.5 }}>
            I agree to the commission structure and payout terms outlined above
          </span>
        </label>
      </Card>

      {/* Signature */}
      <Card title="Digital signature" subtitle="Type your full name to sign and complete registration">
        <div style={{ border: "2px dashed #dde3f0", borderRadius: "12px", padding: "32px", textAlign: "center", marginBottom: "16px", background: "#fafafa" }}>
          <div style={{ fontSize: "40px", marginBottom: "8px" }}>✍️</div>
          <p style={{ color: "#555", fontWeight: "600", marginBottom: "4px" }}>Type your full name as digital signature</p>
          <p style={{ color: "#aaa", fontSize: "12px", marginBottom: "16px" }}>By typing your name you confirm this is your legal digital signature</p>
          <TextInput
            placeholder="Full name as signature"
            value={form.signature || ""}
            onChange={(v) => upd("signature", v)}
            style={{ maxWidth: "320px", margin: "0 auto", textAlign: "center", fontStyle: "italic", display: "block" }}
          />
        </div>

        {error && (
          <div style={{ background: "#fff0f0", border: "1px solid #ffc0c0", borderRadius: "8px", padding: "12px 16px", marginBottom: "16px", color: "#c02020", fontSize: "13px" }}>
            ⚠️ {error}
          </div>
        )}

        <button
          onClick={onSubmit}
          disabled={loading || !canSubmit}
          style={{
            width: "100%", padding: "16px",
            background: (!canSubmit || loading) ? "#ddd" : "#e23744",
            color: (!canSubmit || loading) ? "#999" : "#fff",
            border: "none", borderRadius: "12px", fontSize: "16px",
            fontWeight: "700", cursor: (!canSubmit || loading) ? "not-allowed" : "pointer",
            transition: "all 0.2s",
            boxShadow: canSubmit && !loading ? "0 4px 20px rgba(226,55,68,0.35)" : "none",
          }}
        >
          {loading ? "Submitting registration..." : "Submit & Complete Registration 🎉"}
        </button>

        {!canSubmit && (
          <p style={{ textAlign: "center", color: "#aaa", fontSize: "12px", marginTop: "10px" }}>
            Accept both checkboxes and add your signature to proceed
          </p>
        )}
      </Card>
    </div>
  );
}
