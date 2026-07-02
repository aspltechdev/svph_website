// StatsSection.jsx
import React from 'react';
import './StatsSection.css';

const StatsSection = () => {
  const stats = [
    { number: '1,000+', label: 'PARKING CAPACITY' },
    { number: '18', label: 'ACRES OF SPACE' },
    { number: '24/7', label: 'SURVEILLANCE' },
    { number: '100+', label: 'VEHICLES / DAY' },
  ];

  return (
    <section className="stats-section">
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stats-card">
            <span className="stats-number">{stat.number}</span>
            <span className="stats-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;