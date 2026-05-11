import { useState } from "react";
import { Card, UploadBox } from "../ui/index.jsx";
import { ALL_CUISINES, TIME_SLOTS } from "../../constants/index.jsx";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

export function Step2({ form, upd, nextStep }) {
  const [cuisineSearch,    setCuisineSearch]    = useState("");
  const [showMore,         setShowMore]         = useState(false);
  const [selectedCuisines, setSelectedCuisines] = useState(form.cuisines || []);
  const [menuMethod,       setMenuMethod]       = useState("images");
  const [diningMenuSame,   setDiningMenuSame]   = useState(form.diningMenuSame !== false);
  const [diningTimeSame,   setDiningTimeSame]   = useState(form.diningTimeSame !== false);
  const [device,           setDevice]           = useState(form.deviceType || "app");

  const [restUploaded,    setRestUploaded]    = useState(false);
  const [foodUploaded,    setFoodUploaded]    = useState(false);
  const [menuUploaded,    setMenuUploaded]    = useState(false);
  const [profileUploaded, setProfileUploaded] = useState(false);
  const [sheetUploaded,   setSheetUploaded]   = useState(false);

  const [weeklySchedule, setWeeklySchedule] = useState(
    form.weeklySchedule ||
    DAYS.map((day) => ({ day, openTime: "", closeTime: "", isOpen: true }))
  );

  const inp = {
    width: "100%", padding: "11px 14px", border: "1.5px solid #dde3f0",
    borderRadius: "10px", fontSize: "13px", outline: "none", boxSizing: "border-box",
    background: "#fff", color: "#1a1a1a", fontFamily: "inherit", transition: "border-color 0.15s",
  };
  const inpDisabled = { ...inp, background: "#f5f5f5", color: "#bbb", cursor: "not-allowed" };

  // Update a single day field
  const updateSchedule = (i, field, value) => {
    const updated = weeklySchedule.map((e, idx) => idx === i ? { ...e, [field]: value } : e);
    setWeeklySchedule(updated);
    upd("weeklySchedule", updated);
  };

  // Cuisines
  const filtered = ALL_CUISINES.filter((c) => c.toLowerCase().includes(cuisineSearch.toLowerCase()));
  const displayed = showMore ? filtered : filtered.slice(0, 8);

  const toggleCuisine = (c) => {
    let updated;
    if (selectedCuisines.includes(c)) {
      updated = selectedCuisines.filter((x) => x !== c);
    } else if (selectedCuisines.length < 8) {
      updated = [...selectedCuisines, c];
    } else return;
    setSelectedCuisines(updated);
    upd("cuisines", updated);
  };

  // File upload
  const handleFiles = (e, field, setUploaded) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    upd(field, files);
    setUploaded(true);
  };

  const handleSheet = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    if (!["csv","xlsx","xls"].includes(ext)) { alert("Only CSV or Excel files allowed"); return; }
    upd("menuSheet", file);
    setSheetUploaded(true);
  };

  const handleNext = () => {
    if (!form.restaurantImages?.length) { alert("Please upload restaurant images"); return; }
    if (menuMethod === "images" && !form.menuImages?.length) { alert("Please upload menu images"); return; }
    if (menuMethod === "spreadsheet" && !form.menuSheet) { alert("Please upload menu spreadsheet"); return; }
    if (selectedCuisines.length === 0) { alert("Please select at least one cuisine"); return; }

    const openDays = weeklySchedule.filter((e) => e.isOpen);
    if (!openDays.length) { alert("Please mark at least one day as open"); return; }
    const invalid = openDays.find((e) => !e.openTime || !e.closeTime);
    if (invalid) { alert(`Please set open and close time for ${invalid.day}`); return; }

    upd("weeklySchedule",  weeklySchedule);
    upd("deviceType",      device);
    upd("diningTimeSame",  diningTimeSame);
    upd("diningMenuSame",  diningMenuSame);
    nextStep();
  };

  return (
    <div>
      <h2 style={{ fontSize: "26px", fontWeight: "800", marginBottom: "24px", color: "#1a1a1a" }}>
        Menu and operational details
      </h2>

      {/* ── Restaurant Images ── */}
      <Card title="Add restaurant images *" subtitle="Upload at least one entrance image of your restaurant, along with interior images, for your Feastoo page.">
        <label style={{ cursor: "pointer", display: "block" }}>
          <UploadBox
            label="Click to upload restaurant images"
            sub="JPEG, PNG or JPG · up to 5MB each"
            uploaded={restUploaded ? `${(form.restaurantImages || []).length} image(s) uploaded` : null}
          />
          <input type="file" multiple accept="image/*" style={{ display: "none" }}
            onChange={(e) => handleFiles(e, "restaurantImages", setRestUploaded)} />
        </label>
      </Card>

      {/* ── Food Images ── */}
      <Card
        title={<>Add food images <span style={{ color: "#aaa", fontWeight: "400", fontSize: "14px" }}>(optional)</span></>}
        subtitle="These appear on your Feastoo dining page."
      >
        <label style={{ cursor: "pointer", display: "block" }}>
          <UploadBox
            label="Click to upload food images"
            sub="JPEG, PNG or JPG · up to 5MB each"
            uploaded={foodUploaded ? `${(form.foodImages || []).length} image(s) uploaded` : null}
          />
          <input type="file" multiple accept="image/*" style={{ display: "none" }}
            onChange={(e) => handleFiles(e, "foodImages", setFoodUploaded)} />
        </label>
      </Card>

      {/* ── Delivery Menu ── */}
      <Card title="Add delivery menu *" subtitle="Choose how you'd like to upload your menu">
        {/* Images option */}
        <div style={{ border: `1.5px solid ${menuMethod === "images" ? "#e23744" : "#dde3f0"}`, borderRadius: "12px", padding: "16px 20px", marginBottom: "12px", background: menuMethod === "images" ? "#fff8f8" : "#fff" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", marginBottom: menuMethod === "images" ? "16px" : "0" }}>
            <input type="radio" checked={menuMethod === "images"} onChange={() => setMenuMethod("images")} style={{ accentColor: "#e23744" }} />
            <span style={{ fontWeight: "600", fontSize: "14px" }}>Upload menu images</span>
          </label>
          {menuMethod === "images" && (
            <label style={{ cursor: "pointer", display: "block" }}>
              <UploadBox
                label="Click to upload menu images"
                sub="JPEG, PNG or JPG"
                uploaded={menuUploaded ? `${(form.menuImages || []).length} image(s) uploaded` : null}
              />
              <input type="file" multiple accept="image/*" style={{ display: "none" }}
                onChange={(e) => handleFiles(e, "menuImages", setMenuUploaded)} />
            </label>
          )}
        </div>

        {/* Spreadsheet option */}
        <div style={{ border: `1.5px solid ${menuMethod === "spreadsheet" ? "#e23744" : "#dde3f0"}`, borderRadius: "12px", padding: "16px 20px", background: menuMethod === "spreadsheet" ? "#fff8f8" : "#fff" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", marginBottom: menuMethod === "spreadsheet" ? "16px" : "0" }}>
            <input type="radio" checked={menuMethod === "spreadsheet"} onChange={() => setMenuMethod("spreadsheet")} style={{ accentColor: "#e23744" }} />
            <span style={{ fontWeight: "600", fontSize: "14px" }}>Upload spreadsheet</span>
          </label>
          {menuMethod === "spreadsheet" && (
            <label style={{ cursor: "pointer", display: "block" }}>
              <UploadBox
                label="Click to upload menu spreadsheet"
                sub="CSV, XLS or XLSX"
                uploaded={sheetUploaded ? (form.menuSheet?.name || "Spreadsheet uploaded") : null}
              />
              <input type="file" accept=".csv,.xlsx,.xls" style={{ display: "none" }} onChange={handleSheet} />
            </label>
          )}
        </div>
      </Card>

      {/* ── Dining Menu ── */}
      <Card title="Dining menu">
        <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", border: "1.5px solid #dde3f0", borderRadius: "10px", padding: "14px 18px" }}>
          <input type="checkbox" checked={diningMenuSame} onChange={(e) => setDiningMenuSame(e.target.checked)} style={{ accentColor: "#e23744", width: "16px", height: "16px" }} />
          <span style={{ fontSize: "14px" }}>My menu is the same for dining and delivery</span>
        </label>
      </Card>

      {/* ── Profile Image ── */}
      <Card title="Restaurant profile image" subtitle="This will be your profile picture on Feastoo">
        <label style={{ cursor: "pointer", display: "block" }}>
          <UploadBox
            label="Click to upload profile image"
            sub="JPEG, PNG or JPG · up to 5MB"
            uploaded={profileUploaded ? (form.profileImage?.[0]?.name || "Profile image uploaded") : null}
          />
          <input type="file" accept="image/*" style={{ display: "none" }}
            onChange={(e) => handleFiles(e, "profileImage", setProfileUploaded)} />
        </label>
      </Card>

      {/* ── Cuisines ── */}
      <Card title="Select up to 8 cuisines *" subtitle="Your restaurant will appear in searches for these cuisines">
        <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #dde3f0", borderRadius: "10px", padding: "10px 14px", marginBottom: "16px" }}>
          <span style={{ color: "#aaa", marginRight: "8px" }}>🔍</span>
          <input
            placeholder="Search cuisines..."
            value={cuisineSearch}
            onChange={(e) => setCuisineSearch(e.target.value)}
            style={{ border: "none", outline: "none", flex: 1, fontSize: "14px", fontFamily: "inherit" }}
          />
          {selectedCuisines.length > 0 && (
            <span style={{ background: "#e23744", color: "#fff", borderRadius: "12px", padding: "2px 10px", fontSize: "12px", fontWeight: "700" }}>
              {selectedCuisines.length}/8
            </span>
          )}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {displayed.map((c) => (
            <button key={c} onClick={() => toggleCuisine(c)}
              style={{ padding: "11px 14px", borderRadius: "8px", cursor: "pointer", textAlign: "left", fontSize: "13px", fontWeight: selectedCuisines.includes(c) ? "700" : "400",
                background: selectedCuisines.includes(c) ? "#fff0f0" : "#fff",
                border: `1.5px solid ${selectedCuisines.includes(c) ? "#e23744" : "#dde3f0"}`,
                color: selectedCuisines.includes(c) ? "#e23744" : "#333",
              }}>
              {selectedCuisines.includes(c) ? "✓ " : ""}{c}
            </button>
          ))}
        </div>
        {filtered.length > 8 && (
          <button onClick={() => setShowMore(!showMore)}
            style={{ marginTop: "12px", background: "none", border: "none", color: "#e23744", fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>
            {showMore ? "Show less ▲" : `Show ${filtered.length - 8} more ▼`}
          </button>
        )}
      </Card>

      {/* ── 7-Day Schedule ── */}
      <Card title="Restaurant delivery timings *" subtitle="Set opening hours for each day of the week">
        <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: "10px", marginBottom: "10px", paddingBottom: "8px", borderBottom: "1.5px solid #f0f0f0" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>Day</span>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>Opens</span>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>Closes</span>
        </div>
        {weeklySchedule.map((entry, i) => (
          <div key={entry.day} style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: "10px", marginBottom: "10px", alignItems: "center" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
              <input type="checkbox" checked={entry.isOpen}
                onChange={(e) => updateSchedule(i, "isOpen", e.target.checked)}
                style={{ accentColor: "#e23744", width: "15px", height: "15px" }} />
              <span style={{ fontSize: "14px", fontWeight: "600", color: entry.isOpen ? "#1a1a1a" : "#bbb" }}>{entry.day}</span>
            </label>
            <select value={entry.openTime} onChange={(e) => updateSchedule(i, "openTime", e.target.value)}
              style={entry.isOpen ? inp : inpDisabled} disabled={!entry.isOpen}>
              <option value="">Open time</option>
              {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select value={entry.closeTime} onChange={(e) => updateSchedule(i, "closeTime", e.target.value)}
              style={entry.isOpen ? inp : inpDisabled} disabled={!entry.isOpen}>
              <option value="">Close time</option>
              {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        ))}
      </Card>

      {/* ── Dining Timings ── */}
      <Card title="Dining timings">
        <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
          <input type="checkbox" checked={diningTimeSame} onChange={(e) => setDiningTimeSame(e.target.checked)} style={{ accentColor: "#e23744", width: "16px", height: "16px" }} />
          <span style={{ fontSize: "14px" }}>Dining timings are the same as delivery timings</span>
        </label>
      </Card>

      {/* ── Device Type ── */}
      <Card title="Select device type">
        {[{ id: "app", label: "Feastoo partner app", desc: "Manage orders via our mobile app" }, { id: "pos", label: "POS System", desc: "Integrate with your existing POS" }].map((d) => (
          <div key={d.id} onClick={() => setDevice(d.id)}
            style={{ border: `1.5px solid ${device === d.id ? "#e23744" : "#dde3f0"}`, borderRadius: "12px", padding: "16px 20px", marginBottom: "10px", cursor: "pointer", background: device === d.id ? "#fff8f8" : "#fff", transition: "all 0.15s" }}>
            <div style={{ fontWeight: "700", fontSize: "14px", color: device === d.id ? "#e23744" : "#1a1a1a", marginBottom: "2px" }}>{d.label}</div>
            <div style={{ fontSize: "12px", color: "#888" }}>{d.desc}</div>
          </div>
        ))}
      </Card>

      <div style={{ marginTop: "30px", display: "flex", justifyContent: "flex-end" }}>
        <button onClick={handleNext}
          style={{ background: "#e23744", color: "#fff", border: "none", padding: "14px 30px", borderRadius: "12px", fontWeight: "700", fontSize: "15px", cursor: "pointer", boxShadow: "0 4px 16px rgba(226,55,68,0.3)" }}>
          Continue →
        </button>
      </div>
    </div>
  );
}
