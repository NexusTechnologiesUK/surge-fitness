import { Users, CalendarDays, Award } from "lucide-react";
import { useReveal } from "../hooks/useReveal.js";

const STATS = [
  { icon: Users, value: "1,400+", label: "Members trained" },
  { icon: CalendarDays, value: "12", label: "Weekly classes" },
  { icon: Award, value: "9 yrs", label: "Avg. coach experience" },
];

export default function Hero() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={`container reveal${visible ? " visible" : ""}`}
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "48px",
        flexWrap: "wrap",
        padding: "40px 0 20px",
      }}
    >
      {STATS.map(({ icon: Icon, value, label }) => (
        <div key={label} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: "var(--card)",
              border: "1px solid var(--concrete-line)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--surge-deep)",
            }}
          >
            <Icon size={20} aria-hidden="true" />
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", color: "var(--ink)" }}>
              {value}
            </div>
            <div style={{ fontSize: "12px", color: "var(--ink-soft)" }}>{label}</div>
          </div>
        </div>
      ))}
    </section>
  );
}
