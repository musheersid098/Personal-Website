"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { CompassIcon, GithubIcon, SpotifyIcon } from "@/components/icons";
import type { PortfolioItemId } from "@/components/types";
import { profile, skillBills } from "@/data/portfolio";
import { useSpotifyTrack } from "@/hooks/use-spotify-track";

const spring = { stiffness: 150, damping: 22, mass: 0.75 };

type WalletProps = {
  open: boolean;
  onOpen: () => void;
  onSelect: (item: PortfolioItemId) => void;
};

export function Wallet({ open, onOpen, onSelect }: WalletProps) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, spring);
  const smoothY = useSpring(pointerY, spring);
  const rotateY = useTransform(smoothX, [0, 1], reduceMotion ? [0, 0] : [-5, 5]);
  const rotateX = useTransform(smoothY, [0, 1], reduceMotion ? [0, 0] : [4, -4]);
  const highlightX = useTransform(smoothX, [0, 1], [15, 85]);
  const highlightY = useTransform(smoothY, [0, 1], [10, 90]);
  const highlight = useMotionTemplate`radial-gradient(circle at ${highlightX}% ${highlightY}%, rgba(255,255,255,.11), transparent 34%)`;

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width);
    pointerY.set((event.clientY - bounds.top) / bounds.height);
  }

  function resetPointer() {
    pointerX.set(0.5);
    pointerY.set(0.5);
  }

  return (
    <motion.div
      className={`wallet-stage ${open ? "wallet-stage--open" : "wallet-stage--closed"}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      style={{ rotateX, rotateY, transformPerspective: 1400 }}
      layout
    >
      <motion.div className="wallet-pointer-light" style={{ background: highlight }} aria-hidden="true" />
      {open ? (
        <OpenWallet onSelect={onSelect} />
      ) : (
        <ClosedWallet onOpen={onOpen} />
      )}
    </motion.div>
  );
}

function ClosedWallet({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.button
      layoutId="wallet-shell"
      className="wallet-closed"
      onClick={onOpen}
      initial={{ opacity: 0, scale: 0.86, rotateX: 12 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0, y: [0, -7, 0] }}
      transition={{
        opacity: { duration: 0.4 },
        scale: { type: "spring", stiffness: 145, damping: 18 },
        y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={{ scale: 1.018 }}
      whileTap={{ scale: 0.985 }}
      aria-label="Open Musheer's portfolio wallet"
    >
      <span className="wallet-closed__edge" aria-hidden="true" />
      <span className="wallet-closed__grain" aria-hidden="true" />
      <span className="wallet-monogram">{profile.initials}</span>
      <span className="wallet-closed__instruction">Open wallet</span>
    </motion.button>
  );
}

function OpenWallet({ onSelect }: { onSelect: (item: PortfolioItemId) => void }) {
  const { track } = useSpotifyTrack(45_000);

  return (
    <motion.div
      layoutId="wallet-shell"
      className="wallet-open"
      initial={{ opacity: 0, scale: 0.82, rotateX: -12 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
    >
      <div className="wallet-open__rim" aria-hidden="true" />

      <section className="wallet-cash-compartment" aria-label="Travel, skills, and resume compartment">
        <div className="wallet-cash-compartment__well" aria-hidden="true" />

        <button
          className="cash-peek cash-peek--one"
          onClick={() => onSelect("skills")}
          aria-label="Open programming language proficiency cash"
        >
          <span className="cash-peek__value">{skillBills[0].value}</span>
          <span className="cash-peek__name">{skillBills[0].name}</span>
          <span className="cash-peek__seal">MS</span>
        </button>
        <button
          className="cash-peek cash-peek--two"
          onClick={() => onSelect("skills")}
          aria-label="Open programming language proficiency cash"
        >
          <span className="cash-peek__value">{skillBills[1].value}</span>
          <span className="cash-peek__name">{skillBills[1].name}</span>
          <span className="cash-peek__seal">MS</span>
        </button>
        <button
          className="cash-peek cash-peek--three"
          onClick={() => onSelect("skills")}
          aria-label="Open programming language proficiency cash"
        >
          <span className="cash-peek__value">{skillBills[2].value}</span>
          <span className="cash-peek__name">{skillBills[2].name}</span>
          <span className="cash-peek__seal">MS</span>
        </button>

        <button className="travel-map-peek" onClick={() => onSelect("travel")}>
          <span className="paper-fold paper-fold--left" aria-hidden="true" />
          <span className="paper-fold paper-fold--right" aria-hidden="true" />
          <span>Travel Map</span>
          <CompassIcon />
        </button>

        <button className="resume-peek" onClick={() => onSelect("resume")}>
          <span>Resume</span>
        </button>

        <div className="cash-pocket-lip" aria-hidden="true" />
      </section>

      <section className="wallet-card-deck" aria-label="Portfolio cards">
        <div className="wallet-card-stack">
          <button className="wallet-card wallet-card--id" onClick={() => onSelect("about")}> 
            <div className="wallet-card__labelrow">
              <span>Developer ID</span>
              <span>∞</span>
            </div>
            <div className="mini-id-body">
              <span className="mini-id-photo">{profile.initials}</span>
              <span className="mini-id-name">{profile.name}</span>
            </div>
          </button>
          <div className="wallet-slot wallet-slot--one" aria-hidden="true"><span>Developer ID</span></div>

          <button className="wallet-card wallet-card--github" onClick={() => onSelect("projects")}> 
            <div className="wallet-card__labelrow">
              <span>GitHub</span>
              <GithubIcon />
            </div>
            <div className="contribution-grid" aria-hidden="true">
              {Array.from({ length: 52 }, (_, index) => <i key={index} />)}
            </div>
          </button>
          <div className="wallet-slot wallet-slot--two" aria-hidden="true"><span>Projects</span></div>

          <button className="wallet-card wallet-card--spotify" onClick={() => onSelect("spotify")}> 
            <div className="spotify-mini-gradient" aria-hidden="true" />
            <div className="wallet-card__labelrow">
              <span>Spotify</span>
              <SpotifyIcon />
            </div>
            <div className="spotify-mini-copy">
              <span>{track.isPlaying ? "Currently playing" : "Recently played"}</span>
              <strong>{track.title}</strong>
              <small>{track.artist}</small>
            </div>
            <div className={`mini-vinyl ${track.isPlaying ? "is-spinning" : ""}`} aria-hidden="true"><span /></div>
          </button>
          <div className="wallet-slot wallet-slot--three" aria-hidden="true"><span>Spotify</span></div>
        </div>

        <div className="course-holder">
          <span className="course-holder__label">Courses</span>
          <button className="course-card-mini" onClick={() => onSelect("courses")}> 
            <span>Semester 01</span>
            <strong>Course<br />Reviews</strong>
          </button>
          <span className="course-card-mini course-card-mini--back-one" aria-hidden="true" />
          <span className="course-card-mini course-card-mini--back-two" aria-hidden="true" />
          <div className="course-holder__pocket" aria-hidden="true" />
        </div>
      </section>

      <div className="wallet-open__engraving">MUSHEER / WALLET</div>
    </motion.div>
  );
}
