"use client";

import { motion } from "motion/react";
import { profile, resume } from "@/data/portfolio";
import { ReceiptIcon } from "@/components/icons";

export function ResumePanel() {


  return (
    <section
      className="focus-panel resume-panel"
      aria-labelledby="resume-title"
    >
      <div className="resume-panel__toolbar">
        <div>
          <p className="eyebrow">Career receipt</p>
          <h1 id="resume-title">My résumé on a receipt.</h1>
        </div>

        <a
          className="resume-download-button"
          href="/resume/Musheer-Siddiqui-Resume.pdf"
          download="Musheer-Siddiqui-Resume.pdf"
        >
          Download résumé PDF
        </a>
      </div>



      <motion.article
        className="resume-receipt-large"
        initial={{
          height: 120,
          opacity: 0,
          y: -50,
        }}
        animate={{
          height: "auto",
          opacity: 1,
          y: 0,
        }}
        transition={{
          height: {
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          },
          opacity: {
            duration: 0.25,
          },
        }}
      >
        <header className="receipt-heading">
          <ReceiptIcon />

          <p>Musheer&apos;s career receipt</p>

          <h2>{profile.name}</h2>

          <span>
            {profile.role} · {profile.location}
          </span>
        </header>

        <div className="receipt-rule" />

        <section>
          <h3>Summary</h3>
          <p>{resume.summary}</p>
        </section>

        <div className="receipt-rule receipt-rule--dashed" />

        <section>
          <h3>Experience</h3>

          {resume.experience.map((item) => (
            <div
              className="receipt-entry"
              key={`${item.company}-${item.role}`}
            >
              <div>
                <strong>{item.role}</strong>
                <span>{item.date}</span>
              </div>

              <p>{item.company}</p>

              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className="receipt-rule receipt-rule--dashed" />

        <section>
          <h3>Education</h3>

          {resume.education.map((item) => (
            <div
              className="receipt-entry receipt-entry--compact"
              key={item.school}
            >
              <div>
                <strong>{item.school}</strong>
                <span>{item.date}</span>
              </div>

              <p>{item.credential}</p>
            </div>
          ))}
        </section>

        <div className="receipt-rule receipt-rule--dashed" />

        <section>
          <h3>Technical Skills</h3>

          <div className="receipt-skill-sections">
            {resume.skills.map((section) => (
              <div
                className="receipt-skill-section"
                key={section.title}
              >
                <strong>{section.title}</strong>
                <p>{section.items.join(" • ")}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="receipt-rule" />

        <footer className="receipt-footer">
          <strong>Total experience: growing</strong>
          <strong>Final goal: limitless</strong>

          <p>Thank you for your consideration.</p>

          <a href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <div
            className="receipt-barcode"
            aria-hidden="true"
          />
        </footer>
      </motion.article>
    </section>
  );
}