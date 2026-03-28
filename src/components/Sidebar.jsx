import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => (
  <nav className="sidebar">
    <h2>INVENTORY</h2>
    <ul>
      <li><NavLink to="/">Dashboard</NavLink></li>
      <li><NavLink to="/inventory">Management</NavLink></li>
    </ul>
  </nav>
);

export default Sidebar;