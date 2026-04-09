import React from 'react';
import './StatCard.css';

const StatCard = ({ title, value, icon: Icon, trend }) => {
  return (
    <div className="stat-card card">
      <div className="stat-content">
        <div className="stat-info">
          <p className="stat-title">{title}</p>
          <h3 className="stat-value">{value}</h3>
          
          {trend && (
            <div className={`stat-trend ${trend.isPositive ? 'trend-up' : 'trend-down'}`}>
              <span>{trend.value}</span>
              <span className="trend-label">vs last month</span>
            </div>
          )}
        </div>
        
        <div className="stat-icon-wrapper">
          <Icon className="stat-icon" size={24} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
