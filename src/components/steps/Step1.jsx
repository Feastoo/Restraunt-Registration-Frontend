import { useState } from "react";
import { TextInput, Card } from "../ui/index.jsx";

export function Step1({ form, upd, nextStep }) {
  const [loading, setLoading] = useState(false);

  const useCurrentLocation = () => {
    if (!navigator.geolocation) { alert("Geolocation not supported"); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        upd("lat", pos.coords.latitude.toFixed(6));
        upd("lng", pos.coords.longitude.toFixed(6));
        alert("Location captured successfully!");
      },
      () => alert("Failed to get location. Please enter coordinates manually.")
    );
  };

  const sendOTP = async () => {
    const cleanPhone = (form.phone || "").replace(/\D/g, "");
    if (cleanPhone.length !== 10) { alert("Enter a valid 10-digit phone number"); return; }
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: cleanPhone }),
      });
      const data = await res.json();
      if (data.success) {
        upd("phone", cleanPhone);
        upd("otpSent", true);
        alert("OTP generated! Check your backend terminal for the code.");
      } else {
        alert(data.message || "Failed to send OTP");
      }
    } catch { alert("Failed to send OTP"); }
    finally { setLoading(false); }
  };

  const verifyOTP = async () => {
    if (!form.otp) { alert("Please enter OTP"); return; }
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: form.phone, otp: form.otp }),
      });
      const data = await res.json();
      if (data.verified) {
        upd("phoneVerified", true);
        alert("Phone verified successfully!");
      } else {
        alert(data.message || "Invalid OTP");
      }
    } catch { alert("OTP verification failed"); }
    finally { setLoading(false); }
  };

  const handleNext = () => {
    const required = [
      { key: "restaurantName", label: "Restaurant Name" },
      { key: "ownerName",      label: "Owner Name" },
      { key: "email",          label: "Email" },
      { key: "phone",          label: "Phone Number" },
      { key: "area",           label: "Area" },
      { key: "city",           label: "City" },
      { key: "lat",            label: "Latitude" },
      { key: "lng",            label: "Longitude" },
    ];
    for (const { key, label } of required) {
      if (!form[key]) { alert(`${label} is required`); return; }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { alert("Please enter a valid email"); return; }
    if ((form.phone || "").replace(/\D/g, "").length !== 10) { alert("Please enter a valid 10-digit phone number"); return; }
    if (!form.phoneVerified) { alert("Please verify your phone number first"); return; }
    nextStep();
  };

  const inp = {
    width: "100%", padding: "12px 16px", border: "1.5px solid #dde3f0",
    borderRadius: "10px", fontSize: "14px", outline: "none",
    boxSizing: "border-box", background: "#fff", color: "#1a1a1a", fontFamily: "inherit",
  };

  return (
    <div>
      <h2 style={{ fontSize: "26px", fontWeight: "800", marginBottom: "24px", color: "#1a1a1a" }}>
        Restaurant information
      </h2>

      <Card title="Restaurant name" subtitle="Customers will see this name on Feastoo">
        <TextInput
          placeholder="Restaurant name *"
          value={form.restaurantName || ""}
          onChange={(v) => upd("restaurantName", v)}
        />
      </Card>

      <Card title="Owner details" subtitle="Feastoo will use these for all business communications">
        <div style={{ display: "flex", gap: "16px", marginBottom: "14px" }}>
          <TextInput placeholder="Full name *" value={form.ownerName || ""} onChange={(v) => upd("ownerName", v)} style={{ flex: 1 }} />
          <TextInput placeholder="Email address *" value={form.email || ""} onChange={(v) => upd("email", v)} type="email" style={{ flex: 1 }} />
        </div>

        {/* Phone + OTP */}
        <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #dde3f0", borderRadius: "10px", overflow: "hidden", background: "#fff", marginBottom: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 14px", borderRight: "1px solid #dde3f0", flexShrink: 0 }}>
            <span style={{ fontSize: "18px" }}>🇮🇳</span>
            <span style={{ fontSize: "14px", color: "#333", fontWeight: "500" }}>+91</span>
          </div>
          <input
            type="tel"
            placeholder="Phone number *"
            value={form.phone || ""}
            onChange={(e) => upd("phone", e.target.value.replace(/\D/g, ""))}
            maxLength={10}
            style={{ flex: 1, padding: "12px 16px", border: "none", outline: "none", fontSize: "14px", fontFamily: "inherit" }}
          />
          <button
            onClick={sendOTP}
            disabled={loading || form.phoneVerified}
            style={{ padding: "12px 20px", background: "none", border: "none", color: form.phoneVerified ? "#19c37d" : "#e23744", fontWeight: "700", fontSize: "14px", cursor: "pointer", flexShrink: 0 }}
          >
            {loading ? "Sending..." : form.phoneVerified ? "Verified ✓" : "Send OTP"}
          </button>
        </div>

        {form.otpSent && !form.phoneVerified && (
          <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={form.otp || ""}
              onChange={(e) => upd("otp", e.target.value)}
              maxLength={6}
              style={{ ...inp, flex: 1 }}
            />
            <button
              onClick={verifyOTP}
              disabled={loading}
              style={{ padding: "12px 20px", background: "#e23744", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: "600", fontSize: "14px" }}
            >
              Verify OTP
            </button>
          </div>
        )}

        <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
          <input type="checkbox" defaultChecked style={{ accentColor: "#e23744", width: "16px", height: "16px" }} />
          <span style={{ fontSize: "13px", color: "#555" }}>Get restaurant updates via WhatsApp</span>
        </label>
      </Card>

      <Card title="Restaurant contact number" subtitle="This number will be visible to customers">
        <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
          <input type="checkbox" defaultChecked style={{ accentColor: "#e23744", width: "16px", height: "16px" }} />
          <span style={{ fontSize: "13px", color: "#555" }}>Same as owner mobile number</span>
        </label>
      </Card>

      <Card title="Add your restaurant's location for order pick-up">
        {/* Map placeholder */}
        <div style={{ border: "1.5px solid #dde3f0", borderRadius: "12px", overflow: "hidden", marginBottom: "16px" }}>
          <div style={{ padding: "11px 14px", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", gap: "8px", background: "#fff" }}>
            <span style={{ color: "#999", fontSize: "16px" }}>🔍</span>
            <input
              placeholder="Search for area, street name..."
              value={form.locationSearch || ""}
              onChange={(e) => upd("locationSearch", e.target.value)}
              style={{ border: "none", outline: "none", flex: 1, fontSize: "14px", fontFamily: "inherit" }}
            />
          </div>
          <div style={{ height: "220px", background: "linear-gradient(135deg,#c8dfc8 0%,#a0c8b8 30%,#78b8cc 65%,#68a8cc 100%)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-65%)", background: "#1a2a4a", color: "#fff", borderRadius: "8px", padding: "8px 14px", fontSize: "13px", fontWeight: "500", whiteSpace: "nowrap" }}>
              Drag and drop to set location
            </div>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,0)", fontSize: "28px" }}>📍</div>
            <button onClick={useCurrentLocation} style={{ position: "absolute", bottom: "14px", left: "50%", transform: "translateX(-50%)", background: "#fff", border: "1px solid #ddd", borderRadius: "20px", padding: "8px 18px", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>
              ⊙ Use current location
            </button>
          </div>
        </div>

        <p style={{ color: form.lat && form.lng ? "#19c37d" : "#aaa", fontSize: "13px", marginBottom: "20px", fontWeight: form.lat ? "600" : "400" }}>
          {form.lat && form.lng ? `📍 Location set: ${form.lat}, ${form.lng}` : "No location selected — search above or use current location"}
        </p>

        <h4 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "12px", color: "#1a1a1a" }}>Enter coordinates</h4>
        <div style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
          <TextInput placeholder="Latitude *" value={form.lat || ""} onChange={(v) => upd("lat", v)} style={{ flex: 1 }} />
          <TextInput placeholder="Longitude *" value={form.lng || ""} onChange={(v) => upd("lng", v)} style={{ flex: 1 }} />
        </div>

        <h4 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "4px", color: "#1a1a1a" }}>Restaurant address details</h4>
        <p style={{ color: "#888", fontSize: "13px", marginBottom: "14px" }}>Address should match your FSSAI license</p>

        <div style={{ display: "flex", gap: "16px", marginBottom: "14px" }}>
          <TextInput placeholder="Shop no. / building no. (optional)" value={form.shopNo || ""} onChange={(v) => upd("shopNo", v)} style={{ flex: 1 }} />
          <TextInput placeholder="Floor / tower (optional)" value={form.floor || ""} onChange={(v) => upd("floor", v)} style={{ flex: 1 }} />
        </div>
        <div style={{ display: "flex", gap: "16px", marginBottom: "14px" }}>
          <TextInput placeholder="Area / Sector / Locality *" value={form.area || ""} onChange={(v) => upd("area", v)} style={{ flex: 1 }} />
          <TextInput placeholder="City *" value={form.city || ""} onChange={(v) => upd("city", v)} style={{ flex: 1 }} />
        </div>
        <TextInput placeholder="Nearby landmark (optional)" value={form.landmark || ""} onChange={(v) => upd("landmark", v)} />

        <div style={{ marginTop: "14px", background: "#e6f4ef", borderRadius: "8px", padding: "10px 14px" }}>
          <span style={{ color: "#2a7a60", fontSize: "13px" }}>
            Please ensure this address matches the one on your FSSAI license
          </span>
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
