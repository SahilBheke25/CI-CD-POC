import React from 'react';
import './Card.css';

const Card = ({ title, value, icon, color }) => {
  return (
    <div className="card" style={{ borderTopColor: color }}>
      <div className="card-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-value">{value}</p>
      </div>
    </div>
  );
};

export default Card;
