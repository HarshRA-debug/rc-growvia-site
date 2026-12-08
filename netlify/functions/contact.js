exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
  let d;
  try { d = JSON.parse(event.body); } catch { return { statusCode: 400, body: "Bad request" }; }
  if (d.company) return { statusCode: 200, body: "ok" }; // spam trap

  const name = String(d.name || "").slice(0, 100).trim();
  const email = String(d.email || "").slice(0, 200).trim();
  const message = String(d.message || "").slice(0, 3000).trim();
  const phone = String(d.phone || "").slice(0, 40).trim();
  const website = String(d.website || "").slice(0, 200).trim();
  const business = String(d.business || "").slice(0, 100).trim();
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return { statusCode: 400, body: "Invalid input" };
  }

  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_KEY;
  if (!url || !key) { console.error("Missing SUPABASE_URL or SUPABASE_KEY"); return { statusCode: 500, body: "Server not configured" }; }
  const headers = { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" };
  if (!key.startsWith("sb_")) headers.Authorization = "Bearer " + key; // old-style JWT keys need this; new sb_secret keys do not
  const save = await fetch(url.replace(/\/$/, "") + "/rest/v1/enquiries", {
    method: "POST",
    headers,
    body: JSON.stringify({ name, email, phone, website, business, message })
  });
  if (!save.ok) { console.error("Supabase error", save.status, await save.text()); return { statusCode: 500, body: "Could not save" }; }

  const mail = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "RC Growvia Website <onboarding@resend.dev>",
      to: [process.env.OWNER_EMAIL],
      reply_to: email,
      subject: "New enquiry from " + name,
      text: "Name: " + name + "\nEmail: " + email + "\nPhone: " + phone + "\nWebsite: " + website + "\nBusiness: " + business + "\n\n" + message
    })
  });

  if (!mail.ok) console.error("Resend error", mail.status, await mail.text());
    const sheetUrl = process.env.SHEET_WEBHOOK_URL;                               
  if (sheetUrl) {
    try {
      await fetch(sheetUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ name, email, phone, website, business, message })
      });
    } catch (err) { console.error("Sheet error", err); }
  }
  return { statusCode: 200, body: JSON.stringify({ ok: true }) };                      
};
