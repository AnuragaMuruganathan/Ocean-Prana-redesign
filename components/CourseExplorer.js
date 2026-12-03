"use client";

import { useState } from "react";
import { courses } from "@/lib/data";
import ResponsiveImage from "./ResponsiveImage";

export default function CourseExplorer() {
  const [active, setActive] = useState(0);
  const course = courses[active];

  return (
    <div className="course-explorer">
      <div className="course-list" role="group" aria-label="Choose a freediving programme">
        {courses.map((item, index) => (
          <button
            type="button"
            key={item.title}
            className={`course-option ${active === index ? "is-active" : ""}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            onMouseEnter={() => setActive(index)}
          >
            <span className="course-marker" aria-hidden="true" />
            <span>
              <strong>{item.title}</strong>
              <small>{item.subtitle}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="course-visual">
        <ResponsiveImage
          key={course.image}
          name={course.image}
          alt={course.alt}
          className="course-image"
          availableWidths={course.image === "diver-silhouette" ? [480, 900] : [480, 900, 1400]}
          width={course.image === "diver-silhouette" ? 900 : 1400}
          height={933}
          sizes="100vw"
        />
        <p>{course.subtitle}</p>
      </div>
    </div>
  );
}
