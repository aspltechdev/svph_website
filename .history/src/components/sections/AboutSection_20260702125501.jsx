import "./AboutSection.css";
import {
  Shield,
  Maximize2,
  Target,
  Camera,
  Bus,
  Truck,
  Warehouse,
  Coffee,
  MapPin,
  Wrench,
  UtensilsCrossed,
  ShieldCheck,
  Navigation,
  Building2,
  ClipboardCheck,
  Car,
  PackageCheck,
} from "lucide-react";

/**
 * AboutSection — SVPH Premium Parking Hub
 * -----------------------------------------------------------------
 * Plain-CSS version (see AboutSection.css) in a red / green / white
 * theme. No Tailwind required.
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

const CAPABILITIES = [
  {
    icon: Truck,
    title: "Designed to Accommodate",
    items: [
      "Tourist & private buses",
      "Trucks & lorries",
      "New car stock yard",
      "Fleet parking",
    ],
  },
  {
    icon: PackageCheck,
    title: "Integrated Transport Hub",
    items: [
      "Dedicated parking zones",
      "Logistics support",
      "Vehicle dispatch area",
      "Fleet management support",
      "Driver rest area",
      "Loading & unloading space",
    ],
  },
  {
    icon: Coffee,
    title: "Restaurant & Refreshment Centre",
    items: [
      "A comfortable stop for drivers, staff & visitors",
      "South Indian meals",
      "Snacks & fast food",
      "Tea, coffee & cold beverages",
      "Freshly prepared, every day",
    ],
  },
];

const WHY_CHOOSE = [
  { icon: Shield, label: "24/7 security & surveillance" },
  { icon: Navigation, label: "Strategic location on Hosur Main Road" },
  { icon: Maximize2, label: "Spacious, well-maintained parking bays" },
  { icon: Bus, label: "Dedicated bus & truck parking" },
  { icon: Warehouse, label: "Logistics support facilities" },
  { icon: Car, label: "Automobile stock yard" },
  { icon: Wrench, label: "Mechanical & greasing services" },
  { icon: UtensilsCrossed, label: "Restaurant & canteen on site" },
  { icon: ShieldCheck, label: "Safe, secure environment" },
];

const FOOTER_STATS = [
  { icon: Building2, label: "18 acres mega campus" },
  { icon: Maximize2, label: "World-class infrastructure" },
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
                <Icon size={18} strokeWidth={2.25} />
              </span>
              <span className="badge-label">{label}</span>
            </div>
          ))}
        </div>

        {/* ---------- Hero split: capacity copy + car/road visual ---------- */}
        <div className="hero-grid">
          <div>
            <div className="stat-row">
              <span className="stat-number display">1,000+</span>
              <span className="stat-label">
                Vehicles
                <br />
                Capacity
              </span>
            </div>

            <p className="hero-copy">
              From tourist coaches to logistics fleets, SVPH is planned as a
              working transport hub, not just a parking lot — with the space,
              staff and support services a fleet actually needs between runs.
            </p>

            <div className="fact-list">
              <div className="fact-item">
                <Camera size={20} strokeWidth={2} />
                <p>
                  <strong>AI-powered, 24/7 surveillance</strong> keeps every
                  vehicle on the lot watched over, day and night.
                </p>
              </div>
              <div className="fact-item">
                <MapPin size={20} strokeWidth={2} />
                <p>
                  <strong>Hosur Main Road, Chandapura</strong> — a strategic
                  address with easy access for every route in and out of
                  Bengaluru.
                </p>
              </div>
            </div>
          </div>

          <div className="visual">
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

        {/* ---------- Three capability pillars ---------- */}
        <div className="pillars">
          {CAPABILITIES.map(({ icon: Icon, title, items }, i) => (
            <div key={title} className={`pillar-card${i === 1 ? " green" : ""}`}>
              <span className="pillar-bar" />
              <span className="pillar-icon">
                <Icon size={20} strokeWidth={2} />
              </span>
              <h3 className="pillar-title display">{title}</h3>
              <ul className="pillar-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ---------- Why choose SVPH ---------- */}
        <div className="why-panel">
          <div className="why-head">
            <h3 className="why-title display">
              Why choose <span className="accent">SVPH</span>
            </h3>
            <span className="why-tag">
              Your trusted partner for parking &amp; logistics
            </span>
          </div>

          <div className="why-grid">
            {WHY_CHOOSE.map(({ icon: Icon, label }) => (
              <div key={label} className="why-item">
                <span className="why-icon">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <span className="why-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Location + footer stats ---------- */}
        <div className="location-grid">
          <div>
            <span className="location-tag">Location</span>
            <div className="location-address">
              <MapPin size={20} strokeWidth={2} />
              <p className="display">
                8 Thirumagondanahalli Service Rd, Biotech Park, Chandapura,
                Bengaluru, Karnataka 562107
              </p>
            </div>
            <div className="location-pills">
              <span className="pill green">Excellent road connectivity</span>
              <span className="pill red">Easy access for all routes</span>
            </div>
          </div>

          <div className="stat-strip">
            {FOOTER_STATS.map(({ icon: Icon, label }) => (
              <div key={label} className="stat-block">
                <Icon size={20} strokeWidth={1.75} />
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}