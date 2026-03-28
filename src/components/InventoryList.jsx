import React from 'react';
import InventoryCard from './InventoryCard';

const InventoryList = ({ items, onUpdateStock, searchTerm = '' }) => {
  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="inventory-grid">
      {filteredItems.map(item => (
        <InventoryCard 
          key={item.id} 
          item={item} 
          onUpdateStock={onUpdateStock} 
        />
      ))}
      {filteredItems.length === 0 && <p>No items found.</p>}
    </div>
  );
};

export default InventoryList;