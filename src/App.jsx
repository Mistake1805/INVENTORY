import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockData = [
  // Existing Items
  { id: 1, name: 'MacBook Pro 16"', stock: 12, category: 'Computing' },
  { id: 2, name: 'Mechanical Keyboard', stock: 4, category: 'Peripherals' },
  { id: 3, name: 'Dell 27" Monitor', stock: 0, category: 'Computing' },
  { id: 4, name: 'USB-C Hub', stock: 25, category: 'Accessories' },
  { id: 5, name: 'Logitech MX Master 3', stock: 8, category: 'Peripherals' },
  { id: 6, name: 'iPad Pro 11"', stock: 15, category: 'Computing' },
  { id: 7, name: 'Standing Desk', stock: 3, category: 'Furniture' },
  { id: 8, name: 'Office Chair', stock: 0, category: 'Furniture' },
  { id: 9, name: 'Thunderbolt Cable', stock: 50, category: 'Accessories' },
  { id: 10, name: 'Webcam 4K', stock: 7, category: 'Peripherals' },
  { id: 11, name: 'Noise Cancelling Headphones', stock: 2, category: 'Electronics' },
  { id: 12, name: 'External SSD 1TB', stock: 20, category: 'Storage' },

  // New Items for Better Grouping
  { id: 13, name: 'Wi-Fi 6 Router', stock: 10, category: 'Networking' },
  { id: 14, name: 'Ethernet Switch (8-Port)', stock: 5, category: 'Networking' },
  { id: 15, name: 'Smart Light Bulb Pack', stock: 30, category: 'Smart Home' },
  { id: 16, name: 'Motion Sensor', stock: 1, category: 'Smart Home' },
  { id: 17, name: 'Laptop Stand', stock: 18, category: 'Accessories' },
  { id: 18, name: 'Graphic Drawing Tablet', stock: 6, category: 'Computing' },
  { id: 19, name: 'Power Strip Surge Protector', stock: 40, category: 'Accessories' },
  { id: 20, name: 'Wireless Security Camera', stock: 0, category: 'Smart Home' },
  { id: 21, name: 'Docking Station Dual 4K', stock: 9, category: 'Peripherals' },
  { id: 22, name: 'Microphone Arm Stand', stock: 14, category: 'Furniture' },
  { id: 23, name: 'Portable Battery Pack', stock: 22, category: 'Accessories' },
  { id: 24, name: 'Curved UltraWide Monitor', stock: 3, category: 'Computing' }
];
    setItems(mockData);
    setLoading(false);
  }, []);

  const handleUpdateStock = (id, delta) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, stock: Math.max(0, item.stock + delta) } : item
    ));
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={
            <Dashboard items={items} onUpdateStock={handleUpdateStock} loading={loading} />
          } />
          <Route path="/inventory" element={
            <Inventory items={items} onUpdateStock={handleUpdateStock} loading={loading} />
          } />
        </Routes>
      </main>
    </div>
  );
}

export default App;