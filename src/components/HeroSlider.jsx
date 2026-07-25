import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";

const SLIDES = [
  {
    eyebrow: "Strength · Conditioning · Mobility",
    title: "Train with purpose.",
    body: "Small-group classes, real coaching, and a schedule that actually fits your week.",
    cta: "Ask Coach",
    ctaHref: "#coach",
    gradient: "linear-gradient(120deg, #22262e 0%, #171a20 60%, #2a1712 100%)",
  },
  {
    eyebrow: "AI-powered booking",
    title: "Book a class in 20 seconds.",
    body: "Tell Coach your goal and preferred time — it finds and reserves your slot instantly.",
    cta: "Try Coach now",
    ctaHref: "#coach",
    gradient: "linear-gradient(120deg, #171a20 0%, #22262e 55%, #3a2013 100%)",
  },
  {
    eyebrow: "1,400+ members",
    title: "Real coaches. Real results.",
    body: "Every class is capped small so coaches can actually watch your form.",
    cta: "Meet the coaches",
    ctaHref: "#trainers",
    gradient: "linear-gradient(120deg, #1c1f25 0%, #171a20 50%, #2e1a10 100%)",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  function go(delta) {
    setIndex((i) => (i + delta + SLIDES.length) % SLIDES.length);
  }

  return (
    <div className="slider" role="region" aria-label="Featured highlights">
      {SLIDES.map((slide, i) => (
        <div
          key={slide.title}
          className={`slider-slide${i === index ? " active" : ""}`}
          style={{ background: slide.gradient }}
          aria-hidden={i !== index}
        >
          <div className="container">
            <div style={{ maxWidth: "560px" }}>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "var(--surge)",
                  margin: "0 0 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Zap size={14} aria-hidden="true" />
                {slide.eyebrow}
              </p>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "48px",
                  lineHeight: 1.05,
                  color: "var(--concrete)",
                  margin: "0 0 18px",
                  textTransform: "uppercase",
                }}
              >
                {slide.title}
              </h1>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.6,
                  color: "rgba(236,233,226,0.75)",
                  margin: "0 0 28px",
                  maxWidth: "420px",
                }}
              >
                {slide.body}
              </p>
              <a href={slide.ctaHref}>
                <button className="btn btn-primary">{slide.cta}</button>
              </a>
            </div>
          </div>
        </div>
      ))}

      <button className="slider-arrow" style={{ left: "20px" }} onClick={() => go(-1)} aria-label="Previous slide">
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button className="slider-arrow" style={{ right: "20px" }} onClick={() => go(1)} aria-label="Next slide">
        <ChevronRight size={20} aria-hidden="true" />
      </button>

      <div className="slider-dots">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.title}
            className={`slider-dot${i === index ? " active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
