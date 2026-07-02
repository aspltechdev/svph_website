import "./AboutSection.css";
import {
  Shield,
  Maximize2,
  Target,
  Camera,
  Navigation,
  MapPin,
  Building2,
  Truck,
  ClipboardCheck,
} from "lucide-react";

/**
 * AboutSection — SVPH Premium Parking Hub
 * -----------------------------------------------------------------
 * Lean, single-screen About block in a red / green / white theme.
 * Plain CSS (see AboutSection.css) — no Tailwind required.
 *
 * Dependency: lucide-react (npm i lucide-react)
 * Image: unsplash.com — aerial car-on-road photo by Iain, used under
 * the Unsplash License.
 */

const TRUST_BADGES = [
  { icon: Shield, label: "Secure" },
  { icon: Maximize2, label: "Spacious" },
  { icon: Target, label: "Strategic" },
];

const FOOTER_STATS = [
  { icon: Building2, label: "18 acres mega campus" },
  { icon: Truck, label: "Fleet-friendly facilities" },
  { icon: ClipboardCheck, label: "Clean & well maintained" },
];

export default function AboutSection() {
  return (
    <section className="svph-about">
      <div className="accent-corner" />
      <div className="accent-glow" />

      <div className="inner">
        {/* ---------- Eyebrow + Headline ---------- */}
        <div className="eyebrow-row">
          <span className="eyebrow-rule" />
          <span className="eyebrow">SVPH — Premium Parking Hub</span>
        </div>

        <h2 className="headline display">
          World-class infrastructure,
          <br />
          <span className="accent">built for every fleet</span>
        </h2>

        <p className="intro">
          More than just a parking facility — SVPH brings together multiple
          transport support services in one destination, across{" "}
          <strong>18 acres of premium parking space</strong>, strategically
          located on Hosur Main Road with excellent road connectivity.
        </p>

        <div className="badges">
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div key={label} className="badge">
              <span className="badge-icon">
                <Icon size={15} strokeWidth={2.25} />
              </span>
              <span className="badge-label">{label}</span>
            </div>
          ))}
        </div>

        {/* ---------- Hero split: LEFT wording, RIGHT visual ---------- */}
        <div className="hero-grid">
          <div className="hero-text">
            <div className="stat-row">
              <span className="stat-number display">1,000+</span>
              <span className="stat-label">
                Vehicles
                <br />
                Capacity
              </span>
            </div>

            <div className="fact-list">
              <div className="fact-item">
                <Camera size={16} strokeWidth={2} />
                <p>
                  <strong>AI-powered, 24/7 surveillance</strong> on every
                  vehicle, day and night.
                </p>
              </div>
              <div className="fact-item">
                <MapPin size={16} strokeWidth={2} />
                <p>
                  <strong>Hosur Main Road, Chandapura</strong> — easy access
                  for every route in and out of Bengaluru.
                </p>
              </div>
            </div>

            <div className="footer-row">
              {FOOTER_STATS.map(({ icon: Icon, label }) => (
                <div key={label} className="footer-stat">
                  <Icon size={15} strokeWidth={1.9} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="visual hero-visual">
            <div className="visual-frame">
              <img
                src="https://images.unsplash.com/photo-1681104774724-37f8dfaa3c11?fm=jpg&q=80&w=1200&auto=format&fit=crop"
                alt="Aerial view of a car travelling up a two-lane road"
              />
              <div className="lane-red" />
              <div className="lane-green" />
              <div className="lane-dash" />
              <div className="visual-shade" />
            </div>

            <div className="floating-badge">
              <Camera size={16} strokeWidth={2.25} />
              <span>AI-powered · 24/7 surveillance</span>
            </div>

            <div className="floating-card">
              <div className="floating-card-head">
                <span className="icon-circle">
                  <Navigation size={16} strokeWidth={2.25} />
                </span>
                <span>Strategic location</span>
              </div>
              <p>
                On Hosur Main Road, with excellent road connectivity and easy
                access for all routes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}