// One-time helper: gets a Google refresh token for Alisa's calendar.
// 1) In Google Cloud Console create an OAuth client (type: Web application) and add
//    http://localhost:53682/callback as an authorised redirect URI. Enable the Google Calendar API.
// 2) Put GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env
// 3) Run `npm run google:auth`, open the link, sign in AS ALISA, approve.
// 4) Copy the printed GOOGLE_REFRESH_TOKEN into .env / your hosting env.
import http from "node:http";
import fs from "node:fs";

for (const f of [".env.local", ".env"]) {
  if (!fs.existsSync(f)) continue;
  for (const line of fs.readFileSync(f, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const { GOOGLE_CLIENT_ID: id, GOOGLE_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) { console.error("Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env first."); process.exit(1); }

const redirect = "http://localhost:53682/callback";
const scope = ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.freebusy"].join(" ");
const url = "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({ client_id: id, redirect_uri: redirect, response_type: "code", scope, access_type: "offline", prompt: "consent" });

http.createServer(async (req, res) => {
  const u = new URL(req.url, redirect);
  if (u.pathname !== "/callback") return res.end();
  const code = u.searchParams.get("code");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code, client_id: id, client_secret: secret, redirect_uri: redirect, grant_type: "authorization_code" }),
  });
  const j = await r.json();
  res.end(j.refresh_token ? "Done! Return to the terminal." : "Something went wrong, check the terminal.");
  if (j.refresh_token) console.log("\nGOOGLE_REFRESH_TOKEN=" + j.refresh_token + "\n");
  else console.error(j);
  process.exit(0);
}).listen(53682, () => console.log("\nOpen this link and sign in with Alisa's Google account:\n\n" + url + "\n"));
