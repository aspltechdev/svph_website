import "./ParkingSection.css";
import parkingBus from "../../assets/parking_bus.png"; // Replace with your image path

import { useEffect, useState } from "react";

import {
  FaArrowRight,
  FaBus,
  FaTruck,
  FaWarehouse,
  FaBuilding,
  FaParking,
} from "react-icons/fa";

export default function Parking() {
  const [capacity, setCapacity] = useState(0);
const [security, setSecurity] = useState(0);
const [acres, setAcres] = useState(0);
const [safety, setSafety] = useState(0);

useEffect(() => {

    const animateCounter = (target, setter, duration = 1800) => {

        let start = 0;

        const increment = target / (duration / 16);

        const timer = setInterval(() => {

            start += increment;

            if (start >= target) {

                setter(target);

                clearInterval(timer);

            } else {

                setter(Math.floor(start));

            }

        },16);

    };

    animateCounter(1000,setCapacity);

    animateCounter(24,setSecurity);

    animateCounter(18,setAcres);

    animateCounter(100,setSafety);

},[]);
  return (
    <section className="parking-section">

      <div className="parking-hero">

        {/* LEFT */}

        <div className="parking-left">

          <span className="parking-tag">
            PREMIUM PARKING SERVICES
          </span>

          <h1>
            Parking <span>Solutions</span>
          </h1>

          <p>
            Safe, Secure & Spacious Parking for Every Transport Need.
            We provide dedicated parking infrastructure for buses,
            trucks, fleets, automobile storage and corporate transport
            with world-class security and operational efficiency.
          </p>

          <div className="parking-buttons">

            <button className="book-btn">
              Book Parking
              <FaArrowRight />
            </button>

            <button className="explore-btn">
              Explore Services
            </button>

          </div>

        </div>

        {/* RIGHT */}

        <div className="parking-right">

          <div className="bus-image-card">

            <img
              src={parkingBus}
              alt="Parking Facility"
            />

          </div>

        </div>

      </div>

      {/* PART 2 STARTS HERE */}


{/* ===========================
      SERVICES
=========================== */}

<section className="parking-services">

  <div className="services-header">

    <span>
      OUR SERVICES
    </span>

    <h2>
      Integrated Transport
      <br />
      Parking Hub
    </h2>

    <p>
      Premium parking infrastructure designed for tourist buses,
      private operators, heavy commercial vehicles and corporate
      transport with world-class safety and operational excellence.
    </p>

  </div>

  <div className="services-grid">

    <div className="service-card">

      <FaBus className="service-icon" />

      <h3>Tourist Bus</h3>

      <p>
        Spacious parking with easy entry,
        exit and passenger facilities.
      </p>

      <button>
        Learn More
        <FaArrowRight />
      </button>

    </div>

    <div className="service-card">

      <FaBus className="service-icon" />

      <h3>Private Bus</h3>

      <p>
        Dedicated parking zones for
        private transport operators.
      </p>

      <button>
        Learn More
        <FaArrowRight />
      </button>

    </div>

    <div className="service-card">

      <FaTruck className="service-icon" />

      <h3>Truck Parking</h3>

      <p>
        Secure overnight and long-term
        heavy vehicle parking.
      </p>

      <button>
        Learn More
        <FaArrowRight />
      </button>

    </div>

    <div className="service-card">

      <FaWarehouse className="service-icon" />

      <h3>Fleet Parking</h3>

      <p>
        Large-scale fleet management
        with dedicated parking bays.
      </p>

      <button>
        Learn More
        <FaArrowRight />
      </button>

    </div>

    <div className="service-card">

      <FaBuilding className="service-icon" />

      <h3>Stock Yard</h3>

      <p>
        Automobile storage yards with
        24×7 surveillance.
      </p>

      <button>
        Learn More
        <FaArrowRight />
      </button>

    </div>

    <div className="service-card">

      <FaParking className="service-icon" />

      <h3>Corporate</h3>

      <p>
        Monthly parking solutions
        for corporate transport.
      </p>

      <button>
        Learn More
        <FaArrowRight />
      </button>

    </div>

  </div>

</section>
{/*====================================
        PREMIUM STATS
=====================================*/}

<section className="parking-stats">

  <div className="stats-top">

    <span>WHY CHOOSE US</span>

    <h2>
      Trusted Transport
      <br />
      Parking Infrastructure
    </h2>

    <p>
      Built to serve transport operators with secure infrastructure,
      modern facilities and professional parking management.
    </p>

  </div>

  <div className="stats-grid">

    <div className="premium-stat">

  <h1>{capacity}+</h1>
      <h4>Parking Capacity</h4>

      <p>
        Spacious parking for buses,
        trucks and commercial fleets.
      </p>

    </div>

    <div className="premium-stat">
<h1>{security}/7</h1>
      

      <h4>Security</h4>

      <p>
        CCTV surveillance,
        guards and access control.
      </p>

    </div>

    <div className="premium-stat">

      <h1>{acres}</h1>

      <h4>Acres Campus</h4>

      <p>
        Large transport infrastructure
        designed for future growth.
      </p>

    </div>

    <div className="premium-stat">

     <h1>{safety}%</h1>

      <h4>Vehicle Safety</h4>

      <p>
        Professional parking management
        with secure monitoring.
      </p>

    </div>

  </div>

</section>
<section className="parking-stats"></section>
    </section>
  );
}