import React from 'react';

const InventoryCard = ({ item, onUpdateStock }) => {
  const isLowStock = item.stock > 0 && item.stock < 10;
  const isOutOfStock = item.stock === 0;

  return (
    <div className={`card ${isOutOfStock ? 'out-of-stock' : isLowStock ? 'low-stock' : ''}`}>
      <div className="card-header">
        <h3>{item.name}</h3>
        <span className="category-tag">{item.category}</span>
      </div>
      
      <div className="stock-info">
        <span className="stock-label">Stock Level:</span>
        <span className="stock-value">{item.stock}</span>
        {isOutOfStock && <span className="badge danger">Out of Stock</span>}
        {isLowStock && <span className="badge warning">Low Stock</span>}
      </div>

      <div className="card-actions">
        <button className="btn-add" onClick={() => onUpdateStock(item.id, 1)}>
          + Add
        </button>
        <button 
          className="btn-remove" 
          onClick={() => onUpdateStock(item.id, -1)}
          disabled={isOutOfStock}
        >
          - Remove
        </button>
      </div>
    </div>
  );
};

export default InventoryCard;