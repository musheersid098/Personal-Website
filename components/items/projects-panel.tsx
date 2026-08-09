"use client";

import { motion } from "motion/react";
import { projects } from "@/data/portfolio";
import { ArrowUpRightIcon, GithubIcon } from "@/components/icons";

export function ProjectsPanel() {
  return (
    <section className="focus-panel projects-panel" aria-labelledby="projects-title">
      <header className="projects-hero">
        <div>
          <p className="eyebrow">Selected repositories</p>
          <h1 id="projects-title">Projects that turned an idea into reality.</h1>
        </div>
        <GithubIcon className="projects-hero__icon" />
      </header>

      <div className="terminal-strip" aria-label="Decorative terminal output">
        <span className="terminal-dot" />
        <span>$ git checkout featured-projects</span>
        <span className="terminal-cursor">_</span>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-tile ${project.featured ? "project-tile--featured" : ""}`}
            key={project.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index, type: "spring", stiffness: 170, damping: 20 }}
          >
            <div className="project-tile__topline">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{project.featured ? "Featured" : "Repository"}</span>
            </div>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <div className="tech-list">
              {project.tech.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.href} target="_blank" rel="noreferrer">
                Code <ArrowUpRightIcon />
              </a>
              {project.live ? (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live <ArrowUpRightIcon />
                </a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
