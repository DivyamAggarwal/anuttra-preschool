"use client";

import { useState } from "react";

const PROGRAMS = [
  {
    id: "playschool",
    label: "Playschool",
    title: "Playschool",
    age: "Age 2 yrs onwards",
    hours: "3.5 hrs daily",
    days: "5 days per week",
    images: [
      "/images/playschool1.jpg",
      "/images/playschool2.jpg",
    ],
  },
  {
    id: "nursery",
    label: "Nursery",
    title: "Nursery",
    age: "Age 2.5 yrs onwards",
    hours: "3.5 hrs daily",
    days: "5 days per week",
    images: [
      "/images/nursery1.jpg",
      "/images/nursery2.jpg",
    ],
  },
  {
    id: "junior-kg",
    label: "Junior KG",
    title: "Junior KG",
    age: "Age 3.5 yrs onwards",
    hours: "4 hrs daily",
    days: "5 days per week",
    images: [
      "/images/jkg1.jpg",
      "/images/jkg2.jpg",
    ],
  },
  {
    id: "senior-kg",
    label: "Senior KG",
    title: "Senior KG",
    age: "Age 4.5 yrs onwards",
    hours: "4 hrs daily",
    days: "5 days per week",
    images: [
      "/images/skg1.jpg",
      "/images/skg2.jpg",
    ],
  },
  {
    id: "day-care",
    label: "Day Care",
    title: "Day Care",
    age: "Age 2–6 yrs",
    hours: "Flexible timings",
    days: "5 / 6 days per week",
    images: [
      "/images/daycare1.jpg",
      "/images/daycare2.jpg",
    ],
  },
];

export default function ProgramTabs() {
  const [activeId, setActiveId] = useState("nursery"); // default tab

  const active = PROGRAMS.find(p => p.id === activeId);

  return (
    <section className="program-tabs">
      <div className="container">
        {/* Tab buttons */}
        <div className="program-tab-buttons">
          {PROGRAMS.map(program => (
            <button
              key={program.id}
              type="button"
              className={
                "program-tab-button" +
                (program.id === activeId ? " program-tab-button--active" : "")
              }
              onClick={() => setActiveId(program.id)}
            >
              {program.label}
            </button>
          ))}
        </div>

        {/* Active tab panel */}
        <div className="program-tab-panel">
          <div className="program-tab-text">
            <h3>{active.title}</h3>
            <p>{active.age}</p>
            <p>{active.hours}</p>
            <p>{active.days}</p>
          </div>

          <div className="program-tab-images">
            {active.images.map((src, idx) => (
              <div key={idx} className="program-tab-image-wrapper">
                <img src={src} alt={`${active.title} ${idx + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
