import { Star, MessageSquareQuote } from "lucide-react";
import { useReveal } from "../hooks/useReveal.js";

const REVIEWS = [
  {
    name: "Ryan T.",
    quote:
      "Booked my first class through Coach in under a minute. Six months in, I've hit two new PRs.",
    initials: "RT",
  },
  {
    name: "Sofia N.",
    quote:
      "The mobility class alone fixed a hip issue two physios couldn't. Coaches actually watch your form here.",
    initials: "SN",
  },
  {
    name: "Marcus B.",
    quote:
      "I travel a lot for work, so I asked Coach for classes that fit odd hours. It found the HIIT Express slot immediately.",
    initials: "MB",
  },
];

function StarRow() {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} fill="var(--surge)" color="var(--surge)" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="reviews"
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
        <MessageSquareQuote size={24} color="var(--surge)" aria-hidden="true" />
        Member results
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {REVIEWS.map((r) => (
          <div key={r.name} className="testimonial-card">
            <StarRow />
            <p style={{ fontSize: "14px", color: "var(--ink)", lineHeight: 1.6, margin: "12px 0 18px" }}>
              "{r.quote}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "var(--navy)",
                  color: "var(--surge)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                {r.initials}
              </div>
              <span style={{ fontSize: "13px", fontWeight: 600 }}>{r.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
