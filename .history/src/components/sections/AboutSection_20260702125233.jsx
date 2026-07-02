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
 * Drop-in About section for a Vite + React + Tailwind project.
 * Fonts: Barlow Condensed (signage-style display) + Inter (body).
 * If your app already loads fonts globally, you can delete the
 * <style> block below and add the same @import to index.html instead.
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
    <section className="relative overflow-hidden bg-[#FAF9F5] py-20 sm:py-28">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        .svph-display { font-family: 'Barlow Condensed', sans-serif; }
        .svph-body { font-family: 'Inter', sans-serif; }
        @keyframes svph-dash {
          to { background-position: 0 -240px; }
        }
        .svph-lane {
          background-image: repeating-linear-gradient(
            to bottom,
            #fff 0px, #fff 26px, transparent 26px, transparent 52px
          );
          animation: svph-dash 3.2s linear infinite;
        }
      `}</style>

      {/* corner accent, echoes the brand mark */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rotate-45 bg-gradient-to-br from-[#C4161C] to-[#7A0E12] opacity-[0.06]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#146C34] opacity-[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* ---------- Eyebrow + Headline ---------- */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C4161C]" />
            <span className="svph-body text-sm font-semibold uppercase tracking-[0.25em] text-[#C4161C]">
              SVPH — Premium Parking Hub
            </span>
          </div>

          <h2 className="svph-display mt-5 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#14181A] sm:text-6xl">
            World-class infrastructure,
            <br />
            <span className="text-[#146C34]">built for every fleet</span>
          </h2>

          <p className="svph-body mt-6 text-lg leading-relaxed text-[#55606A]">
            More than just a parking facility — SVPH brings together multiple
            transport support services in one destination, across{" "}
            <span className="font-semibold text-[#14181A]">
              18 acres of premium parking space
            </span>
            , strategically located on Hosur Main Road with excellent road
            connectivity.
          </p>

          <div className="mt-8 flex flex-wrap gap-8">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#146C34]/10">
                  <Icon className="h-4.5 w-4.5 text-[#146C34]" strokeWidth={2.25} />
                </span>
                <span className="svph-body text-sm font-semibold uppercase tracking-wide text-[#14181A]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Hero split: capacity copy + car/road visual ---------- */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          {/* Left: capacity stat + narrative */}
          <div>
            <div className="flex items-end gap-4">
              <span className="svph-display text-7xl font-extrabold leading-none text-[#C4161C] sm:text-8xl">
                1,000+
              </span>
              <span className="svph-body pb-2 text-lg font-semibold uppercase tracking-wide text-[#14181A]">
                Vehicles
                <br />
                Capacity
              </span>
            </div>

            <p className="svph-body mt-6 max-w-md leading-relaxed text-[#55606A]">
              From tourist coaches to logistics fleets, SVPH is planned as a
              working transport hub, not just a parking lot — with the space,
              staff and support services a fleet actually needs between runs.
            </p>

            <div className="mt-8 space-y-4 border-l-2 border-[#E4E1D8] pl-5">
              <div className="flex items-start gap-3">
                <Camera className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#C4161C]" strokeWidth={2} />
                <p className="svph-body text-sm text-[#3A4249]">
                  <span className="font-semibold text-[#14181A]">
                    AI-powered, 24/7 surveillance
                  </span>{" "}
                  keeps every vehicle on the lot watched over, day and night.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#C4161C]" strokeWidth={2} />
                <p className="svph-body text-sm text-[#3A4249]">
                  <span className="font-semibold text-[#14181A]">
                    Hosur Main Road, Chandapura
                  </span>{" "}
                  — a strategic address with easy access for every route in
                  and out of Bengaluru.
                </p>
              </div>
            </div>
          </div>

          {/* Right: car-on-road visual */}
          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-2xl shadow-[#14181A]/20 sm:aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1681104774724-37f8dfaa3c11?fm=jpg&q=80&w=1200&auto=format&fit=crop"
                alt="Aerial view of a car travelling up a two-lane road"
                className="h-full w-full object-cover"
              />
              {/* road lane accents, red left / green right */}
              <div className="absolute inset-y-0 left-[18%] w-[3px] bg-[#C4161C]/80" />
              <div className="absolute inset-y-0 right-[18%] w-[3px] bg-[#146C34]/80" />
              <div className="svph-lane absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14181A]/70 via-transparent to-transparent" />
            </div>

            {/* floating badge: surveillance */}
            <div className="absolute -top-5 right-4 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-lg shadow-[#14181A]/10 sm:right-8">
              <Camera className="h-4 w-4 text-[#C4161C]" strokeWidth={2.25} />
              <span className="svph-body text-xs font-bold uppercase tracking-wide text-[#14181A]">
                AI-powered · 24/7 surveillance
              </span>
            </div>

            {/* floating card: strategic location */}
            <div className="absolute -bottom-6 left-4 w-[calc(100%-2rem)] rounded-xl bg-white p-4 shadow-lg shadow-[#14181A]/10 sm:left-8 sm:w-auto sm:min-w-[240px]">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#146C34]/10">
                  <Navigation className="h-4 w-4 text-[#146C34]" strokeWidth={2.25} />
                </span>
                <span className="svph-body text-xs font-bold uppercase tracking-wide text-[#14181A]">
                  Strategic location
                </span>
              </div>
              <p className="svph-body mt-2 text-xs leading-relaxed text-[#55606A]">
                On Hosur Main Road, with excellent road connectivity and easy
                access for all routes.
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Three capability pillars ---------- */}
        <div className="mt-32 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-6">
          {CAPABILITIES.map(({ icon: Icon, title, items }, i) => (
            <div
              key={title}
              className="group relative rounded-2xl border border-[#E4E1D8] bg-white p-7 transition-shadow hover:shadow-xl hover:shadow-[#14181A]/5"
            >
              <span
                className={`absolute left-0 top-7 h-9 w-1 rounded-r-full ${
                  i === 1 ? "bg-[#146C34]" : "bg-[#C4161C]"
                }`}
              />
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  i === 1 ? "bg-[#146C34]/10" : "bg-[#C4161C]/10"
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${i === 1 ? "text-[#146C34]" : "text-[#C4161C]"}`}
                  strokeWidth={2}
                />
              </span>
              <h3 className="svph-display mt-5 text-2xl font-bold uppercase tracking-tight text-[#14181A]">
                {title}
              </h3>
              <ul className="svph-body mt-4 space-y-2.5">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#55606A]">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[#14181A]/30" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ---------- Why choose SVPH ---------- */}
        <div className="mt-28 rounded-3xl bg-[#14181A] px-6 py-14 sm:px-12 sm:py-16">
          <div className="flex items-baseline justify-between gap-6 max-sm:flex-col">
            <h3 className="svph-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Why choose <span className="text-[#C4161C]">SVPH</span>
            </h3>
            <span className="svph-body text-sm font-medium uppercase tracking-[0.2em] text-white/40">
              Your trusted partner for parking & logistics
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-3">
            {WHY_CHOOSE.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/[0.07]">
                  <Icon className="h-4.5 w-4.5 text-[#7FD99A]" strokeWidth={2} />
                </span>
                <span className="svph-body text-sm font-medium leading-snug text-white/85">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Location ---------- */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <span className="svph-body text-xs font-bold uppercase tracking-[0.25em] text-[#C4161C]">
              Location
            </span>
            <div className="mt-4 flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-[#146C34]" strokeWidth={2} />
              <p className="svph-display text-2xl font-semibold leading-snug text-[#14181A]">
                8 Thirumagondanahalli Service Rd, Biotech Park, Chandapura,
                Bengaluru, Karnataka 562107
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="svph-body inline-flex items-center gap-1.5 rounded-full bg-[#146C34]/10 px-3.5 py-1.5 text-xs font-semibold text-[#146C34]">
                Excellent road connectivity
              </span>
              <span className="svph-body inline-flex items-center gap-1.5 rounded-full bg-[#C4161C]/10 px-3.5 py-1.5 text-xs font-semibold text-[#C4161C]">
                Easy access for all routes
              </span>
            </div>
          </div>

          {/* ---------- Footer stat strip ---------- */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-3 lg:grid-cols-4">
            {FOOTER_STATS.map(({ icon: Icon, label }) => (
              <div key={label} className="border-t-2 border-[#E4E1D8] pt-4">
                <Icon className="h-5 w-5 text-[#14181A]/70" strokeWidth={1.75} />
                <p className="svph-body mt-3 text-sm font-semibold leading-snug text-[#14181A]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}