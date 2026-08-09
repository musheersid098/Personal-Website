"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { courses } from "@/data/portfolio";

function Meter({ value }: { value: number }) {
  return (
    <span className="course-meter" aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span className={index < value ? "is-active" : ""} key={index} />
      ))}
    </span>
  );
}

export function CoursesPanel() {
  const semesters = useMemo(() => Array.from(new Set(courses.map((course) => course.semester))), []);
  const [semester, setSemester] = useState(semesters[0]);
  const visibleCourses = courses.filter((course) => course.semester === semester);
  const [activeCode, setActiveCode] = useState(visibleCourses[0]?.code ?? "");
  const activeCourse = courses.find((course) => course.code === activeCode) ?? visibleCourses[0];

  function selectSemester(nextSemester: string) {
    setSemester(nextSemester);
    const firstCourse = courses.find((course) => course.semester === nextSemester);
    setActiveCode(firstCourse?.code ?? "");
  }

  return (
    <section className="focus-panel courses-panel" aria-labelledby="courses-title">
      <div className="focus-copy focus-copy--light">
        <p className="eyebrow">Course card holder</p>
        <h1 id="courses-title">Course reviews from someone who lived them..</h1>
        <p>Tap a business card from a semester group to view its review.</p>
      </div>

      <div className="semester-tabs" role="tablist" aria-label="Semesters">
        {semesters.map((item) => (
          <button
            className={item === semester ? "is-active" : ""}
            key={item}
            onClick={() => selectSemester(item)}
            role="tab"
            aria-selected={item === semester}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="course-desk">
        <div className={`course-card-stack course-card-stack--${semesters.indexOf(semester) + 1}`}>
          {visibleCourses.map((course, index) => (
            <motion.button
              className={`course-business-card ${course.code === activeCode ? "is-active" : ""}`}
              key={course.code}
              onClick={() => setActiveCode(course.code)}
              animate={{ y: index * 68, rotate: (index - 1) * 0.6 }}
              whileHover={{ x: 18, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 23 }}
            >
              <span>{course.code}</span>
              <strong>{course.name}</strong>
              <small>{course.rating.toFixed(1)} / 10</small>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeCourse ? (
            <motion.article
              className="course-review-sheet"
              key={activeCourse.code}
              initial={{ opacity: 0, y: 22, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              <div className="course-review-sheet__heading">
                <div>
                  <p className="eyebrow">{activeCourse.code}</p>
                  <h2>{activeCourse.name}</h2>
                </div>
                <strong>{activeCourse.rating.toFixed(1)}</strong>
              </div>
              <div className="course-review-metrics">
                <span>Difficulty <Meter value={activeCourse.difficulty} /></span>
                <span>Workload <Meter value={activeCourse.workload} /></span>
              </div>
              <p>{activeCourse.review}</p>
              <blockquote>
                <span>Advice</span>
                {activeCourse.advice}
              </blockquote>
            </motion.article>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
