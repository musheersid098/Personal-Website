"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CloseIcon } from "@/components/icons";
import type { PortfolioItemId } from "@/components/types";
import { AboutPanel } from "@/components/items/about-panel";
import { ProjectsPanel } from "@/components/items/projects-panel";
import { SpotifyPanel } from "@/components/items/spotify-panel";
import { CoursesPanel } from "@/components/items/courses-panel";
import { TravelPanel } from "@/components/items/travel-panel";
import { SkillsPanel } from "@/components/items/skills-panel";
import { ResumePanel } from "@/components/items/resume-panel";

const labels: Record<PortfolioItemId, string> = {
  about: "Developer ID",
  projects: "Projects",
  spotify: "Spotify",
  courses: "Course reviews",
  travel: "Travel map",
  skills: "Proficiency cash",
  resume: "Résumé",
};

function renderPanel(item: PortfolioItemId) {
  switch (item) {
    case "about": return <AboutPanel />;
    case "projects": return <ProjectsPanel />;
    case "spotify": return <SpotifyPanel />;
    case "courses": return <CoursesPanel />;
    case "travel": return <TravelPanel />;
    case "skills": return <SkillsPanel />;
    case "resume": return <ResumePanel />;
  }
}

type FocusOverlayProps = {
  item: PortfolioItemId | null;
  onClose: () => void;
};

export function FocusOverlay({ item, onClose }: FocusOverlayProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className={`focus-overlay focus-overlay--${item}`}
          role="dialog"
          aria-modal="true"
          aria-label={labels[item]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.28 }}
        >
          <motion.div
            className="focus-overlay__surface"
            initial={reduceMotion ? { opacity: 0 } : { scale: 0.76, y: 70, rotateX: 9, opacity: 0 }}
            animate={{ scale: 1, y: 0, rotateX: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { scale: 0.82, y: 45, opacity: 0 }}
            transition={{ type: "spring", stiffness: 130, damping: 20, mass: 0.85 }}
          >
            <div className="focus-overlay__topbar">
              <span>{labels[item]}</span>
              <button ref={closeRef} className="focus-close" onClick={onClose} aria-label={`Close ${labels[item]}`}>
                <CloseIcon />
              </button>
            </div>
            <div className="focus-overlay__content">{renderPanel(item)}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
