import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { spotifyScopes } from "@/lib/spotify";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const suppliedKey = formData.get("key");
  const setupKey = process.env.SPOTIFY_SETUP_KEY;
  const clientId = process.env.SPOTIFY_CLIENT_ID;

  if (!setupKey || !clientId) {
    return NextResponse.json(
      { error: "Set SPOTIFY_SETUP_KEY and SPOTIFY_CLIENT_ID before starting Spotify setup." },
      { status: 500 },
    );
  }

  if (typeof suppliedKey !== "string" || suppliedKey !== setupKey) {
    return NextResponse.json({ error: "Invalid setup key." }, { status: 401 });
  }

  const state = randomUUID();
  const redirectUri =
    process.env.SPOTIFY_REDIRECT_URI || `${request.nextUrl.origin}/api/spotify/callback`;
  const authorizeUrl = new URL("https://accounts.spotify.com/authorize");
  authorizeUrl.search = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    scope: spotifyScopes,
    redirect_uri: redirectUri,
    state,
    show_dialog: "true",
  }).toString();

    const response = NextResponse.redirect(authorizeUrl, 303);  response.cookies.set("spotify_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: redirectUri.startsWith("https://"),
    maxAge: 10 * 60,
    path: "/",
  });
  response.cookies.set("spotify_setup_authorized", "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: redirectUri.startsWith("https://"),
    maxAge: 10 * 60,
    path: "/",
  });
  return response;
}
