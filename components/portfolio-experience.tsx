"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Wallet } from "@/components/wallet";
import { FocusOverlay } from "@/components/focus-overlay";
import type { PortfolioItemId } from "@/components/types";
import { profile } from "@/data/portfolio";

type ExperienceMode = "intro" | "closed" | "open";

export function PortfolioExperience() {
  const [mode, setMode] = useState<ExperienceMode>("intro");
  const [activeItem, setActiveItem] = useState<PortfolioItemId | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setMode("closed"), reduceMotion ? 250 : 2600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  const closeItem = useCallback(() => setActiveItem(null), []);

  return (
    <main className="portfolio-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-glow" aria-hidden="true" />
      <div className="ambient-grain" aria-hidden="true" />

      <header className="site-header">
        <div className="site-identity">
          <span className="site-identity__mark">{profile.initials}</span>
          <span>{profile.name}</span>
        </div>
        <div className="availability">
          <span className="availability__dot" />
          <span>{profile.status}</span>
        </div>
      </header>

      <section className="experience-center" aria-live="polite">
        <AnimatePresence mode="wait">
          {mode === "intro" ? (
            <motion.div
              className="intro-sequence"
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <p className="typewriter-line">Hello, World.</p>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : 1.1 }}
              >
                I&apos;m Musheer. They say one can learn a lot about a person by looking through someone's wallet. Wanna take a look?
              </motion.p>
              <button onClick={() => setMode("closed")}>Skip intro</button>
            </motion.div>
          ) : (
            <motion.div
              className="wallet-composition"
              key="wallet"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            >
              <Wallet
                open={mode === "open"}
                onOpen={() => setMode("open")}
                onSelect={setActiveItem}
              />
              <motion.p
                className="wallet-caption"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {mode === "open" ? "Select an item" : "Tap to open"}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <footer className="site-footer">
        <span>Move your cursor to tilt</span>
        <span>Esc closes any item</span>
      </footer>

      <FocusOverlay item={activeItem} onClose={closeItem} />
    </main>
  );
}
