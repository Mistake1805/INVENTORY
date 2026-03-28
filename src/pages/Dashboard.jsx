import React from 'react';
import MetricsGrid from '../components/MetricsGrid';
import InventoryList from '../components/InventoryList';

const Dashboard = ({ items, onUpdateStock, loading }) => {
  if (loading) return <div className="loader">Loading Dashboard...</div>;

  // Filter for items that need attention (stock < 10)
  const criticalItems = items.filter(item => item.stock < 10);

  return (
    <div className="page">
      <header className="page-header">
        <h1>Inventory Overview</h1>
      </header>
      
      <MetricsGrid data={items} />
      
      <section className="dashboard-section">
        <h2>Stock Alerts</h2>
        <InventoryList 
          items={criticalItems} 
          onUpdateStock={onUpdateStock} 
        />
      </section>
    </div>
  );
};

export default Dashboard;