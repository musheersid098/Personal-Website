"use client";

import { useEffect, useState } from "react";

export type SpotifyTrack = {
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

export const demoTrack: SpotifyTrack = {
  isPlaying: true,
  isDemo: true,
  title: "Your current track",
  artist: "Connect Spotify to replace this demo",
  album: "Musheer's Spotify",
  albumImageUrl: null,
  songUrl: "https://open.spotify.com/",
  progressMs: 74000,
  durationMs: 210000,
};

export function useSpotifyTrack(refreshMs = 30_000) {
  const [track, setTrack] = useState<SpotifyTrack>(demoTrack);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadTrack() {
      try {
        const response = await fetch("/api/spotify/now-playing", { cache: "no-store" });
        const data = (await response.json()) as SpotifyTrack;
        if (!cancelled && response.ok) setTrack(data);
      } catch {
        // Keep the designed demo state when Spotify is not configured.
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadTrack();
    const interval = window.setInterval(loadTrack, refreshMs);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [refreshMs]);

  return { track, loading };
}
