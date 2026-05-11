import { useState } from "react";

/* ══════════════════════════════════════════════════════════
   SHARED UI ATOMS  — polished restaurant-partner aesthetic
══════════════════════════════════════════════════════════ */

export function TextInput({ placeholder, value, onChange, type = "text", style = {} }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: "100%",
        padding: "12px 16px",
        border: `1.5px solid ${focused ? "#e23744" : "#dde3f0"}`,
        borderRadius: "10px",
        fontSize: "14px",
        outline: "none",
        boxSizing: "border-box",
        background: "#fff",
        color: "#1a1a1a",
        fontFamily: "inherit",
        transition: "border-color 0.15s",
        ...style,
      }}
    />
  );
}

export function Card({ title, subtitle, children, noPad = false }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: noPad ? "0" : "28px 32px",
        marginBottom: "20px",
        boxShadow: "0 1px 10px rgba(0,0,0,0.06)",
        border: "1px solid #f0f0f0",
      }}
    >
      {(title || subtitle) && (
        <div style={{ padding: noPad ? "28px 32px 0" : "0", marginBottom: "20px" }}>
          {title && (
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#1a1a1a", marginBottom: subtitle ? "5px" : "0", fontFamily: "inherit" }}>
              {title}
            </h3>
          )}
          {subtitle && (
            <p style={{ color: "#888", fontSize: "13px", lineHeight: 1.5 }}>{subtitle}</p>
          )}
        </div>
      )}
      <div style={{ padding: noPad ? "0 32px 28px" : "0" }}>{children}</div>
    </div>
  );
}

export function UploadBox({ label, sub, uploaded, fileName }) {
  return (
    <div
      style={{
        border: `2px dashed ${uploaded ? "#19c37d" : "#c8d8f8"}`,
        borderRadius: "12px",
        padding: "28px 20px",
        textAlign: "center",
        background: uploaded ? "#f0fdf8" : "#f5f8ff",
        transition: "all 0.2s",
        cursor: "default",
      }}
    >
      {uploaded ? (
        <>
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>✅</div>
          <p style={{ color: "#19c37d", fontWeight: "700", fontSize: "14px", marginBottom: "3px" }}>
            {uploaded}
          </p>
          {fileName && (
            <p style={{ color: "#666", fontSize: "12px" }}>{fileName}</p>
          )}
        </>
      ) : (
        <>
          <div style={{ fontSize: "32px", color: "#4a90e2", marginBottom: "10px" }}>
            <svg width="40" height="36" viewBox="0 0 40 36" fill="none">
              <rect x="2" y="8" width="28" height="26" rx="4" fill="#4a90e2" opacity="0.15" />
              <rect x="6" y="4" width="28" height="26" rx="4" fill="#4a90e2" opacity="0.25" />
              <rect x="10" y="0" width="28" height="26" rx="4" fill="#4a90e2" />
              <path d="M22 6v10M18 10l4-4 4 4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="34" cy="4" r="6" fill="#e23744" />
              <text x="31.5" y="8" fontSize="9" fill="#fff" fontWeight="800">+</text>
            </svg>
          </div>
          <p style={{ color: "#4a90e2", fontWeight: "700", fontSize: "14px", marginBottom: "4px" }}>
            {label}
          </p>
          <p style={{ color: "#aaa", fontSize: "12px" }}>{sub}</p>
        </>
      )}
    </div>
  );
}

export function DocUploadRow({ label, hint, uploaded, onUpload, accept = "image/*,.pdf" }) {
  return (
    <div style={{ border: "1.5px solid #dde3f0", borderRadius: "12px", padding: "16px 20px", marginBottom: "12px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
        <div style={{ flex: 1 }}>
          <p style={{ fontWeight: "600", fontSize: "14px", color: "#1a1a1a", marginBottom: "2px" }}>{label}</p>
          {hint && <p style={{ color: "#aaa", fontSize: "12px" }}>{hint}</p>}
          {uploaded && (
            <p style={{ color: "#19c37d", fontSize: "12px", marginTop: "4px" }}>
              ✓ {uploaded}
            </p>
          )}
        </div>
        <label style={{ cursor: "pointer", flexShrink: 0 }}>
          <input type="file" accept={accept} style={{ display: "none" }} onChange={onUpload} />
          <span style={{
            display: "inline-block",
            padding: "8px 18px",
            background: uploaded ? "#f0fdf8" : "#fff",
            border: `1.5px solid ${uploaded ? "#19c37d" : "#e23744"}`,
            borderRadius: "8px",
            color: uploaded ? "#19c37d" : "#e23744",
            fontSize: "13px",
            fontWeight: "600",
          }}>
            {uploaded ? "Uploaded ✓" : "Upload"}
          </span>
        </label>
      </div>
    </div>
  );
}
