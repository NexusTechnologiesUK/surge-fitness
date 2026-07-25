import { useEffect, useMemo, useState } from "react";
import { Clock, User, ArrowRight } from "lucide-react";
import { classes as fallbackClasses } from "../data/classes.js";
import { useReveal } from "../hooks/useReveal.js";

const GOALS = ["All", "Strength", "Weight loss", "Mobility"];

export default function ClassSchedule() {
  const [ref, isVisible] = useReveal();
  const [classList, setClassList] = useState(fallbackClasses);
  const [activeGoal, setActiveGoal] = useState("All");

  useEffect(() => {
    fetch("/api/classes")
      .then((res) => res.json())
      .then((data) => {
        if (data?.classes) setClassList(data.classes);
      })
      .catch(() => {});
  }, []);

  const visible = useMemo(() => {
    if (activeGoal === "All") return classList;
    return classList.filter((c) => c.goal === activeGoal);
  }, [classList, activeGoal]);

  return (
    <section
      id="classes"
      ref={ref}
      className={`container reveal${isVisible ? " visible" : ""}`}
      style={{ padding: "88px 0" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "28px",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "28px",
            color: "var(--ink)",
            margin: 0,
            textTransform: "uppercase",
          }}
        >
          This week's schedule
        </h2>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {GOALS.map((goal) => (
            <button
              key={goal}
              className={`chip${activeGoal === goal ? " active" : ""}`}
              onClick={() => setActiveGoal(goal)}
            >
              {goal}
            </button>
          ))}
        </div>
      </div>

      <div key={activeGoal} className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {visible.map((c) => (
          <ClassRow key={c.id} classItem={c} />
        ))}
        {visible.length === 0 && (
          <p style={{ color: "var(--ink-soft)", fontSize: "14px" }}>
            Nothing scheduled in this category right now.
          </p>
        )}
      </div>
    </section>
  );
}

function ClassRow({ classItem }) {
  return (
    <div
      className="class-card"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px",
      }}
    >
      <div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "17px",
            margin: "0 0 6px",
            textTransform: "uppercase",
            color: "var(--ink)",
          }}
        >
          {classItem.name}
        </h3>
        <p
          style={{
            fontSize: "13px",
            color: "var(--ink-soft)",
            margin: 0,
            display: "flex",
            alignItems: "center",
            gap: "14px",
            flexWrap: "wrap",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <Clock size={13} aria-hidden="true" />
            {classItem.day} · {classItem.time}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <User size={13} aria-hidden="true" />
            Coach {classItem.trainer}
          </span>
        </p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <span style={{ fontSize: "12px", color: "var(--surge-deep)", fontWeight: 600 }}>
          {classItem.spots} spots left
        </span>
        <button className="btn btn-outline btn-sm" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          Reserve <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
