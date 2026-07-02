import React from "react";
import "./FacilitiesSection.css";

const facilities = [

  {
    title: "24/7 Security",
    description: "Professional security personnel with round-the-clock surveillance.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
  },

  {
    title: "AI CCTV Monitoring",
    description: "Advanced AI surveillance covering every parking zone.",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200"
  },

  {
    title: "Driver Lounge",
    description: "Comfortable resting space for drivers and transport staff.",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200"
  },

  {
    title: "Restaurant",
    description: "Fresh meals, tea, coffee and refreshments throughout the day.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"
  },

  {
    title: "Fleet Dispatch",
    description: "Dedicated logistics and fleet management support.",
    image:
      "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=1200"
  },

  {
    title: "Mechanical Support",
    description: "Vehicle assistance, greasing and minor repair services.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1200"
  }

];

const FacilitiesSection = () => {

  return (

<section className="facilities">

{/* ================= HERO ================= */}

<div className="hero">

<div className="heroOverlay"></div>

<div className="heroContent">

<span>

SVPH — PREMIUM PARKING HUB

</span>

<h1>

World-Class Infrastructure,
<br/>

Built For Every Fleet

</h1>

<p>

More than just a parking facility,
SVPH brings together transport support
services, fleet management, restaurant,
AI surveillance and premium infrastructure
under one destination.

</p>

<div className="heroButtons">

<button className="primaryBtn">

Book Parking

</button>

<button className="secondaryBtn">

Explore Facilities

</button>

</div>

</div>

<div className="heroStats">

<div>

<h2>1000+</h2>

<p>Vehicle Capacity</p>

</div>

<div>

<h2>18</h2>

<p>Acres Campus</p>

</div>

<div>

<h2>24/7</h2>

<p>Security</p>

</div>

</div>

</div>

{/* ================= FACILITIES ================= */}

<section className="facilitySection">

<div className="sectionTitle">

<span>

OUR FACILITIES

</span>

<h2>

Everything Your Fleet
Needs Under One Roof

</h2>

<p>

Designed for logistics companies,
fleet operators,
commercial vehicles
and transport businesses.

</p>

</div>

<div className="facilityGrid">

{facilities.map((item,index)=>(

<div
className="facilityCard"
key={index}
>

<div className="facilityImage">

<img
src={item.image}
alt={item.title}
/>

</div>

<div className="facilityInfo">

<h3>

{item.title}

</h3>

<p>

{item.description}

</p>

</div>

</div>

))}
      </div>

    </section>

    {/* ================= WHY SVPH ================= */}

    <section className="whySection">

      <div className="whyImage">

        <img
          src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1800"
          alt="SVPH Parking"
        />

      </div>

      <div className="whyContent">

        <span>

          WHY CHOOSE SVPH

        </span>

        <h2>

          Built Around
          Commercial Transport

        </h2>

        <p>

          SVPH combines premium infrastructure,
          professional management and modern transport
          support services to provide a complete parking
          ecosystem for logistics companies, fleet owners,
          bus operators and commercial vehicles.

        </p>

        <div className="whyList">

          <div>

            <h3>✓ Secure Campus</h3>

            <p>
              AI-powered surveillance with
              24/7 monitoring.
            </p>

          </div>

          <div>

            <h3>✓ Fleet Friendly</h3>

            <p>
              Dedicated dispatch zones,
              loading areas and parking bays.
            </p>

          </div>

          <div>

            <h3>✓ Driver Comfort</h3>

            <p>
              Restaurant,
              lounge,
              refreshments
              and washrooms.
            </p>

          </div>

          <div>

            <h3>✓ Professional Support</h3>

            <p>
              Experienced management ensuring
              smooth operations.
            </p>

          </div>

        </div>

      </div>

    </section>


    {/* ================= INFRASTRUCTURE ================= */}

    <section className="infrastructure">

      <div className="infraOverlay"></div>

      <div className="infraContent">

        <span>

          WORLD-CLASS INFRASTRUCTURE

        </span>

        <h2>

          Designed To Handle
          Every Commercial Fleet

        </h2>

        <p>

          Spacious parking,
          organized vehicle movement,
          modern logistics support
          and strategic connectivity
          all within one integrated campus.

        </p>

      </div>

    </section>


    {/* ================= DRIVER SERVICES ================= */}

    <section className="driverSection">

      <div className="driverContent">

        <span>

          DRIVER COMFORT

        </span>

        <h2>

          Restaurant &
          Driver Lounge

        </h2>

        <p>

          Fresh meals,
          tea,
          coffee,
          refreshments,
          comfortable seating
          and hygienic facilities
          for every driver visiting SVPH.

        </p>

        <ul>

          <li>✓ Fresh South Indian Meals</li>

          <li>✓ Tea & Coffee</li>

          <li>✓ Snacks & Fast Food</li>

          <li>✓ Comfortable Lounge</li>

          <li>✓ Clean Washrooms</li>

          <li>✓ Drinking Water</li>

        </ul>

      </div>

      <div className="driverImage">

        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800"
          alt="Restaurant"
        />

      </div>

    </section>


    {/* ================= CTA ================= */}

    <section className="ctaSection">

      <div className="ctaBox">

        <span>

          READY TO PARK WITH SVPH?

        </span>

        <h2>

          Experience Premium
          Parking Infrastructure

        </h2>

        <p>

          Secure.
          Spacious.
          Strategic.

          Everything your commercial fleet
          needs under one destination.

        </p>

        <div className="ctaButtons">

          <button className="primaryBtn">

            Book Parking

          </button>

          <button className="secondaryBtn">

            Contact Us

          </button>

        </div>

      </div>

    </section>

</section>

);

};

export default FacilitiesSection;