import { useState, useRef } from "react";
import { REG_STEPS } from "../constants/index.jsx";
import { Step1 } from "../components/steps/Step1.jsx";
import { Step2 } from "../components/steps/Step2.jsx";
import { Step3 } from "../components/steps/Step3.jsx";
import { Step4 } from "../components/steps/Step4.jsx";
import { DocsModal } from "../components/modals/DocsModal.jsx";
import { ReferrerModal } from "../components/modals/ReferrerModal.jsx";
import { registerRestaurant } from "../api/api.js";

export function RegistrationPage({ serviceType, serviceId, onBack }) {
  const [step, setStep]       = useState(1);
  const [form, setForm]       = useState({ serviceType: serviceId || "both" });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [done, setDone]       = useState(false);
  const [restaurantId, setRestaurantId] = useState("");
  const [showDocsModal,     setShowDocsModal]     = useState(false);
  const [showReferrerModal, setShowReferrerModal] = useState(false);
  const topRef = useRef(null);

  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth" });

  const goNext = () => { setStep((s) => Math.min(s + 1, 4)); scrollTop(); };
  const goPrev = () => { setStep((s) => Math.max(s - 1, 1)); scrollTop(); };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await registerRestaurant(form);
      setRestaurantId(data.data?.restaurantId || "RST-XXXXXX");
      setDone(true);
    } catch (err) {
      setError(err.message || "Server error. Please ensure the backend is running on port 5000.");
    }
    setLoading(false);
  };

  /* ─── Success Screen ─── */
  if (done) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f4f6fb", padding: "40px", fontFamily: "'DM Sans','Segoe UI',sans-serif" }}>
      <div style={{ background: "#fff", borderRadius: "24px", padding: "60px 48px", textAlign: "center", maxWidth: "520px", width: "100%", boxShadow: "0 8px 40px rgba(0,0,0,0.1)" }}>
        <div style={{ fontSize: "72px", marginBottom: "16px" }}>🎉</div>
        <h2 style={{ color: "#e23744", fontSize: "26px", fontWeight: "800", marginBottom: "12px" }}>Registration Successful!</h2>
        <p style={{ color: "#666", lineHeight: 1.7, marginBottom: "10px" }}>Welcome to the Feastoo family! Your restaurant has been submitted for review.</p>
        <div style={{ background: "#f8f8f8", borderRadius: "12px", padding: "16px 24px", marginBottom: "24px" }}>
          <p style={{ color: "#888", fontSize: "13px", marginBottom: "6px" }}>Your Restaurant ID</p>
          <p style={{ color: "#1a1a1a", fontWeight: "800", fontSize: "20px", letterSpacing: "1px" }}>{restaurantId}</p>
          <p style={{ color: "#aaa", fontSize: "12px", marginTop: "8px" }}>Save this ID for future reference</p>
        </div>
        <p style={{ color: "#999", fontSize: "13px", marginBottom: "32px" }}>
          You'll hear from us within 7–10 business days at <strong>{form.email}</strong>
        </p>
        <button onClick={onBack} style={{ padding: "14px 40px", background: "#e23744", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 16px rgba(226,55,68,0.3)" }}>
          Back to Home
        </button>
      </div>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap');*{box-sizing:border-box;margin:0;padding:0;}`}</style>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f7", fontFamily: "'DM Sans','Segoe UI',sans-serif" }} ref={topRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        select, input, button, textarea { font-family: inherit; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 3px; }
        input[type="file"] { font-size: 13px; color: #555; }
        input[type="checkbox"], input[type="radio"] { cursor: pointer; }
      `}</style>

      {/* ─── TOP NAV ─── */}
      <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 40px", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <div>
          <span style={{ fontSize: "22px", fontWeight: "800", color: "#e23744", letterSpacing: "-0.5px" }}>Feastoo</span>
          <div style={{ fontSize: "9px", color: "#aaa", letterSpacing: "1px", marginTop: "-2px" }}>— restaurant partner —</div>
        </div>
        <a href="tel:+919738383838" style={{ color: "#e23744", fontWeight: "600", fontSize: "14px", textDecoration: "none" }}>
          Need help? Call +91 97-38-38-38-38
        </a>
      </div>

      <div style={{ display: "flex", maxWidth: "1160px", margin: "0 auto", padding: "28px 24px", gap: "26px", alignItems: "flex-start" }}>

        {/* ─── LEFT SIDEBAR ─── */}
        <div style={{ width: "280px", flexShrink: 0, position: "sticky", top: "76px" }}>

          {/* Step tracker */}
          <div style={{ background: "#fff", borderRadius: "16px", padding: "22px 24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: "14px" }}>
            <p style={{ fontSize: "12px", fontWeight: "700", color: "#888", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>Registration steps</p>
            {REG_STEPS.map((s, i) => {
              const isActive = step === s.id;
              const isDone   = step > s.id;
              return (
                <div key={s.id} style={{ display: "flex", gap: "14px", position: "relative" }}>
                  {i < REG_STEPS.length - 1 && (
                    <div style={{ position: "absolute", left: "19px", top: "44px", width: "2px", height: "36px", background: isDone ? "#e23744" : "#e8e8e8", zIndex: 0 }} />
                  )}
                  {isActive && (
                    <div style={{ position: "absolute", left: "-24px", top: 0, bottom: 0, width: "3px", background: "#e23744", borderRadius: "0 2px 2px 0" }} />
                  )}
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1,
                    background: isDone ? "#fff0f0" : isActive ? "#fff3ee" : "#f2f2f2",
                    border: isDone ? "2px solid #e23744" : isActive ? "2px solid #e23744" : "2px solid #ddd",
                    fontSize: "17px",
                  }}>
                    {isDone ? <span style={{ color: "#e23744", fontWeight: "800", fontSize: "15px" }}>✓</span> : s.icon}
                  </div>
                  <div style={{ paddingBottom: "28px", flex: 1 }}>
                    <p style={{ fontSize: "13px", fontWeight: isActive || isDone ? "700" : "500", color: isActive ? "#e23744" : isDone ? "#e23744" : "#aaa", marginBottom: "2px" }}>
                      {s.label}
                    </p>
                    {isDone && (
                      <button onClick={() => { setStep(s.id); scrollTop(); }}
                        style={{ fontSize: "12px", color: "#e23744", fontWeight: "600", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                        Edit details ▶
                      </button>
                    )}
                    {isActive && s.sub && <p style={{ fontSize: "12px", color: "#aaa" }}>{s.sub}</p>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Restaurant ID — appears after step 1 */}
          {step > 1 && (
            <div style={{ background: "#fff", borderRadius: "12px", border: "1.5px solid #ffd0d4", padding: "14px 18px", marginBottom: "12px" }}>
              <p style={{ fontSize: "11px", color: "#aaa", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "4px" }}>Restaurant</p>
              <p style={{ fontSize: "15px", fontWeight: "800", color: "#1a1a1a" }}>{form.restaurantName}</p>
              <p style={{ fontSize: "12px", color: "#888", marginTop: "2px" }}>{form.city}</p>
            </div>
          )}

          {/* Docs required */}
          <div onClick={() => setShowDocsModal(true)}
            style={{ background: "#fff", borderRadius: "12px", border: "1.5px solid #dde3f0", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", marginBottom: "10px", transition: "border-color 0.2s" }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = "#e23744"}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = "#dde3f0"}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "17px" }}>📋</span>
              <span style={{ fontSize: "13px", fontWeight: "600", color: "#333" }}>Documents required</span>
            </div>
            <span style={{ color: "#e23744", fontWeight: "700", fontSize: "12px" }}>▶</span>
          </div>

          {/* Referral */}
          <div style={{ background: "#fff", borderRadius: "12px", border: "1.5px solid #dde3f0", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: "13px", color: "#555" }}>Were you referred to Feastoo?</span>
            <span onClick={() => setShowReferrerModal(true)} style={{ color: "#e23744", fontWeight: "700", cursor: "pointer", fontSize: "13px" }}>Yes</span>
          </div>
        </div>

        {/* ─── MAIN CONTENT ─── */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {step === 1 && <Step1 form={form} upd={upd} nextStep={goNext} />}
          {step === 2 && <Step2 form={form} upd={upd} nextStep={goNext} />}
          {step === 3 && <Step3 form={form} upd={upd} nextStep={goNext} />}
          {step === 4 && <Step4 form={form} upd={upd} onSubmit={handleSubmit} loading={loading} error={error} />}

          {/* Bottom nav */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "60px", marginTop: "8px" }}>
            <button
              onClick={step === 1 ? onBack : goPrev}
              style={{ padding: "12px 24px", background: "#fff", border: "1.5px solid #dde3f0", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer", color: "#555" }}>
              {step === 1 ? "← Back to home" : "← Previous"}
            </button>
          </div>
        </div>
      </div>

      {showDocsModal     && <DocsModal     onClose={() => setShowDocsModal(false)} />}
      {showReferrerModal && <ReferrerModal onClose={() => setShowReferrerModal(false)} />}
    </div>
  );
}
