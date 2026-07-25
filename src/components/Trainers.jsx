import { UserRound, Dumbbell } from "lucide-react";
import { trainers } from "../data/classes.js";
import { useReveal } from "../hooks/useReveal.js";

export default function Trainers() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="trainers"
      ref={ref}
      className={`container reveal${visible ? " visible" : ""}`}
      style={{ padding: "0 0 88px" }}
    >
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "28px",
          color: "var(--ink)",
          margin: "0 0 28px",
          textTransform: "uppercase",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <Dumbbell size={24} color="var(--surge)" aria-hidden="true" />
        Meet the coaches
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {trainers.map((t) => (
          <div key={t.id} className="trainer-card">
            <div className="trainer-photo">
              <UserRound size={40} color="var(--surge)" aria-hidden="true" />
            </div>
            <div style={{ padding: "18px" }}>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "15px",
                  margin: "0 0 6px",
                  textTransform: "uppercase",
                  color: "var(--ink)",
                }}
              >
                {t.name}
              </h3>
              <p style={{ fontSize: "13px", color: "var(--ink-soft)", margin: 0 }}>
                {t.focus} · {t.years} yrs coaching
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
