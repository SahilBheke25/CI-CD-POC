import React, { useState, useEffect } from 'react';
import Card from './Card';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    revenue: 0,
    orders: 0,
    conversion: 0
  });

  // Simulate data loading
  useEffect(() => {
    // In a real app, this would be an API call
    const loadData = () => {
      // Simulating API response
      const data = {
        users: 1254,
        revenue: 8765,
        orders: 267,
        conversion: 5.7
      };
      
      // Animate the numbers counting up
      let count = 0;
      const interval = setInterval(() => {
        count += 5;
        const progress = Math.min(count / 100, 1);
        
        setStats({
          users: Math.floor(data.users * progress),
          revenue: Math.floor(data.revenue * progress),
          orders: Math.floor(data.orders * progress),
          conversion: parseFloat((data.conversion * progress).toFixed(1))
        });
        
        if (count >= 100) {
          clearInterval(interval);
        }
      }, 50);
    };
    
    loadData();
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <p>Welcome back! Here's what's happening today.</p>
      </div>
      
      <div className="cards-container">
        <Card 
          title="Total Users" 
          value={stats.users.toLocaleString()} 
          icon="👥" 
          color="#3498db" 
        />
        <Card 
          title="Revenue" 
          value={`$${stats.revenue.toLocaleString()}`} 
          icon="💰" 
          color="#2ecc71" 
        />
        <Card 
          title="Orders" 
          value={stats.orders.toLocaleString()} 
          icon="📦" 
          color="#e74c3c" 
        />
        <Card 
          title="Conversion Rate" 
          value={`${stats.conversion}%`} 
          icon="📈" 
          color="#f39c12" 
        />
      </div>
      
      <div className="dashboard-content">
        <div className="chart-section">
          <h3>Recent Activity</h3>
          <div className="chart-placeholder">
            <p>Chart visualization would go here</p>
            <div className="chart-bars">
              <div className="bar" style={{ height: '60%' }}></div>
              <div className="bar" style={{ height: '80%' }}></div>
              <div className="bar" style={{ height: '40%' }}></div>
              <div className="bar" style={{ height: '70%' }}></div>
              <div className="bar" style={{ height: '50%' }}></div>
              <div className="bar" style={{ height: '90%' }}></div>
              <div className="bar" style={{ height: '75%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
