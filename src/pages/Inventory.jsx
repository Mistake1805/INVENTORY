// pages/Inventory.jsx
import React, { useState, useMemo } from 'react';
import InventoryCard from '../components/InventoryCard';

const Inventory = ({ items, onUpdateStock, loading }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Filter and Group logic
  const groupedItems = useMemo(() => {
    // Filter items first
    const filtered = items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Group by category
    return filtered.reduce((groups, item) => {
      const category = item.category;
      if (!groups[category]) groups[category] = [];
      groups[category].push(item);
      return groups;
    }, {}); 
  }, [items, searchTerm]);

  if (loading) return <div className="loader">Loading Inventory...</div>;

  return (
    <div className="page">
      <header className="page-header">
        <h1>Inventory Management</h1>
        <input 
          type="text" 
          placeholder="Search items or categories..." 
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </header>

      {Object.keys(groupedItems).length > 0 ? (
        Object.entries(groupedItems).map(([category, products]) => (
          <section key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="inventory-grid">
              {products.map(item => (
                <InventoryCard 
                  key={item.id} 
                  item={item} 
                  onUpdateStock={onUpdateStock} 
                />
              ))}
            </div>
          </section>
        ))
      ) : (
        <p className="no-results">No items found matching your search.</p>
      )}
    </div>
  );
};

export default Inventory;