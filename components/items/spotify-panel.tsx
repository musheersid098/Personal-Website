"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { ArrowUpRightIcon, SpotifyIcon } from "@/components/icons";

import { useSpotifyTrack } from "@/hooks/use-spotify-track";

function formatTime(milliseconds: number) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

export function SpotifyPanel() {
  const { track, loading } = useSpotifyTrack();

  const progress = useMemo(() => {
    if (!track.durationMs) return 0;
    return Math.min(100, Math.max(0, (track.progressMs / track.durationMs) * 100));
  }, [track.durationMs, track.progressMs]);

  return (
    <section className="focus-panel spotify-panel" aria-labelledby="spotify-title">
      <div className="spotify-atmosphere" aria-hidden="true" />
      <div className="spotify-stage">
        <motion.div
          className="vinyl-large"
          initial={{ x: -70, rotate: -18 }}
          animate={{ x: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
          aria-hidden="true"
        >
          <div className={`vinyl-large__rings ${track.isPlaying ? "is-spinning" : ""}`} />
          <div className="vinyl-large__label">
            <SpotifyIcon />
          </div>
        </motion.div>

        <motion.article
          className="spotify-sleeve-large"
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 17 }}
        >
          {track.songUrl ? (
            <a
              className="spotify-sleeve-large__art"
              href={track.songUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${track.title} in Spotify`}
            >
              {track.albumImageUrl ? (
                // Spotify returns a remote image URL at runtime.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={track.albumImageUrl} alt={`${track.album} album cover`} />
              ) : (
                <div className="album-placeholder" aria-hidden="true">
                  <span>MS</span>
                </div>
              )}
              <SpotifyIcon className="spotify-sleeve-large__logo" />
            </a>
          ) : (
            <div className="spotify-sleeve-large__art">
              <div className="album-placeholder" aria-hidden="true">
                <span>MS</span>
              </div>
              <SpotifyIcon className="spotify-sleeve-large__logo" />
            </div>
          )}

          <div className="spotify-sleeve-large__copy">
            <div>
              <p className="eyebrow">
                {loading
                  ? "Checking Spotify"
                  : track.isPlaying
                    ? "Currently playing"
                    : track.wasRecentlyPlayed
                      ? "Recently played"
                      : "Spotify"}
              </p>
              <h1 id="spotify-title">{track.title}</h1>
              <p>{track.artist}</p>
              <small>{track.album}</small>
            </div>

            <div className="spotify-progress" aria-label="Track progress">
              <div className="spotify-progress__times">
                <span>{formatTime(track.progressMs)}</span>
                <span>{formatTime(track.durationMs)}</span>
              </div>
              <div className="spotify-progress__bar">
                <motion.span initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
              </div>
            </div>

            {track.songUrl ? (
              <a className="spotify-open-link" href={track.songUrl} target="_blank" rel="noreferrer">
                Open in Spotify <ArrowUpRightIcon />
              </a>
            ) : null}

            {track.isDemo ? (
              <p className="spotify-demo-note">
                Demo data is showing. Complete the included Spotify setup to make this live.
              </p>
            ) : null}
          </div>
        </motion.article>
      </div>
    </section>
  );
}
