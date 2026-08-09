"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { skillBills, type SkillBill } from "@/data/portfolio";

type SkillPresentation = {
  theme: string;
  logo: string;
};

const SKILL_PRESENTATION: Record<string, SkillPresentation> = {
  java: { theme: "java", logo: "/skills/java.svg" },
  python: { theme: "python", logo: "/skills/python.svg" },
  c: { theme: "c", logo: "/skills/c.svg" },
  javascript: { theme: "javascript", logo: "/skills/javascript.svg" },
  typescript: { theme: "typescript", logo: "/skills/typescript.svg" },
  react: { theme: "react", logo: "/skills/react.svg" },
  swift: { theme: "swift", logo: "/skills/swift.svg" },
  sql: { theme: "sql", logo: "/skills/sql.svg" },
  vhdl: { theme: "vhdl", logo: "/skills/vhdl.svg" },
  assembly: { theme: "assembly", logo: "/skills/assembly.svg" },
  yaml: { theme: "yaml", logo: "/skills/yaml.svg" },
  wdl: { theme: "wdl", logo: "/skills/wdl.svg" },
};

function getSkillPresentation(name: string): SkillPresentation | undefined {
  return SKILL_PRESENTATION[name.trim().toLowerCase()];
}


export function SkillsPanel() {
  const [activeBill, setActiveBill] = useState<SkillBill>(skillBills[0]);

  return (
    <section className="focus-panel skills-panel" aria-labelledby="skills-title">
      <header className="skills-panel__header">
        <div>
          <p className="eyebrow">Proficiency cash</p>
          <h1 id="skills-title">The denomination is the confidence score.</h1>
        </div>
        <p>These are intentionally self-assessed, backed by the work printed on each bill.</p>
      </header>

      <div className="cash-table">
        <div className="cash-fan" aria-label="Developer proficiency notes">
          {skillBills.map((bill, index) => {
            const isActive = activeBill.name === bill.name;
            const presentation = getSkillPresentation(bill.name);
            const middleIndex = (skillBills.length - 1) / 2;
            const restingRotation = (index - middleIndex) * 4;
            const restingY = index * 58;

            return (
              <motion.button
                className={`skill-bill-large skill-bill-large--${presentation?.theme ?? "default"} ${
                  isActive ? "is-active" : ""
                }`}
                key={bill.name}
                type="button"
                aria-pressed={isActive}
                aria-label={`Show ${bill.name} proficiency details`}
                onClick={() => setActiveBill(bill)}
                style={{ zIndex: index + 1 }}
                initial={{ y: 140, x: 0, rotate: restingRotation, opacity: 0 }}
                animate={{
                  y: restingY,
                  x: 0,
                  rotate: restingRotation,
                  scale: 1,
                  opacity: isActive ? 1 : 0.9,
                }}
                whileHover={{
                  x: 28,
                  rotate: restingRotation * 0.35,
                  scale: 1.025,
                  opacity: 1,
                }}
                transition={{
                  delay: isActive ? 0 : index * 0.05,
                  type: "spring",
                  stiffness: 180,
                  damping: 22,
                }}
              >
                <span className="bill-security-line" aria-hidden="true" />
                <span className="bill-corner bill-corner--tl">{bill.value}</span>
                <span className="bill-corner bill-corner--br">{bill.value}</span>

                <span className="bill-seal" aria-hidden="true">
                  {presentation ? (
                    <Image
                      src={presentation.logo}
                      alt=""
                      fill
                      sizes="120px"
                      className="bill-logo"
                    />
                  ) : (
                    <span className="bill-seal__fallback">
                      {bill.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </span>

                <span className="bill-language">{bill.name}</span>
                <span className="bill-caption">Developer proficiency note</span>
                <span className="bill-value-word">{bill.descriptor}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            className="skill-ledger"
            key={activeBill.name}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <p className="eyebrow">Current note</p>
            <div className="skill-ledger__score">
              <strong>{activeBill.value}</strong>
              <span>/ 100</span>
            </div>
            <h2>{activeBill.name}</h2>
            <dl>
              <div>
                <dt>Level</dt>
                <dd>{activeBill.descriptor}</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{activeBill.years}</dd>
              </div>
              <div>
                <dt>Proof of value</dt>
                <dd>{activeBill.proof}</dd>
              </div>
            </dl>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}