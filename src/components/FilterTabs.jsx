// En: src/components/FilterTabs.jsx
import React from 'react';

const FILTROS = ['Todos', 'Jugando', 'Completados', 'Pendientes', 'Abandonados'];

const FilterTabs = ({ currentFilter, onChangeFilter }) => {
  return (
    // 👇 Usa la clase de tu CSS
    <div className="filter-tabs">
      {FILTROS.map(filter => (
        <button
          key={filter}
          // 👇 Asigna la clase 'active' dinámicamente
          className={currentFilter === filter ? "tab-item active" : "tab-item"}
          onClick={() => onChangeFilter(filter)}
        >
          {filter}
          {/* Tu CSS no muestra el contador (31), pero se podría añadir */}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;