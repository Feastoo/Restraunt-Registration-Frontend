/* ══════════════════════════════════════════════════════════
   API — Restaurant Registration
   Sends all form data (including files) as multipart/form-data
══════════════════════════════════════════════════════════ */
const BASE_URL = "http://localhost:5000";

export async function registerRestaurant(form) {
  const fd = new FormData();

  // ── Step 1 text fields ─────────────────────────────────────────────
  const textFields = [
    "restaurantName","ownerName","email","phone",
    "locationSearch","lat","lng","shopNo","floor","area","city","landmark",
    // Step 3
    "fssai","fssaiExpiry","panCard","panName","gst",
    "accountName","bankAccount","ifsc","bankName","branchName",
    // Step 4
    "signature","serviceType",
  ];
  textFields.forEach((key) => {
    fd.append(key, form[key] || "");
  });

  // ── Boolean fields ────────────────────────────────────────────────
  fd.append("diningTimeSame",  form.diningTimeSame  ? "true" : "false");
  fd.append("diningMenuSame",  form.diningMenuSame  ? "true" : "false");
  fd.append("acceptTerms",     form.acceptTerms     ? "true" : "false");
  fd.append("acceptCommission",form.acceptCommission? "true" : "false");
  fd.append("deviceType",      form.deviceType      || "app");

  // ── JSON-stringified arrays ────────────────────────────────────────
  fd.append("weeklySchedule", JSON.stringify(form.weeklySchedule || []));
  fd.append("cuisines",       JSON.stringify(form.cuisines       || []));

  // ── File arrays ────────────────────────────────────────────────────
  (form.restaurantImages || []).forEach((f) => fd.append("restaurantImages", f));
  (form.foodImages       || []).forEach((f) => fd.append("foodImages",       f));
  (form.menuImages       || []).forEach((f) => fd.append("menuImages",       f));

  // ── Single files ──────────────────────────────────────────────────
  if (form.profileImage?.[0]) fd.append("profileImage", form.profileImage[0]);
  if (form.menuSheet)          fd.append("menuSheet",    form.menuSheet);
  if (form.fssaiDoc)           fd.append("fssaiDoc",     form.fssaiDoc);
  if (form.panDoc)             fd.append("panDoc",       form.panDoc);
  if (form.gstDoc)             fd.append("gstDoc",       form.gstDoc);
  if (form.bankDoc)            fd.append("bankDoc",      form.bankDoc);

  // ── DO NOT set Content-Type — browser sets multipart boundary ─────
  const res  = await fetch(`${BASE_URL}/api/restaurants/register`, {
    method: "POST",
    body: fd,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Registration failed.");
  }

  return data;
}
