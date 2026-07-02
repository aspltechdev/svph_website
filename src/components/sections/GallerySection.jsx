import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiShield,
  FiTruck,
  FiCoffee,
  FiGrid,
  FiMapPin,
  FiPackage,
  FiHome,
} from "react-icons/fi";
import "./GallerySection.css";

/* ------------------------------------------------------------------ */
/*  DATA — replace image URLs with your own shoot whenever you like.   */
/*  All images below are sourced from Unsplash (free to use).          */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  { id: "all", label: "All", icon: FiGrid },
  { id: "infrastructure", label: "Infrastructure", icon: FiMapPin },
  { id: "parking", label: "Parking", icon: FiMapPin },
  { id: "transport", label: "Transport", icon: FiTruck },
  { id: "cafeteria", label: "Cafeteria", icon: FiCoffee },
  { id: "security", label: "Security", icon: FiShield },
  { id: "logistics", label: "Logistics", icon: FiPackage },
  { id: "facilities", label: "Facilities", icon: FiHome },
];

const GALLERY_ITEMS = [
  {
    id: 1,
    category: "parking",
    title: "Premium Parking Zones",
    desc: "Dedicated parking areas for tourist buses and logistics fleets.",
    img: "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=1200&q=80",
    size: "tall",
  },
  {
    id: 9,
    category: "infrastructure",
    title: "World-Class Infrastructure",
    desc: "Aerial view of our modern, solar-powered facility built for scale.",
    img: "https://images.unsplash.com/photo-1726866672851-5b99c837603c?auto=format&fit=crop&w=1200&q=80",
    size: "normal",
  },
  {
    id: 10,
    category: "infrastructure",
    title: "18-Acre Premium Campus",
    desc: "Purpose-built grounds with excellent road connectivity throughout.",
    img: "https://images.unsplash.com/photo-1731451162450-f3139b09fc61?auto=format&fit=crop&w=1200&q=80",
    size: "tall",
  },
  {
    id: 2,
    category: "transport",
    title: "Integrated Transport Hub",
    desc: "Modern dispatch and transport support facilities.",
    img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
    size: "normal",
  },
  {
    id: 3,
    category: "cafeteria",
    title: "Restaurant & Cafeteria",
    desc: "Comfortable dining experience for drivers and visitors.",
    img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    size: "normal",
  },
  {
    id: 4,
    category: "security",
    title: "24/7 AI Surveillance",
    desc: "Complete CCTV monitoring and secure premises.",
    img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80",
    size: "tall",
  },
  {
    id: 5,
    category: "facilities",
    title: "Driver Rest Area",
    desc: "Clean waiting spaces with modern amenities.",
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    size: "normal",
  },
  {
    id: 6,
    category: "logistics",
    title: "Fleet Management",
    desc: "Professional logistics management solutions.",
    img: "https://images.unsplash.com/photo-1703194531119-e8b98a555cb6?auto=format&fit=crop&w=1200&q=80",
    size: "normal",
  },
//   {
//     id: 8,
//     category: "logistics",
//     title: "Loading & Unloading",
//     desc: "Dedicated logistics handling spaces.",
//     img: "https://images.unsplash.com/photo-1553413077-190083ec01ff?auto=format&fit=crop&w=1200&q=80",
//     size: "normal",
//   },
];

/* Hero slideshow — 5 relevant images, auto-rotating */
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80", // premium hub exterior
  "https://images.unsplash.com/photo-1726866672851-5b99c837603c?auto=format&fit=crop&w=1920&q=80", // aerial infrastructure
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1920&q=80", // integrated transport hub
  "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1920&q=80", // 24/7 surveillance
  "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=1920&q=80", // premium parking zones
];

/* ------------------------------------------------------------------ */
/*  ANIMATION VARIANTS                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENTS                                                      */
/* ------------------------------------------------------------------ */

function GalleryHero() {
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="svph-hero"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={heroIndex}
          src={HERO_IMAGES[heroIndex]}
          alt="SVPH Premium Parking Hub"
          className="svph-hero__img"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      <div className="svph-hero__overlay" />

      <div className="svph-hero__content">
        <span className="svph-badge">
          <FiShield /> Premium Infrastructure
        </span>
        <h3 className="svph-hero__title">Built for Comfort, Security &amp; Scale</h3>
        <p className="svph-hero__text">
          18 acres of premium parking space designed for buses, trucks, fleets,
          logistics, and travelers.
        </p>
        <a href="#gallery-grid" className="svph-btn svph-btn--light">
          Explore Gallery <FiArrowRight />
        </a>
      </div>

      <div className="svph-hero__acres">
        <span>18</span>
        <small>Acres</small>
      </div>

      <div className="svph-hero__dots">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`svph-hero__dot ${i === heroIndex ? "is-active" : ""}`}
            onClick={() => setHeroIndex(i)}
            aria-label={`Show hero image ${i + 1}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

function GalleryFilter({ active, onChange }) {
  return (
    <motion.div
      className="svph-filters"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={stagger}
    >
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isActive = active === cat.id;
        return (
          <motion.button
            key={cat.id}
            variants={fadeUp}
            onClick={() => onChange(cat.id)}
            className={`svph-filter-btn ${isActive ? "is-active" : ""}`}
          >
            <Icon size={15} />
            {cat.label}
          </motion.button>
        );
      })}
    </motion.div>
  );
}

function GalleryCard({ item }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      className={`svph-card svph-card--${item.size}`}
    >
      <div className="svph-card__media">
        <img src={item.img} alt={item.title} loading="lazy" />
        <div className="svph-card__gradient" />
        <span className="svph-card__badge">{item.category}</span>

        <div className="svph-card__overlay">
          <h4>{item.title}</h4>
          <p>{item.desc}</p>
          <span className="svph-card__arrow">
            <FiArrowUpRight />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function GalleryCTA() {
  return (
    <motion.div
      className="svph-cta"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
    >
      <div className="svph-cta__glow" aria-hidden="true" />
      <h3>Want to Visit Our Premium Parking Hub?</h3>
      <p>
        Discover secure parking, logistics support, modern amenities, and
        India&apos;s largest integrated transport hub.
      </p>
      <div className="svph-cta__actions">
        <button className="svph-btn svph-btn--primary">Book Parking</button>
        <button className="svph-btn svph-btn--outline">Contact Us</button>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN GALLERY COMPONENT                                              */
/* ------------------------------------------------------------------ */

export default function Gallery() {
  const [active, setActive] = useState("all");

  const filtered = useMemo(
    () =>
      active === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === active),
    [active]
  );

  return (
    <section className="svph-gallery" id="gallery">
      <div className="svph-blob svph-blob--one" aria-hidden="true" />
      <div className="svph-blob svph-blob--two" aria-hidden="true" />

      <div className="svph-container">
        {/* Section heading */}
        <motion.div
          className="svph-heading"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          <span className="svph-eyebrow">Our Gallery</span>
          <h2>Experience India&apos;s Largest Premium Parking Hub</h2>
          <p>
            Explore our world-class infrastructure, integrated transport
            facilities, secure parking spaces, modern cafeteria, logistics
            support, and premium services through our gallery.
          </p>
        </motion.div>

        {/* Featured hero image */}
        <GalleryHero />

        {/* Filters */}
        <GalleryFilter active={active} onChange={setActive} />

        {/* Masonry grid */}
        <div id="gallery-grid" className="svph-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <GalleryCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <GalleryCTA />
      </div>
    </section>
  );
}