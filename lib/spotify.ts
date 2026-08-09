export type NowPlayingPayload = {
  isPlaying: boolean;
  isDemo?: boolean;
  wasRecentlyPlayed?: boolean;
  title: string;
  artist: string;
  album: string;
  albumImageUrl: string | null;
  songUrl: string | null;
  progressMs: number;
  durationMs: number;
  error?: string;
};

const tokenEndpoint = "https://accounts.spotify.com/api/token";
const currentlyPlayingEndpoint = "https://api.spotify.com/v1/me/player/currently-playing";
const recentlyPlayedEndpoint = "https://api.spotify.com/v1/me/player/recently-played?limit=1";

export const spotifyScopes = [
  "user-read-currently-playing",
  "user-read-playback-state",
  "user-read-recently-played",
].join(" ");

export const demoTrack: NowPlayingPayload = {
  isPlaying: true,
  isDemo: true,
  title: "Your current track",
  artist: "Connect Spotify to replace this demo",
  album: "Musheer's Spotify",
  albumImageUrl: null,
  songUrl: "https://open.spotify.com/",
  progressMs: 74_000,
  durationMs: 210_000,
};

type SpotifyTokenResponse = {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
};

type SpotifyImage = { url: string };
type SpotifyArtist = { name: string };

type SpotifyTrack = {
  name?: string;
  duration_ms?: number;
  external_urls?: { spotify?: string };
  artists?: SpotifyArtist[];
  album?: {
    name?: string;
    images?: SpotifyImage[];
  };
  show?: { name?: string };
  images?: SpotifyImage[];
};

type CurrentlyPlayingResponse = {
  is_playing?: boolean;
  progress_ms?: number | null;
  item?: SpotifyTrack | null;
};

type RecentlyPlayedResponse = {
  items?: Array<{
    track?: SpotifyTrack;
    played_at?: string;
  }>;
};

function configured() {
  return Boolean(
    process.env.SPOTIFY_CLIENT_ID &&
      process.env.SPOTIFY_CLIENT_SECRET &&
      process.env.SPOTIFY_REFRESH_TOKEN,
  );
}

export async function refreshSpotifyAccessToken() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Spotify environment variables are incomplete.");
  }

  const response = await fetch(tokenEndpoint, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    cache: "no-store",
  });

  const body = (await response.json()) as SpotifyTokenResponse;
  if (!response.ok || !body.access_token) {
    const reason = body.error === "invalid_grant"
      ? "Spotify authorization expired. Re-run /spotify/setup."
      : body.error_description || body.error || "Unable to refresh Spotify access token.";
    throw new Error(reason);
  }

  return body.access_token;
}

function normalizeTrack(
  item: SpotifyTrack | null | undefined,
  options: { isPlaying: boolean; progressMs?: number; recentlyPlayed?: boolean },
): NowPlayingPayload | null {
  if (!item?.name) return null;
  const artistNames = item.artists?.map((artist) => artist.name).filter(Boolean);
  const artist = artistNames?.length ? artistNames.join(", ") : item.show?.name || "Spotify";
  const albumImageUrl = item.album?.images?.[0]?.url || item.images?.[0]?.url || null;

  return {
    isPlaying: options.isPlaying,
    wasRecentlyPlayed: options.recentlyPlayed,
    title: item.name,
    artist,
    album: item.album?.name || item.show?.name || "Spotify",
    albumImageUrl,
    songUrl: item.external_urls?.spotify || null,
    progressMs: options.progressMs || 0,
    durationMs: item.duration_ms || 0,
  };
}

export async function getNowPlaying(): Promise<NowPlayingPayload> {
  if (!configured()) return demoTrack;

  try {
    const accessToken = await refreshSpotifyAccessToken();
    const headers = { Authorization: `Bearer ${accessToken}` };
    const currentResponse = await fetch(currentlyPlayingEndpoint, {
      headers,
      cache: "no-store",
    });

    if (currentResponse.ok && currentResponse.status !== 204) {
      const current = (await currentResponse.json()) as CurrentlyPlayingResponse;
      const normalized = normalizeTrack(current.item, {
        isPlaying: Boolean(current.is_playing),
        progressMs: current.progress_ms || 0,
      });
      if (normalized) return normalized;
    }

    const recentResponse = await fetch(recentlyPlayedEndpoint, {
      headers,
      cache: "no-store",
    });

    if (recentResponse.ok) {
      const recent = (await recentResponse.json()) as RecentlyPlayedResponse;
      const normalized = normalizeTrack(recent.items?.[0]?.track, {
        isPlaying: false,
        recentlyPlayed: true,
      });
      if (normalized) return normalized;
    }

    return {
      ...demoTrack,
      isPlaying: false,
      isDemo: false,
      title: "Nothing playing right now",
      artist: "Open Spotify and start a track",
      progressMs: 0,
    };
  } catch (error) {
    return {
      ...demoTrack,
      isPlaying: false,
      error: error instanceof Error ? error.message : "Spotify request failed.",
    };
  }
}
