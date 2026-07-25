import { useState, useRef, useEffect } from "react";
import { Zap, X, CalendarCheck } from "lucide-react";
import { classes } from "../data/classes.js";

// "Coach" is a small rule-based booking assistant — the site's answer to
// the "AI Agent" feature. Rather than just answering questions, it walks
// through a short structured flow (goal -> time of day) and then actually
// finds and "books" a matching class from the schedule data, which is a
// closer match to a real booking-agent use case than a plain Q&A chatbot.
//
// Everything here runs on simple rules, so it works instantly with no API
// key. A real LLM-backed version would replace the decision logic below
// with a call to an AI API (from a serverless function, so any key stays
// private) while keeping this same UI and booking flow.

const TIME_WINDOWS = {
  Morning: ["6:00 AM", "9:00 AM"],
  Midday: ["12:15 PM"],
  Evening: ["5:30 PM", "7:00 PM"],
};

function findMatch(goal, timeOfDay) {
  const window = TIME_WINDOWS[timeOfDay] || [];
  return classes.find(
    (c) => c.goal === goal && window.some((t) => c.time === t)
  ) || classes.find((c) => c.goal === goal);
}

export default function CoachAssistant() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("goal"); // goal -> time -> result
  const [goal, setGoal] = useState(null);
  const [match, setMatch] = useState(null);
  const [booked, setBooked] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [step, open, booked]);

  function pickGoal(g) {
    setGoal(g);
    setStep("time");
  }

  function pickTime(timeOfDay) {
    const result = findMatch(goal, timeOfDay);
    setMatch(result);
    setStep("result");
  }

  function reset() {
    setStep("goal");
    setGoal(null);
    setMatch(null);
    setBooked(false);
  }

  return (
    <div id="coach" style={{ position: "fixed", right: "24px", bottom: "24px", zIndex: 50 }}>
      {open && (
        <div
          style={{
            width: "300px",
            minHeight: "300px",
            background: "var(--card)",
            border: "1px solid var(--concrete-line)",
            borderRadius: "8px",
            marginBottom: "12px",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow: "0 8px 24px rgba(23, 23, 26, 0.22)",
          }}
        >
          <div
            style={{
              background: "var(--navy-deep)",
              color: "var(--concrete)",
              padding: "14px 16px",
              fontFamily: "var(--font-display)",
              fontSize: "14px",
              textTransform: "uppercase",
            }}
          >
            Coach — booking assistant
          </div>

          <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "16px", fontSize: "13px" }}>
            {step === "goal" && (
              <StepBlock question="What's your main goal right now?">
                {["Strength", "Weight loss", "Mobility"].map((g) => (
                  <OptionButton key={g} label={g} onClick={() => pickGoal(g)} />
                ))}
              </StepBlock>
            )}

            {step === "time" && (
              <StepBlock question={`Got it — ${goal}. What time of day usually works?`}>
                {["Morning", "Midday", "Evening"].map((t) => (
                  <OptionButton key={t} label={t} onClick={() => pickTime(t)} />
                ))}
              </StepBlock>
            )}

            {step === "result" && match && (
              <div>
                <p style={{ color: "var(--ink-soft)", marginBottom: "12px" }}>
                  Best match for you:
                </p>
                <div className="class-card" style={{ marginBottom: "14px" }}>
                  <h4
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "14px",
                      textTransform: "uppercase",
                      margin: "0 0 6px",
                    }}
                  >
                    {match.name}
                  </h4>
                  <p style={{ margin: 0, color: "var(--ink-soft)" }}>
                    {match.day} · {match.time} · Coach {match.trainer}
                  </p>
                </div>
                {booked ? (
                  <p style={{ color: "var(--surge-deep)", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px" }}>
                    <CalendarCheck size={16} aria-hidden="true" />
                    You're booked in. See you there.
                  </p>
                ) : (
                  <button className="btn btn-primary btn-sm" style={{ width: "100%" }} onClick={() => setBooked(true)}>
                    Confirm booking
                  </button>
                )}
                <button
                  onClick={reset}
                  style={{
                    marginTop: "10px",
                    background: "none",
                    border: "none",
                    fontSize: "12px",
                    color: "var(--ink-soft)",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Start over
                </button>
              </div>
            )}

            {step === "result" && !match && (
              <div>
                <p style={{ color: "var(--ink-soft)" }}>
                  Nothing fits that exact slot — try a different time of day.
                </p>
                <button
                  onClick={() => setStep("time")}
                  style={{
                    marginTop: "10px",
                    background: "none",
                    border: "none",
                    fontSize: "12px",
                    color: "var(--ink-soft)",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Choose another time
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open booking assistant"
        className={open ? "" : "coach-launcher"}
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "var(--ink)",
          border: "none",
          color: "var(--surge)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 6px 16px rgba(23, 23, 26, 0.35)",
        }}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Zap size={22} fill="var(--surge)" aria-hidden="true" />}
      </button>
    </div>
  );
}

function StepBlock({ question, children }) {
  return (
    <div>
      <p style={{ color: "var(--ink)", marginBottom: "12px", lineHeight: 1.5 }}>{question}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>{children}</div>
    </div>
  );
}

function OptionButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        textAlign: "left",
        padding: "10px 12px",
        border: "1px solid var(--concrete-line)",
        borderRadius: "4px",
        background: "var(--concrete)",
        fontSize: "13px",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}
