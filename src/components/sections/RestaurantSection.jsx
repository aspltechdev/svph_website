// RestaurantSection.jsx
import React from 'react';
import './RestaurantSection.css';

const RestaurantSection = () => {
  return (
    <section className="restaurant-section">
      <div className="restaurant-content">
        <h2>RESTAURANT & REFRESHMENT CENTRE</h2>
        <div className="food-grid">
          <div><span>🍛</span> South Indian Meals</div>
          <div><span>🍔</span> Snacks & Fast Food</div>
          <div><span>☕</span> Tea & Coffee</div>
          <div><span>🥤</span> Cold Beverages</div>
          <div><span>🍱</span> Freshly Prepared Food</div>
        </div>
        <p className="food-note">Comfortable stop for all travellers</p>
      </div>
    </section>
  );
};

export default RestaurantSection;