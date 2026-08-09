import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function htmlPage(content: string, status = 200) {
  return new NextResponse(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Spotify setup</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#080909;color:#f5f5f3;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.card{width:min(720px,calc(100vw - 40px));box-sizing:border-box;padding:40px;border:1px solid #2d3030;border-radius:28px;background:#111313;box-shadow:0 30px 90px #000}.eyebrow{text-transform:uppercase;letter-spacing:.18em;color:#72db91;font:600 12px ui-monospace,monospace}h1{font-size:clamp(32px,6vw,60px);line-height:1;margin:.25em 0}p{color:#b8bdbc;line-height:1.65}code{display:block;overflow:auto;padding:18px;border-radius:14px;background:#050606;color:#afffc1;white-space:pre-wrap;word-break:break-all}a{color:#fff}strong{color:#fff}</style></head><body><main class="card">${content}</main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
  );
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const error = request.nextUrl.searchParams.get("error");
  const expectedState = request.cookies.get("spotify_oauth_state")?.value;
  const setupAuthorized = request.cookies.get("spotify_setup_authorized")?.value === "1";

  if (error) {
    return htmlPage(`<p class="eyebrow">Spotify setup</p><h1>Authorization was not completed.</h1><p>${escapeHtml(error)}</p>`, 400);
  }

  if (!code || !state || state !== expectedState || !setupAuthorized) {
    return htmlPage("<p class=\"eyebrow\">Spotify setup</p><h1>The setup session is invalid or expired.</h1><p>Return to <a href=\"/spotify/setup\">/spotify/setup</a> and try again.</p>", 400);
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const redirectUri =
    process.env.SPOTIFY_REDIRECT_URI || `${request.nextUrl.origin}/api/spotify/callback`;

  if (!clientId || !clientSecret) {
    return htmlPage("<p class=\"eyebrow\">Spotify setup</p><h1>Missing server credentials.</h1><p>Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET.</p>", 500);
  }

  const tokenResponse = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
    }),
    cache: "no-store",
  });

  const tokenData = (await tokenResponse.json()) as {
    refresh_token?: string;
    error?: string;
    error_description?: string;
  };

  if (!tokenResponse.ok || !tokenData.refresh_token) {
    return htmlPage(`<p class="eyebrow">Spotify setup</p><h1>Spotify did not return a refresh token.</h1><p>${escapeHtml(tokenData.error_description || tokenData.error || "Unknown token error")}</p>`, 400);
  }

  const response = htmlPage(`
    <p class="eyebrow">Spotify connected</p>
    <h1>Copy this refresh token once.</h1>
    <p>Add it to <strong>.env.local</strong> and to your Vercel project as <strong>SPOTIFY_REFRESH_TOKEN</strong>. Treat it like a password and do not commit it.</p>
    <code>SPOTIFY_REFRESH_TOKEN=${escapeHtml(tokenData.refresh_token)}</code>
    <p>Restart the local server or redeploy Vercel, then return to <a href="/">the wallet</a>. Rotate or remove SPOTIFY_SETUP_KEY after you finish.</p>
  `);
  response.cookies.delete("spotify_oauth_state");
  response.cookies.delete("spotify_setup_authorized");
  return response;
}
