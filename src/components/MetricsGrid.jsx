import React from 'react';

const MetricsGrid = ({ data }) => {
  const totalItems = data.length;
  const lowStock = data.filter(item => item.stock > 0 && item.stock < 10).length;
  const outOfStock = data.filter(item => item.stock === 0).length;

  return (
    <div className="metrics-grid">
      <div className="metric-card">
        <h4>Total SKUs</h4>
        <span className="value">{totalItems}</span>
      </div>
      <div className="metric-card">
        <h4>Low Stock</h4>
        <span className="value alert">{lowStock}</span>
      </div>
      <div className="metric-card">
        <h4>Out of Stock</h4>
        <span className="value critical">{outOfStock}</span>
      </div>
    </div>
  );
};

export default MetricsGrid;