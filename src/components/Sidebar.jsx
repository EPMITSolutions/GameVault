// En src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>GameVault</h3>
      </div>
      <nav className="sidebar-nav">
        <p>NAVEGACIÓN</p>
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
        >
          {/* Faltarían los SVG, pero esto funciona */}
          <span>Dashboard</span>
        </NavLink>
        <NavLink 
          to="/buscar" 
          className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
        >
          <span>Buscar Juegos</span>
        </NavLink>
        <NavLink 
          to="/mi-lista" 
          className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
        >
          <span>Mi Lista</span>
        </NavLink>
      </nav>
      {/* ... (Footer del sidebar si lo tienes) ... */}
    </div>
  );
};

export default Sidebar;