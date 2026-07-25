import { useState } from "react";
import { Zap, MapPin, Mail, Phone, Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <footer style={{ background: "var(--navy-deep)", color: "var(--concrete)" }}>
      <div className="container" style={{ padding: "64px 0 40px" }}>
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
            gap: "40px",
            marginBottom: "48px",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-display)",
                fontSize: "18px",
                marginBottom: "14px",
              }}
            >
              <Zap size={18} color="var(--surge)" fill="var(--surge)" aria-hidden="true" />
              SURGE
            </div>
            <p style={{ fontSize: "13px", color: "rgba(236,233,226,0.6)", lineHeight: 1.6, maxWidth: "260px", margin: "0 0 18px" }}>
              Small-group strength, conditioning, and mobility classes with coaches who actually watch your form.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <a href="#" className="social-icon" aria-label="Instagram">
                <Instagram size={16} aria-hidden="true" />
              </a>
              <a href="#" className="social-icon" aria-label="Facebook">
                <Facebook size={16} aria-hidden="true" />
              </a>
              <a href="#" className="social-icon" aria-label="Youtube">
                <Youtube size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="footer-col-title">Explore</p>
            <a href="#classes" className="footer-link">Classes</a>
            <a href="#trainers" className="footer-link">Trainers</a>
            <a href="#reviews" className="footer-link">Reviews</a>
            <a href="#coach" className="footer-link">Book with Coach</a>
          </div>

          <div>
            <p className="footer-col-title">Contact</p>
            <p style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "rgba(236,233,226,0.65)", margin: "0 0 10px" }}>
              <MapPin size={14} aria-hidden="true" />
              12 Riverside Way, London
            </p>
            <p style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "rgba(236,233,226,0.65)", margin: "0 0 10px" }}>
              <Phone size={14} aria-hidden="true" />
              020 7946 0000
            </p>
            <p style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "rgba(236,233,226,0.65)", margin: 0 }}>
              <Mail size={14} aria-hidden="true" />
              hello@surgefitness.co.uk
            </p>
          </div>

          <div>
            <p className="footer-col-title">Weekly schedule drops</p>
            <p style={{ fontSize: "13px", color: "rgba(236,233,226,0.6)", margin: "0 0 14px" }}>
              New class times, straight to your inbox.
            </p>
            {submitted ? (
              <p style={{ fontSize: "13px", color: "var(--surge)" }}>You're in — see you at the gym.</p>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px" }}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="newsletter-input"
                />
                <button type="submit" className="btn btn-sm" style={{ background: "var(--surge)", color: "var(--navy-deep)" }}>
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(236,233,226,0.12)",
            paddingTop: "22px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <span style={{ fontSize: "12px", color: "rgba(236,233,226,0.5)" }}>
            © 2026 Nexus-Technologies.co.uk (Muhammad Bilal). All rights reserved.
          </span>
          <span style={{ fontSize: "12px", color: "rgba(236,233,226,0.5)" }}>
            Built with React + Vite, deployed on Vercel
          </span>
        </div>
      </div>
    </footer>
  );
}
