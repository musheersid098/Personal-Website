"use client";
import Image from "next/image";


import { useState } from "react";
import { motion } from "motion/react";
import { profile } from "@/data/portfolio";
import { ArrowUpRightIcon } from "@/components/icons";

export function AboutPanel() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section className="focus-panel about-panel" aria-labelledby="about-title">
      <div className="focus-copy focus-copy--light">
        <p className="eyebrow">Developer identification</p>
        <h1 id="about-title">Small card, long story.</h1>
        <p>
          Tap the card to flip it.
        </p>
      </div>

      <button
        className={`developer-id-large ${flipped ? "is-flipped" : ""}`}
        onClick={() => setFlipped((value) => !value)}
        aria-label="Flip developer identification card"
      >
        <motion.div
          className="developer-id-large__inner"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 170, damping: 22 }}
        >
          <article className="developer-id-large__face developer-id-large__front">
            <header>
              <span>Developer ID</span>
              <span>∞</span>
            </header>
            <div className="developer-id-large__body">
              <div className="developer-id-large__portrait">
                <Image
                  src="/images/musheer-id.jpg"
                  alt="Portrait of Musheer Siddiqui"
                  fill
                  width = {800}
                  height={1000}
                  className="developer-id-large__portrait-image"
                  priority
                />

                <div className="id-scanline" aria-hidden="true" />
              </div>
              <div className="developer-id-large__details">
                <span className="id-label">Name</span>
                <strong>{profile.name}</strong>
                <span className="id-label">Class</span>
                <strong>{profile.role}</strong>
                <span className="id-label">Location</span>
                <strong>{profile.location}</strong>
              </div>
            </div>
            <footer>
              <span>Status: building...</span>
              <span>Valid through ∞</span>
            </footer>
          </article>

          <article className="developer-id-large__face developer-id-large__back">
            <div>
              <p className="eyebrow">About me</p>
              <h2>{profile.intro}</h2>
            </div>
            <div className="id-contact-list">
              <a href={`mailto:${profile.email}`} onClick={(event) => event.stopPropagation()}>
                Email <ArrowUpRightIcon />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>
                GitHub <ArrowUpRightIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>
                LinkedIn <ArrowUpRightIcon />
              </a>
            </div>
            <div className="id-barcode" aria-hidden="true" />
          </article>
        </motion.div>
      </button>
    </section>
  );
}
